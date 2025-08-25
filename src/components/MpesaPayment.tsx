import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { AlertCircle, CheckCircle, Loader2, Smartphone } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/contexts/AuthContext";
import { supabase } from "@/integrations/supabase/client";

interface MpesaPaymentProps {
  onSuccess?: (amount: number, receipt: string) => void;
}

const MpesaPayment = ({ onSuccess }: MpesaPaymentProps) => {
  const [amount, setAmount] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [checkoutRequestId, setCheckoutRequestId] = useState<string | null>(null);
  const [status, setStatus] = useState<'idle' | 'pending' | 'success' | 'failed'>('idle');
  
  const { toast } = useToast();
  const { user } = useAuth();

  const formatPhoneNumber = (phone: string) => {
    // Remove any non-digit characters
    const cleaned = phone.replace(/\D/g, '');
    
    // If it starts with 0, replace with 254
    if (cleaned.startsWith('0')) {
      return '254' + cleaned.substring(1);
    }
    
    // If it starts with +254, remove the +
    if (cleaned.startsWith('254')) {
      return cleaned;
    }
    
    // If it's 9 digits, assume it's missing the country code
    if (cleaned.length === 9) {
      return '254' + cleaned;
    }
    
    return cleaned;
  };

  const validateInputs = () => {
    const numericAmount = parseFloat(amount);
    const formattedPhone = formatPhoneNumber(phoneNumber);

    if (!numericAmount || numericAmount <= 0) {
      toast({
        title: "Invalid Amount",
        description: "Please enter a valid amount greater than 0",
        variant: "destructive",
      });
      return false;
    }

    if (numericAmount < 1) {
      toast({
        title: "Minimum Amount",
        description: "Minimum deposit amount is KES 1",
        variant: "destructive",
      });
      return false;
    }

    if (formattedPhone.length !== 12 || !formattedPhone.startsWith('254')) {
      toast({
        title: "Invalid Phone Number",
        description: "Please enter a valid Kenyan phone number (e.g., 0712345678)",
        variant: "destructive",
      });
      return false;
    }

    return true;
  };

  const handlePayment = async () => {
    if (!user) {
      toast({
        title: "Authentication Required",
        description: "Please log in to make a payment",
        variant: "destructive",
      });
      return;
    }

    if (!validateInputs()) return;

    setIsLoading(true);
    setStatus('pending');

    try {
      const formattedPhone = formatPhoneNumber(phoneNumber);
      
      console.log('Calling M-Pesa STK Push with:', {
        amount: parseFloat(amount),
        phoneNumber: formattedPhone,
        accountReference: `METRIXLINK-${user.id.substring(0, 8)}`,
        transactionDesc: `Deposit to MetrixLink Account`
      });

      const { data, error } = await supabase.functions.invoke('mpesa-stk-push', {
        body: {
          amount: parseFloat(amount),
          phoneNumber: formattedPhone,
          accountReference: `METRIXLINK-${user.id.substring(0, 8)}`,
          transactionDesc: `Deposit to MetrixLink Account`
        }
      });

      console.log('M-Pesa response:', { data, error });

      if (error) {
        console.error('Payment error:', error);
        setStatus('failed');
        toast({
          title: "Payment Failed",
          description: error.message || "Failed to initiate payment",
          variant: "destructive",
        });
        return;
      }

      if (data.success) {
        setCheckoutRequestId(data.checkoutRequestId);
        toast({
          title: "Payment Initiated",
          description: "Please check your phone and enter your M-Pesa PIN",
        });

        // Start polling for status
        pollPaymentStatus(data.checkoutRequestId);
      } else {
        setStatus('failed');
        toast({
          title: "Payment Failed",
          description: data.error || "Failed to initiate payment",
          variant: "destructive",
        });
      }
    } catch (error) {
      console.error('Payment error:', error);
      setStatus('failed');
      toast({
        title: "Payment Failed",
        description: "An unexpected error occurred",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const pollPaymentStatus = async (requestId: string) => {
    const maxAttempts = 30; // 5 minutes with 10-second intervals
    let attempts = 0;

    const checkStatus = async () => {
      try {
        const { data, error } = await supabase.functions.invoke('mpesa-status', {
          body: { checkoutRequestId: requestId }
        });

        if (error) {
          console.error('Status check error:', error);
          return;
        }

        if (data.status === 'success') {
          setStatus('success');
          toast({
            title: "Payment Successful!",
            description: `KES ${data.amount} has been deposited to your account`,
          });
          onSuccess?.(data.amount, data.mpesaReceiptNumber);
          return;
        } else if (data.status === 'failed') {
          setStatus('failed');
          toast({
            title: "Payment Failed",
            description: "The M-Pesa payment was not completed",
            variant: "destructive",
          });
          return;
        }

        // Continue polling if still pending
        attempts++;
        if (attempts < maxAttempts) {
          setTimeout(checkStatus, 10000); // Check every 10 seconds
        } else {
          setStatus('failed');
          toast({
            title: "Payment Timeout",
            description: "Payment verification timed out. Please check your transaction history.",
            variant: "destructive",
          });
        }
      } catch (error) {
        console.error('Status polling error:', error);
      }
    };

    // Start polling after 5 seconds
    setTimeout(checkStatus, 5000);
  };

  const resetForm = () => {
    setAmount("");
    setPhoneNumber("");
    setCheckoutRequestId(null);
    setStatus('idle');
  };

  const getStatusIcon = () => {
    switch (status) {
      case 'pending':
        return <Loader2 className="h-6 w-6 animate-spin text-yellow-500" />;
      case 'success':
        return <CheckCircle className="h-6 w-6 text-green-500" />;
      case 'failed':
        return <AlertCircle className="h-6 w-6 text-red-500" />;
      default:
        return <Smartphone className="h-6 w-6 text-emerald" />;
    }
  };

  const getStatusMessage = () => {
    switch (status) {
      case 'pending':
        return "Waiting for M-Pesa payment confirmation...";
      case 'success':
        return "Payment completed successfully!";
      case 'failed':
        return "Payment failed or was cancelled.";
      default:
        return "Enter amount and phone number to deposit via M-Pesa";
    }
  };

  return (
    <Card className="w-full max-w-md">
      <CardHeader className="text-center">
        <div className="flex justify-center mb-4">
          {getStatusIcon()}
        </div>
        <CardTitle className="text-xl">M-Pesa Deposit</CardTitle>
        <CardDescription>
          {getStatusMessage()}
        </CardDescription>
      </CardHeader>

      <CardContent className="space-y-4">
        {status === 'idle' && (
          <>
            <div className="space-y-2">
              <Label htmlFor="amount">Amount (KES)</Label>
              <Input
                id="amount"
                type="number"
                placeholder="100"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                min="1"
                step="1"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="phone">Phone Number</Label>
              <Input
                id="phone"
                type="tel"
                placeholder="0712345678"
                value={phoneNumber}
                onChange={(e) => setPhoneNumber(e.target.value)}
              />
            </div>

            <Button 
              onClick={handlePayment} 
              disabled={isLoading}
              className="w-full btn-hero"
            >
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Processing...
                </>
              ) : (
                <>
                  <Smartphone className="mr-2 h-4 w-4" />
                  Pay with M-Pesa
                </>
              )}
            </Button>
          </>
        )}

        {status === 'pending' && (
          <div className="text-center py-4">
            <p className="text-sm text-muted-foreground mb-4">
              Check your phone for the M-Pesa prompt and enter your PIN
            </p>
            <Button variant="outline" onClick={resetForm}>
              Cancel
            </Button>
          </div>
        )}

        {(status === 'success' || status === 'failed') && (
          <div className="text-center py-4">
            <Button onClick={resetForm} className="w-full">
              Make Another Payment
            </Button>
          </div>
        )}

        <div className="text-xs text-muted-foreground text-center">
          <p>Secure payments powered by Safaricom M-Pesa</p>
          {checkoutRequestId && (
            <p className="mt-1">Transaction ID: {checkoutRequestId.substring(0, 8)}...</p>
          )}
        </div>
      </CardContent>
    </Card>
  );
};

export default MpesaPayment;
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { 
  CreditCard, 
  PiggyBank, 
  ArrowUpRight, 
  ArrowDownLeft, 
  Smartphone, 
  FileText, 
  Eye, 
  EyeOff,
  Plus,
  Send,
  Download,
  Wallet
} from "lucide-react";
import BankingCard from "@/components/BankingCard";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import MpesaPayment from "@/components/MpesaPayment";
import { useAuth } from "@/contexts/AuthContext";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";

const Dashboard = () => {
  const [showBalance, setShowBalance] = useState(true);
  const [userBalance, setUserBalance] = useState<number>(0);
  const [transactions, setTransactions] = useState<any[]>([]);
  const [showMpesaPayment, setShowMpesaPayment] = useState(false);
  
  const { user } = useAuth();
  const { toast } = useToast();

  useEffect(() => {
    if (user) {
      fetchUserBalance();
      fetchTransactions();
    }
  }, [user]);

  const fetchUserBalance = async () => {
    try {
      const { data, error } = await supabase
        .from('user_balances')
        .select('balance')
        .eq('user_id', user?.id)
        .single();

      if (error && error.code !== 'PGRST116') {
        console.error('Error fetching balance:', error);
      } else {
        setUserBalance(data?.balance || 0);
      }
    } catch (error) {
      console.error('Error fetching balance:', error);
    }
  };

  const fetchTransactions = async () => {
    try {
      const { data, error } = await supabase
        .from('transactions')
        .select('*')
        .eq('user_id', user?.id)
        .order('created_at', { ascending: false })
        .limit(5);

      if (error) {
        console.error('Error fetching transactions:', error);
      } else {
        setTransactions(data || []);
      }
    } catch (error) {
      console.error('Error fetching transactions:', error);
    }
  };

  const handlePaymentSuccess = (amount: number, receipt: string) => {
    fetchUserBalance();
    fetchTransactions();
    setShowMpesaPayment(false);
    toast({
      title: "Deposit Successful",
      description: `KES ${amount} has been added to your account`,
    });
  };

  const accounts = [
    {
      id: "1",
      name: "MetrixLink Current Account",
      type: "current",
      number: "****1234",
      balance: userBalance,
      currency: "KSH",
      icon: Wallet,
    },
    {
      id: "2", 
      name: "MetrixLink Savings Account",
      type: "savings",
      number: "****5678",
      balance: 45890.75,
      currency: "KSH",
      icon: PiggyBank,
    },
    {
      id: "3",
      name: "MetrixLink Credit Card",
      type: "credit",
      number: "****9012",
      balance: -15200.00,
      currency: "KSH",
      icon: CreditCard,
    },
  ];

  const recentTransactions = [
    {
      id: "1",
      type: "credit",
      description: "Salary Deposit - ABC Company Ltd",
      amount: 85000.00,
      date: "2024-01-15",
      category: "Income",
    },
    {
      id: "2",
      type: "debit",
      description: "M-Pesa Withdrawal",
      amount: -5000.00,
      date: "2024-01-14", 
      category: "Transfer",
    },
    {
      id: "3",
      type: "debit",
      description: "Utility Bill Payment - KPLC",
      amount: -3500.00,
      date: "2024-01-13",
      category: "Bills",
    },
    {
      id: "4",
      type: "credit",
      description: "Investment Return",
      amount: 2100.50,
      date: "2024-01-12",
      category: "Investment",
    },
  ];

  const quickActions = [
    { 
      name: "Send Money", 
      icon: Send, 
      href: "/transfer", 
      description: "Transfer to any bank or M-Pesa" 
    },
    { 
      name: "Pay Bills", 
      icon: FileText, 
      href: "/bills", 
      description: "Utilities, subscriptions & more" 
    },
    { 
      name: "Buy Airtime", 
      icon: Smartphone, 
      href: "/airtime", 
      description: "Airtime & data bundles" 
    },
    { 
      name: "Get Statement", 
      icon: Download, 
      href: "/statements", 
      description: "Download account statements" 
    },
  ];

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-KE', {
      style: 'currency',
      currency: 'KES',
    }).format(Math.abs(amount));
  };

  const formatBalance = (amount: number) => {
    if (!showBalance) return "****";
    return formatCurrency(amount);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-foreground mb-2">
            Good morning, John! 👋
          </h1>
          <p className="text-muted-foreground">
            Here's what's happening with your accounts today.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Account Overview */}
            <section>
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-semibold text-foreground">My Accounts</h2>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setShowBalance(!showBalance)}
                  className="text-muted-foreground hover:text-foreground"
                >
                  {showBalance ? (
                    <Eye className="h-4 w-4 mr-2" />
                  ) : (
                    <EyeOff className="h-4 w-4 mr-2" />
                  )}
                  {showBalance ? "Hide" : "Show"} Balance
                </Button>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {accounts.map((account) => {
                  const IconComponent = account.icon;
                  const isDebit = account.balance < 0;
                  
                  return (
                    <BankingCard 
                      key={account.id} 
                      hover 
                      className="p-6"
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex items-start space-x-3">
                          <div className="p-2 bg-emerald/10 rounded-lg">
                            <IconComponent className="h-5 w-5 text-emerald" />
                          </div>
                          <div>
                            <h3 className="font-medium text-card-foreground">
                              {account.name}
                            </h3>
                            <p className="text-sm text-muted-foreground">
                              {account.number}
                            </p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className={`text-lg font-semibold ${
                            isDebit ? "text-destructive" : "text-foreground"
                          }`}>
                            {isDebit && "-"}{formatBalance(account.balance)}
                          </p>
                          <p className="text-xs text-muted-foreground uppercase">
                            {account.currency}
                          </p>
                        </div>
                      </div>
                    </BankingCard>
                  );
                })}
              </div>
            </section>

            {/* Recent Transactions */}
            <section>
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-semibold text-foreground">
                  Recent Transactions
                </h2>
                <Link to="/transactions">
                  <Button variant="outline" size="sm">
                    View All
                  </Button>
                </Link>
              </div>
              
              <BankingCard>
                <div className="space-y-4">
                  {transactions.length > 0 ? (
                    transactions.map((transaction) => (
                      <div 
                        key={transaction.id}
                        className="flex items-center justify-between py-3 border-b border-card-border last:border-0"
                      >
                        <div className="flex items-center space-x-3">
                          <div className={`p-2 rounded-lg ${
                            transaction.transaction_type === "deposit" 
                              ? "bg-emerald/10" 
                              : "bg-destructive/10"
                          }`}>
                            {transaction.transaction_type === "deposit" ? (
                              <ArrowDownLeft className="h-4 w-4 text-emerald" />
                            ) : (
                              <ArrowUpRight className="h-4 w-4 text-destructive" />
                            )}
                          </div>
                          <div>
                            <p className="font-medium text-card-foreground">
                              {transaction.description || `M-Pesa ${transaction.transaction_type}`}
                            </p>
                            <p className="text-sm text-muted-foreground">
                              {transaction.status} • {new Date(transaction.created_at).toLocaleDateString()}
                            </p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className={`font-semibold ${
                            transaction.transaction_type === "deposit" 
                              ? "text-emerald" 
                              : "text-destructive"
                          }`}>
                            {transaction.transaction_type === "deposit" ? "+" : "-"}
                            {formatCurrency(transaction.amount)}
                          </p>
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="text-center py-8 text-muted-foreground">
                      <p>No transactions yet</p>
                      <p className="text-sm">Your M-Pesa deposits will appear here</p>
                    </div>
                  )}
                </div>
              </BankingCard>
            </section>
          </div>

          {/* Quick Actions Sidebar */}
          <div className="space-y-6">
            {/* Quick Actions */}
            <section>
              <h2 className="text-xl font-semibold text-foreground mb-4">
                Quick Actions
              </h2>
              
              <div className="grid grid-cols-2 lg:grid-cols-1 gap-3">
                <div 
                  className="cursor-pointer"
                  onClick={() => setShowMpesaPayment(true)}
                >
                  <BankingCard hover className="p-4">
                    <div className="flex items-center space-x-3">
                      <div className="p-2 bg-emerald/10 rounded-lg">
                        <Smartphone className="h-5 w-5 text-emerald" />
                      </div>
                      <div>
                        <h3 className="font-medium text-card-foreground text-sm">
                          M-Pesa Deposit
                        </h3>
                        <p className="text-xs text-muted-foreground">
                          Add money via M-Pesa
                        </p>
                      </div>
                    </div>
                  </BankingCard>
                </div>
                
                {quickActions.map((action) => {
                  const IconComponent = action.icon;
                  return (
                    <Link key={action.name} to={action.href}>
                      <BankingCard hover className="p-4">
                        <div className="flex items-center space-x-3">
                          <div className="p-2 bg-primary/10 rounded-lg">
                            <IconComponent className="h-5 w-5 text-primary" />
                          </div>
                          <div>
                            <h3 className="font-medium text-card-foreground text-sm">
                              {action.name}
                            </h3>
                            <p className="text-xs text-muted-foreground">
                              {action.description}
                            </p>
                          </div>
                        </div>
                      </BankingCard>
                    </Link>
                  );
                })}
              </div>
            </section>

            {/* M-Pesa Payment Modal */}
            {showMpesaPayment && (
              <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
                <div className="bg-background rounded-lg max-w-md w-full max-h-[90vh] overflow-y-auto">
                  <div className="p-4 border-b">
                    <div className="flex justify-between items-center">
                      <h3 className="text-lg font-semibold">M-Pesa Deposit</h3>
                      <Button 
                        variant="ghost" 
                        size="sm"
                        onClick={() => setShowMpesaPayment(false)}
                      >
                        ×
                      </Button>
                    </div>
                  </div>
                  <div className="p-4">
                    <MpesaPayment onSuccess={handlePaymentSuccess} />
                  </div>
                </div>
              </div>
            )}

            {/* Account Summary */}
            <section>
              <h3 className="text-lg font-semibold text-foreground mb-4">
                Account Summary
              </h3>
              
              <BankingCard variant="gradient">
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-white/80">Total Balance</span>
                    <span className="text-white font-bold text-lg">
                      {formatBalance(userBalance)}
                    </span>
                  </div>
                  
                  <div className="flex justify-between items-center">
                    <span className="text-white/80">Available Credit</span>
                    <span className="text-white font-medium">
                      {formatCurrency(50000)}
                    </span>
                  </div>
                  
                  <div className="pt-3 border-t border-white/20">
                    <Button variant="outline" className="w-full text-primary bg-white hover:bg-white/90">
                      <Plus className="h-4 w-4 mr-2" />
                      Open New Account
                    </Button>
                  </div>
                </div>
              </BankingCard>
            </section>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Dashboard;
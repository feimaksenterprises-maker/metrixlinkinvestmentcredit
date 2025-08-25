import "https://deno.land/x/xhr@0.1.0/mod.ts";
import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.45.0';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

serve(async (req) => {
  // Handle CORS preflight requests
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    // Initialize Supabase client
    const supabaseUrl = Deno.env.get('SUPABASE_URL')!;
    const supabaseKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
    const supabase = createClient(supabaseUrl, supabaseKey);

    const callbackData = await req.json();
    console.log('M-Pesa callback received:', JSON.stringify(callbackData, null, 2));

    const { Body } = callbackData;
    if (!Body || !Body.stkCallback) {
      console.error('Invalid callback format');
      return new Response('Invalid callback format', { status: 400 });
    }

    const { stkCallback } = Body;
    const { MerchantRequestID, CheckoutRequestID, ResultCode, ResultDesc } = stkCallback;

    let status = 'failed';
    let mpesaReceiptNumber = null;

    if (ResultCode === 0) {
      status = 'success';
      // Extract receipt number from callback items
      if (stkCallback.CallbackMetadata && stkCallback.CallbackMetadata.Item) {
        const receiptItem = stkCallback.CallbackMetadata.Item.find(
          (item: any) => item.Name === 'MpesaReceiptNumber'
        );
        if (receiptItem) {
          mpesaReceiptNumber = receiptItem.Value;
        }
      }
    }

    // Update transaction status in database
    const { data: transaction, error: fetchError } = await supabase
      .from('transactions')
      .select('*')
      .eq('checkout_request_id', CheckoutRequestID)
      .single();

    if (fetchError || !transaction) {
      console.error('Transaction not found:', fetchError);
      return new Response('Transaction not found', { status: 404 });
    }

    const updateData: any = {
      status,
      updated_at: new Date().toISOString()
    };

    if (mpesaReceiptNumber) {
      updateData.mpesa_receipt_number = mpesaReceiptNumber;
    }

    const { error: updateError } = await supabase
      .from('transactions')
      .update(updateData)
      .eq('checkout_request_id', CheckoutRequestID);

    if (updateError) {
      console.error('Failed to update transaction:', updateError);
      return new Response('Failed to update transaction', { status: 500 });
    }

    // If successful, update user balance
    if (status === 'success') {
      const { data: existingBalance, error: balanceError } = await supabase
        .from('user_balances')
        .select('balance')
        .eq('user_id', transaction.user_id)
        .single();

      if (balanceError && balanceError.code !== 'PGRST116') {
        console.error('Error fetching balance:', balanceError);
      } else {
        const currentBalance = existingBalance?.balance || 0;
        const newBalance = parseFloat(currentBalance.toString()) + parseFloat(transaction.amount.toString());

        if (existingBalance) {
          // Update existing balance
          const { error: updateBalanceError } = await supabase
            .from('user_balances')
            .update({ 
              balance: newBalance,
              updated_at: new Date().toISOString()
            })
            .eq('user_id', transaction.user_id);

          if (updateBalanceError) {
            console.error('Failed to update balance:', updateBalanceError);
          }
        } else {
          // Create new balance record
          const { error: createBalanceError } = await supabase
            .from('user_balances')
            .insert({
              user_id: transaction.user_id,
              balance: newBalance
            });

          if (createBalanceError) {
            console.error('Failed to create balance:', createBalanceError);
          }
        }
      }
    }

    console.log(`Transaction ${CheckoutRequestID} updated to status: ${status}`);

    return new Response('OK', { status: 200 });

  } catch (error) {
    console.error('Error in mpesa-callback function:', error);
    return new Response('Internal server error', { status: 500 });
  }
});
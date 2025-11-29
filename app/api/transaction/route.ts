import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { product, miles_to_burn, payment_method, user_id } = body;

    // CONFIG
    const MILE_CASH_VALUE = 200; // Rp 200 per mile (Internal)
    const SERVICE_FEE = 2500;

    // 1. Calculate Costs
    const productPrice = product.price;
    const discount = miles_to_burn * MILE_CASH_VALUE; // Hidden discount
    let finalAmount = productPrice + SERVICE_FEE - discount;

    if (finalAmount < 0) finalAmount = 0; // Cannot be negative

    // 2. Payment Gateway Simulation (e.g., Midtrans Snap Token)
    const transactionId = `TRX-${Date.now()}`;
    const paymentToken = `token_${Math.random().toString(36).substr(2, 9)}`;
    
    // 3. Calculate Earned Miles (If paying with cash)
    // Rule: You only earn miles on the CASH portion paid
    const earningRatio = product.miles / product.price; // Base ratio
    const milesEarned = Math.floor(finalAmount * earningRatio);

    console.log(`[SERVER] Order: ${product.name} | Pay: Rp ${finalAmount} | Burn: ${miles_to_burn} Miles`);

    return NextResponse.json({
      success: true,
      transaction_id: transactionId,
      payment_token: paymentToken, // In real app, pass this to frontend SDK
      amount_charged: finalAmount,
      miles_redeemed: miles_to_burn,
      miles_earned: milesEarned,
      status: "PAID" // Simulating instant success
    });

  } catch (error) {
    return NextResponse.json({ error: "Transaction Failed" }, { status: 500 });
  }
}
import { NextResponse } from 'next/server';

// RATIOS: How many GET Miles needed for 1 Airline Mile
const RATES: Record<string, number> = {
  "GarudaMiles": 1.0,  // 1:1
  "KrisFlyer": 1.2,    // 1.2 GET : 1 KF
  "JAL Mileage Bank": 1.5, // 1.5 GET : 1 JAL
  "Asia Miles": 1.5    // 1.5 GET : 1 Asia Mile
};

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { partner, amount_get_miles, user_id } = body;

    // 1. Validation
    if (!partner || !amount_get_miles) {
      return NextResponse.json({ error: "Missing data" }, { status: 400 });
    }

    // 2. Calculate Exchange
    const rate = RATES[partner];
    if (!rate) return NextResponse.json({ error: "Invalid partner" }, { status: 400 });

    const received_miles = Math.floor(amount_get_miles / rate);

    // 3. Database Simulation (Deduct Balance)
    // In a real app, you would run: await db.user.update({ where: {id: user_id}, data: { balance: { decrement: amount_get_miles } } })
    
    console.log(`[SERVER] Transfer: User ${user_id} sent ${amount_get_miles} GET -> ${received_miles} ${partner}`);

    return NextResponse.json({
      success: true,
      deducted: amount_get_miles,
      received: received_miles,
      partner: partner,
      rate_used: rate,
      timestamp: new Date().toISOString()
    });

  } catch (error) {
    return NextResponse.json({ error: "Server Error" }, { status: 500 });
  }
}
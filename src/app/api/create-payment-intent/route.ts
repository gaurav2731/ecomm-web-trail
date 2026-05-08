import { NextResponse } from "next/server";
import Stripe from "stripe";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY as string, {
  apiVersion: "2025-02-24.acacia" as any, // latest API version
});

export async function POST(request: Request) {
  try {
    const { items } = await request.json();

    // In a real app, calculate order amount securely on the server!
    // For this prototype, we're hardcoding the $2,450 for the coat.
    const amount = 2450 * 100; // Stripe expects amount in cents

    const paymentIntent = await stripe.paymentIntents.create({
      amount,
      currency: "usd",
      // Enable automatic payment methods for Apple Pay, Google Pay, etc.
      automatic_payment_methods: {
        enabled: true,
      },
    });

    return NextResponse.json({
      clientSecret: paymentIntent.client_secret,
    });
  } catch (error: any) {
    console.error("Stripe Error:", error);
    return NextResponse.json(
      { error: error.message || "Internal Server Error" },
      { status: 500 }
    );
  }
}

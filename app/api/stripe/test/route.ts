import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import Stripe from "stripe";
import { withAuth } from "@/utils/auth-server";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!);

export const GET = withAuth(async function GET(_request: NextRequest) {
  try {
    await stripe.balance.retrieve();

    return NextResponse.json({
      status: "success",
      message: "Stripe connection successful",
    });
  } catch (error) {
    console.error("Stripe test failed:", error);
    return NextResponse.json(
      {
        status: "error",
        message: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 }
    );
  }
});

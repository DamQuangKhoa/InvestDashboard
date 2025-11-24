import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import Stripe from "stripe";
import { supabaseAdmin } from "@/utils/supabase-admin";
import { withAuth, verifySubscriptionOwnership } from "@/utils/auth-server";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!);

export const POST = withAuth(async function POST(
  request: NextRequest,
  userId: string
) {
  try {
    const { subscriptionId } = await request.json();

    if (!subscriptionId) {
      return NextResponse.json(
        { error: "Subscription ID is required" },
        { status: 400 }
      );
    }

    const ownsSubscription = await verifySubscriptionOwnership(
      subscriptionId,
      userId
    );
    if (!ownsSubscription) {
      return NextResponse.json(
        { error: "Forbidden: You do not own this subscription" },
        { status: 403 }
      );
    }

    const currentSubscription = await stripe.subscriptions.retrieve(
      subscriptionId
    );

    if (currentSubscription.status === "canceled") {
      return NextResponse.json({ status: "success", alreadyCanceled: true });
    }

    if (["active", "trialing"].includes(currentSubscription.status)) {
      const subscription = await stripe.subscriptions.update(subscriptionId, {
        cancel_at_period_end: true,
      });

      const { error: supabaseError } = await supabaseAdmin
        .from("subscriptions")
        .update({
          cancel_at_period_end: true,
          current_period_end: new Date(
            subscription.current_period_end * 1000
          ).toISOString(),
          updated_at: new Date().toISOString(),
        })
        .eq("stripe_subscription_id", subscriptionId);

      if (supabaseError) {
        console.error("Supabase update error:", supabaseError);
        throw supabaseError;
      }

      return NextResponse.json({
        status: "success",
        subscription: subscription,
      });
    }

    return NextResponse.json(
      { error: "Subscription cannot be canceled in its current state" },
      { status: 400 }
    );
  } catch (error) {
    console.error("Subscription cancellation failed:", error);
    return NextResponse.json(
      {
        error: "Failed to cancel subscription",
        details: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 }
    );
  }
});

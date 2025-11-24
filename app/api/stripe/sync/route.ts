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

    // First check if subscription exists in Supabase
    const { data: existingSubscription, error: checkError } =
      await supabaseAdmin
        .from("subscriptions")
        .select("*")
        .eq("stripe_subscription_id", subscriptionId)
        .single();

    if (checkError && checkError.code !== "PGRST116") {
      console.error("Error checking subscription:", checkError);
      throw checkError;
    }

    if (!existingSubscription) {
      const stripeSubscription = await stripe.subscriptions.retrieve(
        subscriptionId
      );

      const customerResponse = await stripe.customers.retrieve(
        stripeSubscription.customer as string
      );

      if (customerResponse.deleted) {
        throw new Error("Invalid customer");
      }

      const customer = customerResponse as Stripe.Customer;
      const customerUserId = customer.metadata?.user_id;

      if (!customerUserId || customerUserId !== userId) {
        throw new Error("Subscription does not belong to authenticated user");
      }

      const { error: insertError } = await supabaseAdmin
        .from("subscriptions")
        .insert({
          user_id: userId,
          stripe_customer_id: stripeSubscription.customer as string,
          stripe_subscription_id: subscriptionId,
          status: stripeSubscription.status,
          price_id: stripeSubscription.items.data[0]?.price.id,
          current_period_end: new Date(
            stripeSubscription.current_period_end * 1000
          ).toISOString(),
          cancel_at_period_end: stripeSubscription.cancel_at_period_end,
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
        });

      if (insertError) {
        console.error("Error creating subscription:", insertError);
        throw insertError;
      }
    } else {
      const stripeSubscription = await stripe.subscriptions.retrieve(
        subscriptionId
      );
      const { error: updateError } = await supabaseAdmin
        .from("subscriptions")
        .update({
          status: stripeSubscription.status,
          cancel_at_period_end: stripeSubscription.cancel_at_period_end,
          current_period_end: new Date(
            stripeSubscription.current_period_end * 1000
          ).toISOString(),
          updated_at: new Date().toISOString(),
        })
        .eq("stripe_subscription_id", subscriptionId);

      if (updateError) {
        console.error("Error updating subscription:", updateError);
        throw updateError;
      }
    }

    return NextResponse.json({ status: "success" });
  } catch (error) {
    console.error("Subscription sync failed:", error);
    return NextResponse.json(
      {
        error: "Failed to sync subscription",
        details: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 }
    );
  }
});

// import { NextResponse } from 'next/server';
// import Stripe from 'stripe';
// import { supabaseAdmin } from '@/utils/supabase-admin';

// const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!);

// export async function POST(req: Request) {
//   try {
//     const { subscriptionId } = await req.json();

//     // Fetch current subscription data from Stripe
//     const subscription = await stripe.subscriptions.retrieve(subscriptionId);

//     // Update Supabase with the latest Stripe data
//     const { error } = await supabaseAdmin
//       .from('subscriptions')
//       .update({
//         status: subscription.status,
//         cancel_at_period_end: subscription.cancel_at_period_end,
//         current_period_end: subscription.status === 'canceled'
//           ? new Date().toISOString()
//           : new Date(subscription.current_period_end * 1000).toISOString(),
//         updated_at: new Date().toISOString()
//       })
//       .eq('stripe_subscription_id', subscriptionId);

//     if (error) throw error;

//     return NextResponse.json({ status: 'success', subscription });
//   } catch (error) {
//     console.error('Subscription sync failed:', error);
//     return NextResponse.json(
//       { error: 'Failed to sync subscription' },
//       { status: 500 }
//     );
//   }
// }

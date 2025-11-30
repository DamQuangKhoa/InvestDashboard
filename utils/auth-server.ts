import { createRouteHandlerClient } from "@supabase/auth-helpers-nextjs";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { withCors } from "@/utils/cors";

export async function getAuthenticatedUser(request: NextRequest) {
  try {
    const supabase = createRouteHandlerClient({ cookies });
    const {
      data: { session },
      error,
    } = await supabase.auth.getSession();

    if (error || !session || !session.user) {
      return null;
    }

    return session.user;
  } catch (error) {
    console.error("Auth error:", error);
    return null;
  }
}

export function withAuth(
  handler: (request: NextRequest, userId: string) => Promise<NextResponse>
) {
  return withCors(async function authHandler(request: NextRequest) {
    const startTime = Date.now();
    const method = request.method;
    const path = new URL(request.url).pathname;

    const user = await getAuthenticatedUser(request);

    if (!user) {
      const duration = Date.now() - startTime;
      console.warn(
        `[${new Date().toISOString()}] ${method} ${path} → 401 Unauthorized ${duration}ms`
      );
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    try {
      const response = await handler(request, user.id);
      const duration = Date.now() - startTime;
      const statusCode = response.status;

      const logMessage = `[${new Date().toISOString()}] ${method} ${path} → ${statusCode} ${duration}ms user:${user.id}`;

      if (statusCode >= 500) {
        console.error(logMessage);
      } else if (statusCode >= 400) {
        console.warn(logMessage);
      } else {
        console.log(logMessage);
      }

      return response;
    } catch (error) {
      const duration = Date.now() - startTime;
      const errorMessage = error instanceof Error ? error.message : "Unknown error";
      console.error(
        `[${new Date().toISOString()}] ${method} ${path} → 500 ${duration}ms user:${user.id} error:${errorMessage}`
      );
      throw error;
    }
  });
}

export async function verifySubscriptionOwnership(
  subscriptionId: string,
  userId: string
): Promise<boolean> {
  const { supabaseAdmin } = await import("@/utils/supabase-admin");

  const { data, error } = await supabaseAdmin
    .from("subscriptions")
    .select("user_id")
    .eq("stripe_subscription_id", subscriptionId)
    .single();

  if (error || !data) {
    return false;
  }

  return data.user_id === userId;
}

export async function verifyUserOwnership(
  targetUserId: string,
  authenticatedUserId: string
): Promise<boolean> {
  return targetUserId === authenticatedUserId;
}

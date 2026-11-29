
import { NextResponse } from "next/server";
import { headers } from "next/headers";
import { stripe } from "@/lib/stripe";
import { auth } from "@/lib/auth";

export async function POST() {
  try {
    // Get the logged-in user's session from Better Auth
    const requestHeaders = await headers();

    const userSession = await auth.api.getSession({
      headers: requestHeaders,
    });

    const customerEmail = userSession?.user?.email;
    const customerName = userSession?.user?.name;

    // Check whether the customer is logged in
    if (!customerEmail) {
      return NextResponse.json(
        { error: "Customer session or email not found." },
        { status: 401 }
      );
    }

    // Get the website origin
    const origin = requestHeaders.get("origin");

    if (!origin) {
      return NextResponse.json(
        { error: "Origin header is missing" },
        { status: 400 }
      );
    }

    // Create Stripe Checkout Session
    const session = await stripe.checkout.sessions.create({
      line_items: [
        {
          price: "price_1UhCm12NOb2L6gyudmrdI4zX",
          quantity: 1,
        },
      ],

      mode: "payment",

      // Customer email for Stripe Checkout
      customer_email: customerEmail,

      // Store customer information in Stripe metadata
      metadata: {
        customerName: customerName || "Customer",
        customerEmail: customerEmail,
      },

      success_url: `${origin}/payment/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${origin}/payment/cancel`,
    });

    if (!session.url) {
      throw new Error("Stripe Checkout URL was not generated");
    }

    return NextResponse.redirect(session.url, 303);

  } catch (err) {
    console.error("Stripe Checkout Error:", err);

    const error =
      err instanceof Error ? err : new Error(String(err));

    return NextResponse.json(
      { error: error.message },
      { status: 500 }
    );
  }
}

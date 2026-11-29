
import { NextResponse } from "next/server";
import { headers } from "next/headers";
import { stripe } from "@/lib/stripe";

export async function POST() {
  try {
    const headersList = await headers();
    const origin = headersList.get("origin");

    if (!origin) {
      return NextResponse.json(
        { error: "Origin header is missing" },
        { status: 400 }
      );
    }

    const session = await stripe.checkout.sessions.create({
      line_items: [
        {
          price: 'price_1UhCm12NOb2L6gyudmrdI4zX',
          quantity: 1,
        },
      ],
      mode: "payment",

      success_url: `${origin}/payment/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${origin}/payment/cancel`,

      integration_identifier: "fixmate_web_001",
    });

    if (!session.url) {
      throw new Error("Stripe Checkout URL was not generated");
    }

    return NextResponse.redirect(session.url, 303);
  } catch (err) {
    const error =
      err instanceof Error ? err : new Error(String(err));

    return NextResponse.json(
      { error: error.message },
      { status: 500 }
    );
  }
}

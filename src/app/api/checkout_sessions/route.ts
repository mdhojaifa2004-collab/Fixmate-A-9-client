
import { NextResponse } from "next/server";
import { stripe } from "@/lib/stripe";
import { auth } from "@/lib/auth";
import { API_BASE_URL } from "@/lib/api";

// Shape of a booking returned by the existing GET /api/bookings/my endpoint.
type StripeBooking = {
  _id: string;
  serviceTitle?: string;
  finalAmount?: number;
  status?: string;
  paymentStatus?: string;
};

export async function POST(request: Request) {
  try {
    // Get the logged-in user's session from Better Auth.
    const userSession = await auth.api.getSession({
      headers: request.headers,
    });

    const customerEmail = userSession?.user?.email;
    const customerName = userSession?.user?.name;

    // Debug authentication without exposing cookie values or personal data.
    console.log("CHECKOUT AUTH DEBUG:", {
      cookieExists: Boolean(request.headers.get("cookie")),
      cookieNames: (request.headers.get("cookie") || "")
        .split(";")
        .map((item) => item.trim().split("=")[0])
        .filter(Boolean),
      sessionExists: Boolean(userSession),
      userExists: Boolean(userSession?.user),
      emailExists: Boolean(customerEmail),
    });

    // Check whether the customer is logged in.
    if (!customerEmail) {
      return NextResponse.json(
        { error: "Customer session or email not found." },
        { status: 401 }
      );
    }

    // Receive the bookingId from the checkout request (JSON or form body).
    // bookingId is optional: when absent, the existing hardcoded-price
    // checkout flow is preserved for backward compatibility.
    let bookingId: string | null = null;

    try {
      const contentType = request.headers.get("content-type") || "";

      if (contentType.includes("application/json")) {
        const body = (await request.json()) as {
          bookingId?: string;
        };

        bookingId = body.bookingId ?? null;
      } else {
        const form = await request.formData();
        const raw = form.get("bookingId");
        bookingId = raw ? raw.toString() : null;
      }
    } catch {
      // Ignore body parse errors; bookingId stays null.
    }

    // Get the website origin (needed for both branches).
    const origin = request.headers.get("origin");

    if (!origin) {
      return NextResponse.json(
        { error: "Origin header is missing" },
        { status: 400 }
      );
    }

    let booking: StripeBooking | null = null;
    let finalAmount: number | null = null;

    if (bookingId) {
      // Fetch the logged-in customer's bookings from the existing backend API.
      // Forward the authentication cookie so the Express backend authenticates
      // this request as the currently logged-in customer.
      const cookie = request.headers.get("cookie");

      const bookingResponse = await fetch(
        `${API_BASE_URL}/api/bookings/my`,
        {
          method: "GET",
          cache: "no-store",
          headers: {
            Accept: "application/json",
            ...(cookie ? { cookie } : {}),
          },
        }
      );

      if (!bookingResponse.ok) {
        return NextResponse.json(
          { error: "Unable to fetch your bookings from the server." },
          { status: 502 }
        );
      }

      const bookingData = (await bookingResponse.json()) as {
        success?: boolean;
        items?: StripeBooking[];
        message?: string;
      };

      if (!bookingData.success || !Array.isArray(bookingData.items)) {
        return NextResponse.json(
          { error: "Invalid bookings response from the server." },
          { status: 502 }
        );
      }

      // Verify the booking belongs to the logged-in customer.
      booking =
        bookingData.items.find((b) => b._id === bookingId) ?? null;

      if (!booking) {
        return NextResponse.json(
          { error: "Booking not found or does not belong to you." },
          { status: 404 }
        );
      }

      // Check that the booking exists and is eligible for payment.
      if (booking.status !== "completed") {
        return NextResponse.json(
          { error: "Booking is not completed and cannot be paid yet." },
          { status: 400 }
        );
      }

      if (booking.paymentStatus !== "unpaid") {
        return NextResponse.json(
          { error: "Booking has already been paid." },
          { status: 400 }
        );
      }

      // Read the booking's finalAmount from the database.
      // Do not trust any amount sent by the frontend.
      finalAmount = Number(booking.finalAmount);

      if (!Number.isFinite(finalAmount) || finalAmount <= 0) {
        return NextResponse.json(
          { error: "Booking has no valid amount to pay." },
          { status: 400 }
        );
      }
    }

    // Create Stripe Checkout Session.
    // When bookingId is provided, use the database finalAmount.
    // Otherwise, preserve the existing hardcoded-price behavior.
    const session = await stripe.checkout.sessions.create({
      line_items: [
        {
          ...(bookingId && finalAmount !== null
            ? {
                price_data: {
                  currency: "usd",
                  product_data: {
                    name: booking?.serviceTitle || "FixMate Repair Service",
                  },
                  unit_amount: Math.round(finalAmount * 100),
                },
              }
            : {
                price: "price_1UhCm12NOb2L6gyudmrdI4zX",
              }),
          quantity: 1,
        },
      ],

      mode: "payment",

      // Customer email for Stripe Checkout.
      customer_email: customerEmail,

      // Store customer information and booking reference in Stripe metadata.
      metadata: {
        customerName: customerName || "Customer",
        customerEmail: customerEmail,
        ...(bookingId ? { bookingId } : {}),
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

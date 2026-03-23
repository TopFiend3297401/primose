import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import Stripe from "https://esm.sh/stripe@18.5.0";
import { createClient } from "npm:@supabase/supabase-js@2.57.2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
};

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { eventTitle, priceId, guestName, guestEmail, guestsCount, dietaryRequirements } =
      await req.json();

    if (!eventTitle || !priceId || !guestName || !guestEmail || !guestsCount) {
      throw new Error("Missing required fields");
    }

    const stripe = new Stripe(Deno.env.get("STRIPE_SECRET_KEY") || "", {
      apiVersion: "2025-08-27.basil",
    });

    const supabaseAdmin = createClient(
      Deno.env.get("SUPABASE_URL") ?? "",
      Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ?? ""
    );

    // Check for existing Stripe customer
    const customers = await stripe.customers.list({ email: guestEmail, limit: 1 });
    let customerId: string | undefined;
    if (customers.data.length > 0) {
      customerId = customers.data[0].id;
    }

    // Create checkout session
    const session = await stripe.checkout.sessions.create({
      customer: customerId,
      customer_email: customerId ? undefined : guestEmail,
      line_items: [{ price: priceId, quantity: guestsCount }],
      mode: "payment",
      success_url: `${req.headers.get("origin") || "https://localhost"}/booking-success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${req.headers.get("origin") || "https://localhost"}/supper-clubs`,
      metadata: {
        eventTitle,
        guestName,
        guestsCount: String(guestsCount),
        dietaryRequirements: dietaryRequirements || "",
      },
    });

    // Save booking record
    await supabaseAdmin.from("bookings").insert({
      event_title: eventTitle,
      guest_name: guestName,
      guest_email: guestEmail,
      guests_count: guestsCount,
      dietary_requirements: dietaryRequirements || null,
      stripe_session_id: session.id,
      payment_status: "pending",
    });

    return new Response(JSON.stringify({ url: session.url }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
      status: 200,
    });
  } catch (error) {
    console.error("Checkout error:", error);
    return new Response(JSON.stringify({ error: error.message }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
      status: 500,
    });
  }
});

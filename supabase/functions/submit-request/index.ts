import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": Deno.env.get("ALLOWED_ORIGIN") ?? "null",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Content-Type": "application/json",
};

function reply(status: number, body: Record<string, unknown>) {
  return new Response(JSON.stringify(body), { status, headers: corsHeaders });
}

Deno.serve(async (request) => {
  if (request.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  if (request.method !== "POST") return reply(405, { error: "Method not allowed" });

  const allowedOrigin = Deno.env.get("ALLOWED_ORIGIN");
  const origin = request.headers.get("origin");
  if (!allowedOrigin || !origin || origin !== allowedOrigin) {
    return reply(403, { error: "Origin not allowed" });
  }

  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return reply(400, { error: "Invalid JSON" });
  }

  // Honeypot field: bots that fill this field receive a generic success response.
  if (typeof body.website === "string" && body.website.trim().length > 0) {
    return reply(200, { ok: true });
  }

  const name = typeof body.name === "string" ? body.name.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
  const country = typeof body.country === "string" ? body.country.trim() : "";
  const category = typeof body.category === "string" ? body.category.trim() : "";
  const period = typeof body.dates === "string" ? body.dates.trim() : "";
  const details = typeof body.details === "string" ? body.details.trim() : "";
  const language = body.language === "EN" || body.language === "ES" ? body.language : "PT";
  const consent = body.consent === true;

  if (
    name.length < 2 || name.length > 120 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254 ||
    country.length < 2 || country.length > 80 ||
    category.length < 2 || category.length > 100 ||
    details.length < 5 || details.length > 3000 ||
    period.length > 160 || !consent
  ) {
    return reply(422, { error: "Please review the required fields." });
  }

  const supabaseUrl = Deno.env.get("SUPABASE_URL");
  const serviceRoleKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
  if (!supabaseUrl || !serviceRoleKey) {
    return reply(500, { error: "Request service is not configured." });
  }

  const supabase = createClient(supabaseUrl, serviceRoleKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });

  const { data: client, error: clientError } = await supabase
    .from("clients")
    .upsert({
      full_name: name,
      email,
      country,
      preferred_language: language,
      consent_at: new Date().toISOString(),
    }, { onConflict: "email" })
    .select("id")
    .single();

  if (clientError || !client) {
    console.error("Client upsert failed", clientError?.message);
    return reply(500, { error: "Unable to submit request right now." });
  }

  const { data, error } = await supabase
    .from("concierge_requests")
    .insert({
      client_id: client.id,
      client_name: name,
      client_email: email,
      country,
      category,
      requested_period: period || null,
      details,
      language,
      consent_at: new Date().toISOString(),
    })
    .select("reference_code")
    .single();

  if (error) {
    console.error("Request insert failed", error.message);
    return reply(500, { error: "Unable to submit request right now." });
  }

  return reply(201, { ok: true, reference: data.reference_code });
});

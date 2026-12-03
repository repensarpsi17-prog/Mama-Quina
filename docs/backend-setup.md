# Backend setup and launch requirements

The repository now contains a first Supabase implementation draft:
- `supabase/migrations/202612030001_initial_schema.sql`: operational tables and Row Level Security policies.
- `supabase/functions/submit-request/index.ts`: server-side request intake.
- `supabase/config.toml`: public Edge Function routing configuration.
- `.env.example`: public browser configuration placeholders only.

## What is not connected yet
No Supabase project has been created or linked. The migration has not been applied, the Edge Function has not been deployed, and no live form submissions are enabled. The admin screen remains a visual prototype and is not protected by login yet.

## Required setup by the account owner
1. Create a Supabase project in an account controlled by Mama Quina.
2. Apply the SQL migration in the Supabase SQL Editor after reviewing the schema.
3. Set Edge Function secrets:
   - `SUPABASE_URL`
   - `SUPABASE_SERVICE_ROLE_KEY` (server-side secret only)
   - `ALLOWED_ORIGIN` (the exact production website origin, without a trailing slash)
4. Deploy the `submit-request` Edge Function using the Supabase CLI.
5. Configure `VITE_SUPABASE_URL` and the public anon/publishable key in the website hosting environment.
6. Add the first staff account through Supabase Auth, then insert its matching row into `staff_profiles` from the SQL Editor. Do not create an open public registration flow for administrators.
7. Before public launch, add CAPTCHA or equivalent bot protection, rate limiting, monitoring, backups and a published privacy notice.

## Security notes
- The service-role key must never be added to `VITE_*` variables, browser code, GitHub commits or Lovable client-side settings.
- The Edge Function is intentionally public at the gateway level because visitors are not logged in. It validates fields and checks the exact allowed origin; this is not a substitute for CAPTCHA and rate limiting.
- The admin UI must not be considered secure until Supabase Auth is connected and every data operation is protected by RLS.
- Keep the amount of personal data collected to the minimum needed to respond to the request.
- Define the data controller, contact channel, retention period, deletion process and legal basis in the privacy notice before collecting real customer data.
- Test the function with synthetic data before enabling it for customers.

## Suggested deployment path
GitHub repository → Lovable import or supported hosting → Supabase backend. Lovable is optional for the source code itself; the repository can be built with Vite. A custom domain and production credentials must be configured by the account owner in the chosen services.

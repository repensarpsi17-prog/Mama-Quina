# submit-request Edge Function

Deploy this function only after applying migration `202612030002_request_consent.sql`.

Required Supabase Edge Function secrets:
- `SUPABASE_URL` (normally supplied by Supabase)
- `SUPABASE_SERVICE_ROLE_KEY` (server-side secret only; never add to Vite variables or GitHub)
- `ALLOWED_ORIGIN` (exact origin of the production website, e.g. `https://your-domain.example`)

Deploy with the Supabase CLI:
```sh
supabase functions deploy submit-request
```

The public site must remain in demo mode until the function is deployed, its secrets are configured, the additive consent migration is applied, and an end-to-end test succeeds.

The function accepts browser requests only when the request origin exactly matches `ALLOWED_ORIGIN`. Set that secret before deployment. Before public launch, also add rate limiting / abuse protection.

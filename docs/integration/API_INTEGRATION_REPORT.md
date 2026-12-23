# API integration report

Repository routes include PayPal order creation and a documented disabled legacy payment endpoint. CRM server actions now implement invite-only sign-in, staff lead creation and staff application review using a pending Supabase schema. These are not externally integrated or verified because project configuration is absent. No WhatsApp Cloud API webhook/send route is implemented. Other CMS, newsletter, media, guide delivery, analytics and public partnership/contact submission paths remain unverified or absent.

The PayPal v6 proposal needs a browser-safe client-token endpoint and current product/method verification; no such endpoint is present. This report did not call PayPal or handle credentials. See `docs/payments/PPCP_READINESS.md`.

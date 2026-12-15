# API integration report

Repository routes found include PayPal order creation and a documented disabled legacy payment endpoint. No APIs were found for CMS content, authentication, farmer applications, newsletter, media, guides, file delivery, analytics, or partnership/contact submission.

The PayPal v6 proposal needs a browser-safe client-token endpoint and current product/method verification; no such endpoint is present. This report did not call PayPal or handle credentials. See `docs/payments/PPCP_READINESS.md`.

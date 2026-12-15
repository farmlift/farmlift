# Integrated system architecture status

The requested target architecture (public Next.js site + authenticated administration + CMS/editorial workflow + database + media service + SEO/GEO/analytics) is a future target, not current Farm Lift architecture.

Current architecture is described in the root `ARCHITECTURE.md`. No database/auth/admin/media service is connected. The only inspected payment adapter is PayPal Orders API create/capture. Do not draw production data flows to services that are not present. A real target diagram should be produced after the backend owner identifies the actual services and APIs.

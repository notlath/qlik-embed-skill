# Start with the matching symptom

- **login loop or expiry** — Trace redirects, callback origin, client type, expiry and renewal in redacted logs. Retry once after supported renewal. Show sign-in if it fails.
- **denied or empty** — Confirm resolved tenant, identity, app and object identifiers, entitlement and Section Access with an authorized test account. Distinguish denied access from an empty selection.
- **lost iframe session** — Locate the first request missing its cookie. Compare the same flow with third-party cookies blocked in an authorized test browser. Check the frame origin, redirects and session attributes.
- **blocked origin** — Inspect the failing request and response headers. Match the exact origin to CORS, CSP connect-src, frame-src or frame-ancestors as applicable. Inspect blocked cookies independently.
- **socket failure** — Trace TLS, upgrade, proxy prefix, origin, CSRF requirements for the patch and idle timeout. Check reconnection and session recovery.
- **blank or clipped** — Check the requested UI against release and extension support, container dimensions at mount, hidden tabs and resize handling.
- **divergent filters** — Compare app, identity, engine session and alternate state. Wait for layout changes and discard obsolete asynchronous results.
- **slow or conflicting** — Compare fresh mount, repeat navigation and concurrent viewers. Count sockets, requests and listeners. Inspect rendering, hypercube sizes and session limits.
- **deployment only** — Diff sanitized origins, proxy routes, versions, environment injection and IdP callbacks between staging and production.
- Report the likely cause, evidence and smallest confirming test. Expand scope only if it fails.

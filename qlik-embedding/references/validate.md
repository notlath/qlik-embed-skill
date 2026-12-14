# Production readiness

- **identity** — Exercise sign-in, denial, expiry, renewal, revocation and logout with authorized test identities. Verify denied app and row access and isolation across users, tenants and cached responses.
- **browser** — Test each supported browser with production-like HTTPS, redirects, CSP, CORS, cookies blocked and WSS through the deployed proxy.
- **embed** — Verify sheet, chart, extension and authorized authoring behavior. Exercise filters, back navigation, themes, keyboard focus, accessible names, narrow screens, rotation, resize and loading, empty, expired and error states.
- **frame** — Verify permitted framing origins, frame title, focus transfer, navigation and session persistence.
- **engine** — Compare paged results to known selections. Test reconnect, rapid filter changes, canceled renders and teardown.
- **public** — In a clean browser confirm only approved public data is reachable. Check removal of sharing and capacity limits.
- **production** — Repeat mount and unmount and identity switches. Measure retained resources, latency and peak concurrency. Verify environment-specific configuration, monitoring, secret rotation and rollback.
- **evidence** — Record approach, versions, identity class, environment, expected and observed outcomes. Mark each check passed, failed, untested or not applicable. Explain exclusions and document security assumptions. Missing evidence means untested.
- Record redacted evidence per check, including direct resource denial, export restrictions, deprovisioning and cache isolation where applicable. Document alert owners and rollback triggers for denial spikes, render failures and capacity exhaustion. Report failed or untested gates as blockers to readiness.

## Security acceptance

Use authorized fixtures and redact evidence. Apply the relevant checks even without an enterprise policy. When policy requires negative tests, record actual denial evidence before sign-off.

- Inspect built assets, configuration, telemetry and logs for confidential credentials or logged tokens without reproducing them. Verify effective scopes and roles against required operations.
- Confirm an allowed viewer succeeds first. With a second user in the same tenant and a user in another tenant where applicable, verify Qlik denies unauthorized resources and excludes restricted rows from direct responses and exports. Confirm host token endpoints reject unauthenticated or mismatched requests.
- Repeat after warming caches and switching identity during an engine request. Verify no prior rows, selections or sessions survive logout, reconnect under a new identity or privilege removal. Confirm audit records distinguish grants and denials without sensitive payloads.
- Record the resolved dependency versions and advisory review outcome. Retest mitigations and state remaining risk. Only pass checks supported by evidence in the assessed environment.

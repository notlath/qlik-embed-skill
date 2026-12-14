# Review each affected boundary

- Map host identity to authorized Qlik identity and tenant on a trusted boundary. Enforce Qlik permissions and Section Access for data reduction. Test direct resource denial across tenants, including same-named resources and cached responses.
- Keep confidential secrets, keys and privileged API keys in a server secret store. Rotate and revoke them. Exclude credentials from repositories, browser bundles, URLs and logs.
- Require HTTPS and WSS, exact approved origins and redirect URIs per environment. Configure CORS for permitted requests and CSP for required script, connection, frame and ancestor origins on the appropriate host.
- Protect cookie-authenticated state changes against CSRF. Use secure session cookies with appropriate HttpOnly and SameSite attributes. Encode untrusted values and validate frame message origins and senders.
- Select minimum scopes and roles. Bound token and session lifetimes. Reauthenticate or renew using the documented flow. On logout or tenant switch release sessions and evict private data.
- Audit identity mapping, grants, denial and renewal with redacted correlation identifiers. When a boundary cannot enforce access, identify the required server, proxy or identity change before implementation.
- OIDC can federate sign-in through the configured identity provider. Check whether the resulting embedded flow still needs cookies.
- Verify JWT support for the specific tenant or Windows virtual proxy. Keep signing keys server-side and validate issuer, audience, lifetime and identity mapping according to that deployment.
- For Cloud impersonation, limit issued scopes and consider separate clients for administrative lookups and end-user tokens. See [Qlik guidance](https://qlik.dev/authenticate/oauth/guiding-principles-oauth-impersonation/).
- Check classification, residency, export, retention and deletion rules against actual data flows including telemetry. Check deprovisioning and privilege changes in active sessions.
- For each material gap report evidence, impact, mitigation, responsible team if known and a retest. Never treat host filters as data authorization.

# Security assessment

Use the highest level triggered by the requested work. A feature elsewhere in the application does not expand the review.

- **Baseline** — For presentation changes and minor diagnosis check whether the change alters accessible data, identity or permissions. Keep the answer focused when these stay unchanged.
- **Standard** — For embedding, API, engine, authentication or deployment changes review affected controls below. Report material findings, mitigations and checks run or pending.
- **Comprehensive** — For architecture decisions, impersonation, multi-tenant or sensitive data flows, public access, security audits and readiness, cover all applicable controls and use the report below.

## Identity and authorization

Choose authentication independently of rendering. Consult the matching [decision](decisions.yaml) for Cloud viewers, backend jobs, anonymous access or Windows virtual proxies. Verify the actual method and deployment before relying on an existing session.

- Map host identity to authorized Qlik identity and tenant on a trusted boundary. Enforce Qlik space and app permissions or client-managed access rules, plus Section Access where data reduction is required. Authorize each backend operation and resource. Never trust browser-supplied identities or tenant IDs. Test direct resource denial across tenants, including same-named resources and cached responses.
- Authenticate callers of any host token endpoint. Derive the target identity from the verified session, reject unauthorized mappings before issuance and prevent caching of token responses. Never expose privileged M2M tokens or reuse viewer tokens across users.
- For Cloud impersonation, limit issued scopes and consider separate clients for administrative lookups and end-user tokens. See [Qlik guidance](https://qlik.dev/authenticate/oauth/guiding-principles-oauth-impersonation/).
- OIDC can federate sign-in through the configured identity provider. Check whether the resulting embedded flow still needs cookies.
- Verify JWT support for the specific tenant or Windows virtual proxy. Keep signing keys server-side and validate issuer, audience, lifetime and identity mapping according to that deployment.

## Credentials, browser and backend

- Keep confidential secrets, keys and privileged API keys in a server secret store. Rotate and revoke them. Exclude confidential credentials from repositories, browser bundles and URLs. Never log secrets or access tokens.
- Require HTTPS and WSS, exact approved origins and redirect URIs per environment. Configure CORS for permitted requests and CSP for required script, connection, frame and ancestor origins on the appropriate host.
- Protect cookie-authenticated state changes against CSRF. Use secure session cookies with appropriate HttpOnly and SameSite attributes. Encode untrusted values and validate frame message origins and senders.
- Treat the browser as untrusted. Keep CSP enabled and narrowly scoped. Prevent XSS in custom renderers by using safe text bindings or sanitizing required HTML. Prefer supported public APIs. Minimize returned fields and rows and check raw responses and exports. CSS, hidden controls and client filters cannot enforce access.
- Check resolved SDK, extension and transitive dependency versions against approved sources and relevant advisories when allowed. Review third-party scripts that can access tokens or data. Record unknown versions or advisory coverage as unverified.

## Token, engine and cache lifecycle

- Select minimum scopes and roles. Bound token and session lifetimes. Reauthenticate or renew using the documented flow. On logout or tenant switch release sessions and evict private data.
- Bind engine connections, selections and session objects to the authorized user, tenant and app. On identity changes tear down owned resources, discard late responses and reauthorize before reconnecting. Never pool private sessions across identities or tenants.
- Default to no shared caching of private results. If caching is necessary, partition by tenant, viewer, effective permissions, app and query or selection state. Check browser storage, service workers, server caches and CDNs. Invalidate on entitlement changes.

## Audit and governance

- Audit identity mapping, grants, denial and renewal with redacted correlation identifiers. When a boundary cannot enforce access, identify the required server, proxy or identity change before implementation.
- Check classification, residency, export, retention and deletion rules against actual data flows including telemetry. Check deprovisioning and privilege changes in active sessions.

## Comprehensive report

1. Recommend an architecture or identify what blocks a decision. Explain authentication, authorization, security benefits and disadvantages. State assumptions and cite local evidence and dated official documentation where available. Flag research restrictions.
2. Model threats by tracing assets across trust boundaries from browser to backend, Qlik and storage. For each relevant attack surface identify who could gain unintended access, the consequence, existing controls and remaining exposure.
3. Prioritize findings by impact and likelihood. For each give the affected component, redacted evidence, impact, required mitigation, responsible team if known, verification method and residual risk. Use critical, high, medium, low or informational and explain the rating. Separate suspected gaps from confirmed failures.
4. Give a [test plan](validate.md) with expected results and observed status. State the production readiness verdict for the assessed scope. Identify blockers and untested assumptions. A design review alone cannot establish readiness.

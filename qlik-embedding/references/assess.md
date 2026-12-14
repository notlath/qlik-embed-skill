# Assess a proposed integration

- Start at the named target and trace its rendering, identity, data access and deployment dependencies. Check the proposed method against the installed release and required interactions.
- Explain fit, blockers and the smallest viable next step. Preserve the requested approach when supported. If it fails a requirement, cite the constraint and identify a supported alternative if available.
- Where relevant, inspect manifests, locks, entry points, route boundaries and configuration templates for language, framework versions, rendering, dependencies, auth sessions, state, fetching, Qlik calls and security controls.
- Where relevant, trace deployment manifests from browser to Qlik through DNS, proxies, load balancers, firewall and WebSocket upgrades. Record hosting, hybrid links, persistent or serverless runtime, origins and environment-specific settings.
- Where relevant, identify tenant, entitlements, spaces or streams, apps, sheets, objects, data reduction and identity mapping. Inspect variable names and secret references without printing values.
- Where relevant, identify dashboard, sheet, chart, authoring, native styling, custom layout, selections, engine data, public access, tenant isolation and mobile needs. Ask only for unresolved facts that change the decision.
- Cloud — Check tenant capabilities, region, subscription and capacity.
- Windows — Record the exact Sense Enterprise release, patch and virtual proxy.
- Desktop — Evaluate local development only. Verify Desktop-specific API and license support before proposing a prototype.
- Eliminate candidates that fail release, identity, entitlement, browser or data authorization requirements.
- Compare remaining candidates for visualization control, engine access, authoring, accessibility, latency, scale, complexity, lifecycle cost, support horizon and migration effort.
- Prefer the simplest documented modern fit. Require a documented constraint for a new legacy integration.
- When recommending an architecture, identify the selected method, supporting APIs, compatibility, reasons, trade-offs and rejected alternatives. Describe authentication, authorization, risks and mitigations.
- For architecture recommendations use the comprehensive [security report](security.md). Trace who can obtain data through the UI, direct requests, engine and exports. Record which assumptions need deployment evidence before sign-off.

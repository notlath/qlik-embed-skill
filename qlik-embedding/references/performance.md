# Performance and operating cost

- Measure first usable chart and selection-to-render latency at expected concurrency. Record network, engine calculation and DOM costs separately. Compare against agreed budgets and subscription limits.
- Load bundles and off-screen objects on demand. Deduplicate identical in-flight reads inside the authorized session. Preserve stable component identity through host re-renders.
- Reuse an engine connection only within a compatible identity, app and selection context. On unmount release owned objects, listeners and sockets without closing shared sessions still in use.
- Page large hypercubes within documented cell limits. Reject stale page responses after selections. Invalidate caches on selection, reload, grant change and identity change. Avoid private shared caches.
- Compare expected users, peak sessions, session duration, simultaneous objects, reloads, engine workload and growth against contracted capacity. Report measured p95 and headroom against policy budgets, or mark unknown. Separate licensing, infrastructure, development and ongoing support. Quote money only with applicable rates, units and period.
- For [Qlik Anonymous Access](https://help.qlik.com/en-US/cloud-services/Subsystems/Hub/Content/Sense_Hub/Admin/subscription-options-anonymous.htm), check region, anonymous capacity and concurrent sessions independently. Plan for hard limits without overage.

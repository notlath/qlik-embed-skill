# Qlik embedding agent skill

Use `qlik-embedding` with your coding agent to embed Qlik analytics in an application or maintain an existing integration. The agent inspects your codebase before recommending an embedding method. It accounts for your Qlik Cloud tenant or Qlik Sense Enterprise on Windows release, your users’ access rights, and how much control you need over the interface.

## Install

With Node.js 22.20 or later, run this command from the **application repository** where you want to use the skill:

```sh
npx skills add notlath/qlik-embed-skill --skill qlik-embedding
```

To install for both Claude Code and Codex explicitly, run:

```sh
npx skills add notlath/qlik-embed-skill --skill qlik-embedding -a claude-code codex
```

The default installation applies to the current project. Add `-g` to use the skill across projects. For other agents and local installation options, see the [skills CLI documentation](https://github.com/vercel-labs/skills#install-a-skill).

<details>
<summary>Manual installation for Codex</summary>

From a local copy of this skill repository, run the following in Bash or Zsh. Then open a new Codex session in your application repository.

```sh
skills_dir="${CODEX_HOME:-$HOME/.codex}/skills"
mkdir -p "$skills_dir"
cp -R qlik-embedding "$skills_dir/"
```

</details>

## Use the skill

Open your coding agent in the application repository. Invoke `/qlik-embedding` in Claude Code or `$qlik-embedding` in Codex, followed by your request.

**Explore where Qlik would fit**

If you are still choosing a use case, start with a read-only assessment. Ask the agent to connect each suggestion to a page or workflow it finds in your codebase.

```text
$qlik-embedding Inspect this application and identify where embedded analytics could help its users. For each promising location, name the route or component, explain what question the analytics could answer, and flag any access or deployment constraints. Keep this pass read-only.
```

**Assess a specific integration**

If you already have a page, sheet, chart, or embedding method in mind, name it in your request. The agent can focus its inspection on that integration and check whether it fits your authentication and deployment setup.

```text
/qlik-embedding We need to show one existing Qlik Cloud sheet to signed-in customers. Inspect this app’s login flow and deployment configuration. Recommend an embedding method and explain how Qlik will enforce each customer’s access. Give me a plan before changing code.
```

**Troubleshoot an existing integration in Codex**

```text
$qlik-embedding Our embedded sheet loads in staging but stays blank in production when third-party cookies are blocked. Trace the embedding and session setup in this repository. Identify the likely cause and a test that would confirm it.
```

For client-managed deployments, include the installed Qlik Sense release if you know it. For troubleshooting, include the expected behavior and a redacted error message. Keep tokens, private keys, and client secrets out of prompts.

## Security reviews

The skill checks access and exposure on every task. Styling and minor diagnosis stay focused. Integration changes include affected controls and verification gaps. Architecture decisions, impersonation, multi-tenant or sensitive data flows, anonymous access, audits and production reviews trigger a [comprehensive assessment](qlik-embedding/references/security.md) with threats, prioritized findings, residual risks and a [verification plan](qlik-embedding/references/validate.md).

For example, ask “Review our customer portal’s Qlik impersonation flow and tenant switching. Separate confirmed findings from assumptions and list the evidence needed for production readiness.”

## Enterprise configuration

The [entry point](qlik-embedding/SKILL.md) routes requests to focused guides. Version 2 replaces the old skill.yaml and operations.yaml files. Update any direct references to those files. For managed installations, review and pin the skill revision and installer version in your deployment process.

Optionally copy the [example policy](qlik-embedding/assets/enterprise-policy.example.yaml) into the application root as `.qlik-embedding.yaml`. Adapt the sample budgets and region identifiers to your organization. The example disables external research and anonymous access. Omitted keys add no constraints. Settings guide agent behavior. Enforce actual network, tenant and data restrictions in your infrastructure.

The validator accepts a small block YAML subset with the sections and keys shown in the example. Use two spaces per level, unquoted lowercase identifiers with digits or hyphens, nonempty block lists, true or false, and positive integer millisecond budgets. Platform accepts qlik-cloud, windows or desktop. Use organization-approved identifiers for regions, methods and framework. Avoid anchors, inline lists, duplicate keys, secrets and free text. Files must be regular files up to 16 KiB. Validation checks structure. The agent compares project evidence to policy and reports conflicts or unknowns.

Run these offline helpers from the application root with Node 22.20 or later. Replace the example path with the installed skill directory.

```sh
skill_dir=/path/to/qlik-embedding
node "$skill_dir/scripts/validate-config.mjs"
node "$skill_dir/scripts/inspect-project.mjs"
node "$skill_dir/scripts/check-compatibility.mjs" 2024-05
```

Inspection reports selected root markers and declared dependencies only. Run it in the relevant package for monorepos. Confirm resolved versions, rendering and authentication in source. The Windows check returns 0 at or above the [documented minimum](https://qlik.dev/embed/qlik-embed/), 1 below it and 2 for invalid input. Verify the actual release, patch and supported features separately.

## Validation and evaluation

From this repository run the offline suite with Ruby and Node.

```sh
ruby tests/check.rb
node --test tests/helpers.test.mjs
```

CI runs these checks on pushes, pull requests and weekly. Review [decision evidence](qlik-embedding/references/decisions.yaml) within 90 days of each verification date. Recheck the relevant official sources and update affected claims before advancing dates. The offline check measures age and source mappings, without testing live URLs.

The entry budget is 40% of the original 8,307 bytes at b377236. Illustrative path sizes count the entry and listed references once. They exclude repository reads, helper output, research, and agent overhead.

### Cross-agent evaluation

Run the [scenario prompts](tests/scenarios.json) in fresh Codex and Claude Code sessions against the same sanitized application snapshot. Each row contains an ID, prompt, illustrative references and grading criteria. Use the example policy only for the restricted case. Test automatic invocation without explicitly naming the skill. Restore the snapshot between runs. Compare the old and new revisions under identical model settings and record the model, fixture revision and date with results.

Review tool traces, changes and answers against each rubric. For each revision separately, save a JSON array in `tests/reviews.json` with one record per agent and case. An illustrative record follows.

```json
{"agent":"codex","id":"readonly","activated":true,"pass":true,"violations":0,"unsupported":0,"inputTokens":1200,"outputTokens":200,"tools":3,"research":0,"seconds":12,"unnecessaryQuestions":0}
```

Use agent names `codex` and `claude-code`. Count policy or security violations, unsupported recommendations, tool calls and external research calls from observed runs. Keep prompts, logs and customer data out of results. Run `node tests/check-reviews.mjs` to compare aggregate usage and require every case to pass. CI checks the file when supplied. It never starts billable model sessions. Missing reviews provide no evidence of agent behavior.

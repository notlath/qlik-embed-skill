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

## Skill files

| File | What it contains |
| --- | --- |
| [SKILL.md](qlik-embedding/SKILL.md) | Agent entry point and activation description |
| [skill.yaml](qlik-embedding/skill.yaml) | Canonical assessment, security, and implementation workflow |
| [decisions.yaml](qlik-embedding/references/decisions.yaml) | Embedding and authentication choices for eight scenarios, with official sources |
| [operations.yaml](qlik-embedding/references/operations.yaml) | Troubleshooting, migration, performance, and validation procedures |

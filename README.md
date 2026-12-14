# Qlik embedding agent skill

Use this skill when you want to embed Qlik analytics in an application, review an existing mashup, or diagnose an integration problem. Your coding agent inspects the application first and uses the Qlik deployment, identity flow, and required user experience to guide its recommendation.

## Install with npx

From the application project where you want to use the skill, run the following command with Node.js 22.20 or later. Replace `OWNER/REPO` with the GitHub repository containing this skill.

```sh
npx skills add OWNER/REPO --skill qlik-embedding
```

Choose Claude Code, Codex, or another supported agent when prompted. For Claude Code specifically, append `-a claude-code`. Add `-g` for a personal installation across projects. If you received a local copy, replace `OWNER/REPO` with the absolute path to the folder containing the skill’s `SKILL.md`. See the [skills CLI documentation](https://github.com/vercel-labs/skills#install-a-skill).

## Manual Codex installation

From the root of this repository, copy the skill into your personal Codex skills directory. In Bash or Zsh, run the following commands.

```sh
skills_dir="${CODEX_HOME:-$HOME/.codex}/skills"
mkdir -p "$skills_dir"
cp -R qlik-embedding "$skills_dir/"
```

Then open a new Codex session in the application repository where you want to use the skill.

## Try it

In Claude Code, invoke `/qlik-embedding`. In Codex, use `$qlik-embedding`. Follow the skill name with a request such as this one. See [Claude Code skills](https://code.claude.com/docs/en/skills).

> Assess how we can embed one existing Qlik Cloud sheet in this app. Inspect our authentication and deployment configuration, recommend an embedding method, and identify what we need to verify before implementation.

For implementation or troubleshooting, include the Qlik environment, the release if client-managed, and the behavior you need or observe. Keep credentials and tokens out of prompts.

## Explore the skill

Start with the [skill entry point](qlik-embedding/SKILL.md). The [decision reference](qlik-embedding/references/decisions.yaml) covers common deployment scenarios and links to official documentation. The [operations reference](qlik-embedding/references/operations.yaml) covers troubleshooting, migration, and validation.

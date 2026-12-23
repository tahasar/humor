# Privacy policy

Effective 23 December 2026. This policy covers the `humor` skill and Claude plugin published at [github.com/tahasar/humor](https://github.com/tahasar/humor).

## Short version

The skill is a set of Markdown instructions. It has no server, analytics, tracking or accounts, and its author receives nothing from your use of it unless you choose to share a lesson publicly.

## Two versions

- **Claude plugin** (from Claude's plugin directory or this repository's marketplace), version 1.2.0 and later: saves no files and shares nothing. If you ask Claude to remember a setting or lesson, Claude's own memory feature handles it.
- **Skill install** (`humor.zip`, `npx skills` or a git clone): can save notes and offer to share lessons, as described below.

## What the skill install saves, and where

When you give feedback on a joke or change a setting, your agent may save:

- your settings (dark humor, style, whether to offer sharing)
- short, generic lessons about how jokes work

The skill tells the agent to leave out names, private details and anything about your life. These notes are saved in a `learned.md` file in the skill's folder, in the environment where your agent runs. If files can't be written there, the agent may use its own memory feature instead.

You can read, edit or delete `learned.md` at any time, or ask your agent to do it. Notes kept in the agent's memory are managed in that product's settings.

## When the skill install shares something

If a lesson proves useful more than once, the agent may offer to share it with the project. It shows you the exact text and asks every time. There is no automatic mode.

If you say yes, the text is posted as a **public GitHub issue under your own GitHub account**, so your GitHub username is visible with it. [GitHub's privacy statement](https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement) applies to it. You can edit or close the issue yourself, or ask for its removal there.

To stop the offers, say "stop asking to share lessons".

## Your AI provider

Your conversations are handled by the agent you use, such as Claude, under that provider's own privacy policy. The author of this skill can't see them.

## Changes and questions

Changes to this policy appear in this file's [history](https://github.com/tahasar/humor/commits/main/PRIVACY.md). For questions, use [GitHub Discussions](https://github.com/tahasar/humor/discussions), which are public.

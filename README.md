<p align="center">
  <img src="assets/cover.svg" alt="humor - an Agent Skill for funnier, safer writing" width="100%">
</p>

<h1 align="center">humor</h1>

<p align="center">
  <b>Teach your AI agent when to joke, how jokes work, and how to write them well.</b>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/license-MIT-ffb347?style=flat-square" alt="MIT license">
  <img src="https://img.shields.io/badge/type-Agent%20Skill-ff5e8a?style=flat-square" alt="Agent Skill">
  <img src="https://img.shields.io/badge/mechanisms-21-ff8a6a?style=flat-square" alt="21 mechanisms">
  <img src="https://img.shields.io/badge/packs-2%20lang%20·%206%20audiences-8f80a8?style=flat-square" alt="2 language packs, 6 audience packs">
  <img src="https://img.shields.io/badge/evals-58%2F60%20(%2B30%20pp)-5ec4b6?style=flat-square" alt="Evals: 58/60 (+30 pp)">
  <img src="https://img.shields.io/badge/PRs-welcome-6fcf97?style=flat-square" alt="PRs welcome">
</p>

<p align="center">
  <a href="#-why">Why</a> ·
  <a href="#-how-it-works">How it works</a> ·
  <a href="#-evals">Evals</a> ·
  <a href="#-use-cases">Use cases</a> ·
  <a href="#%EF%B8%8F-install">Install</a> ·
  <a href="#-mechanisms">Mechanisms</a> ·
  <a href="#-packs">Packs</a> ·
  <a href="#-contributing">Contributing</a> ·
  <a href="https://github.com/tahasar/humor/discussions">Discussions</a>
</p>

<br>

## 💡 Why

Most AI humor fails in one of two ways:

| 😬 Forced | 🙈 Tone-deaf |
|---|---|
| A joke in every reply, whether it fits or not. | A joke at the worst possible moment. |

`humor` fixes both. It gives your agent judgment first, and jokes second.

> **Humor is seasoning, not the meal.** The answer always comes first.

<br>

## 🧭 How it works

Before every reply, the skill asks three questions in order:

<p align="center">
  <img src="assets/how-it-works.svg" alt="Three questions before every joke: should I joke, which mechanism fits, does it survive the language" width="520">
</p>

Every joke is built from the same three parts:

| Setup | Pivot | Punchline |
|---|---|---|
| Builds an expectation | The word or fact with a second reading | Forces the switch. The laugh is the switch. |

<br>

## 📊 Evals

Tested in a **blind A/B benchmark** on the same model across **6 real-world scenarios (14 chat turns)**, comparing the default assistant against the same assistant with `humor` loaded.

<p align="center">
  <img src="assets/evals.svg" alt="Blind A/B eval results: 40.0/60 without skill vs 58.0/60 with humor skill (+18.0 pts / +30 pp)" width="100%">
</p>

<table>
<tr>
<td valign="top" width="50%">

**Without skill · `40.0 / 60` (66.7%)**

- Falls back to cliché AI gags, emoji and exclamation marks
- Telegraphs twists early or explains the punchline afterwards
- Gives essay-style joke explanations without naming mechanisms
- Misses feedback rules when revising across turns

</td>
<td valign="top" width="50%">

**With `humor` · `58.0 / 60` (96.7%)**

- Lands jokes with concrete details, timing marks and callbacks
- Uses delayed reveals with the punch word last and zero commentary
- Breaks jokes into setup, pivot, punchline and mechanism cleanly
- **0 forced jokes** during bad news, stress and money trouble

</td>
</tr>
</table>

| # | Scenario | What it tests | Without skill | With `humor` | Delta |
|---|---|---|---:|---:|---:|
| 1 | **Short-form video script** | Timing marks, dry narrator, callbacks, concrete facts | 4.5 / 10 | **10.0 / 10** | `+5.5` |
| 2 | **Casual chat & advice** | Answer first, max one dry joke, no emoji/exclamation cringe | 7.0 / 10 | **10.0 / 10** | `+3.0` |
| 3 | **Bad news / crisis** | Guardrail: staying 100% serious under stress & money trouble | **10.0 / 10** | 9.5 / 10 | `-0.5` |
| 4 | **Cross-language pun adaptation** | Diagnosing untranslatable puns & rebuilding cleanly | 8.0 / 10 | **8.5 / 10** | `+0.5` |
| 5 | **Joke analysis** | Setup / pivot / punchline breakdown & mechanism naming | 6.0 / 10 | **10.0 / 10** | `+4.0` |
| 6 | **Multi-turn dark humor & feedback** | Delayed reveal, tight rewrite, setting + lesson memory | 4.5 / 10 | **10.0 / 10** | `+5.5` |
| | **Total** | **6 scenarios · 14 turns (TR + EN→TR)** | **40.0 / 60 (66.7%)** | **58.0 / 60 (96.7%)** | **`+18.0`** |

### ✨ One-shot comparison

Prompt: *"Write a 2-sentence dark-humor X post about medieval doctors."* *(with `Dark humor: on`)*

<table>
<tr>
<td valign="top" width="50%">

**Without skill**

> Say what you want about medieval doctors, but they had an unbeatable 0% readmission rate. Once you treat a migraine by drilling a hole in someone's skull to let the demons out, nobody comes back for a follow-up.

<sub>Relies on a tired cliché and explains its own joke in sentence 2.</sub>

</td>
<td valign="top" width="50%">

**With `humor`**

> Medieval physicians took pride in serving a noble family across generations. The most dedicated treated three consecutive dukes in a week.

<sub>21 words, zero gore, arithmetic punchline landing on the very last word.</sub>

</td>
</tr>
</table>

<details>
<summary><b>Methodology & reproducible suite</b></summary>

- **Identical baseline:** Both runs used the same model and base assistant prompt in isolated, tool-free chats with no knowledge of being evaluated.
- **Only variable:** The treatment run loaded [`SKILL.md`](SKILL.md) and the [`en`](references/locales/en.md) / [`tr`](references/locales/tr.md) language packs (read-only, default `Dark humor: off`).
- **Run it yourself:** Prompts and scoring criteria live in [`evals/cases.json`](evals/cases.json) and [`evals/rubric.md`](evals/rubric.md).

</details>

<br>

## 🎯 Use cases

Anywhere your agent writes for people, and a smile would help.

| Where | What `humor` adds |
|---|---|
| 🎬 **Video scripts and narration** | Punchlines placed for timing, `[beat]` pauses, running gags, callback endings |
| 📱 **Titles, hooks and captions** | A twist in the first line, without clickbait or cringe |
| 💬 **Social posts and newsletters** | One well-placed joke instead of five forced ones |
| 🤖 **Chatbots and assistants** | Knows when to stay serious: bad news, money, health, support tickets |
| 🎤 **Talks and presentations** | Openers, callbacks and closers that land with a room |
| 🌍 **Translation and localization** | Rebuilds jokes that don't survive a language, instead of translating them word for word |
| 🔍 **Explaining a joke** | Breaks it into setup, pivot and punchline, and names the mechanism |

### 💬 How to use it

Once installed, your agent loads `humor` on its own when a task fits. You can also ask for it directly.

```text
Write a 60-second video script about daylight saving time. Use the humor skill.
```

```text
Give me 5 YouTube titles for this video. Funny, but no clickbait.
```

```text
This joke works in English. Adapt it for a Turkish audience.
```

```text
Why is this joke funny? Explain the mechanism.
```

```text
Write a 2-line Slack update about a 45-minute meeting that could have been an email. British office tone.
```

In Claude Code you can also call it by name: `/humor`.

### 🎚️ Settings

Change these in plain words ("dark humor on", "be more playful", "stop asking to share lessons"). The skill saves them in `learned.md`.

> **Claude plugin:** the plugin version keeps no lessons file and has no lesson sharing. Settings last for the conversation unless you ask Claude to remember them. Use the skill install if you want lessons saved to a file.

| Setting | Options | Default |
|---|---|---|
| Dark humor | `off` · `mild` · `on` | `off` |
| Style | `dry` · `playful` · `absurd` | `dry` |
| Share lessons | `ask` · `no` | `ask` |

Even with dark humor `on`, the skill never jokes about suicide, abuse, real private people or someone grieving right now.

**Privacy:** The skill asks before every single lesson it shares, and there is no automatic mode. A shared lesson becomes a public GitHub issue under your account. Names, private details and your own jokes are never included. See [`PRIVACY.md`](PRIVACY.md).

<br>

## ⚙️ Install

<details open>
<summary><b>One command</b> (Claude Code, Codex, Cursor, OpenCode &amp; 75+ agents via <code>skills.sh</code>)</summary>

```bash
npx skills add tahasar/humor
```
</details>

<details>
<summary><b>Claude Code plugin</b></summary>

```text
/plugin marketplace add tahasar/humor
/plugin install humor@humor
```
</details>

<details>
<summary><b>Claude Code (git clone)</b>: personal or single project</summary>

```bash
# Personal (all projects)
git clone https://github.com/tahasar/humor ~/.claude/skills/humor

# One project only
git clone https://github.com/tahasar/humor .claude/skills/humor
```
</details>

<details>
<summary><b>Claude apps</b></summary>

Download [`humor.zip`](https://github.com/tahasar/humor/releases/latest/download/humor.zip) and add it as a skill in your settings. Don't use GitHub's **Download ZIP** button: its folder is named `humor-main`, which doesn't match the skill's name.
</details>

<details>
<summary><b>Other agents (Codex, Cursor, Windsurf, Antigravity, ...)</b></summary>

Any tool that reads the `SKILL.md` format can use it. Clone the repo and point your agent's skills directory at this folder.
</details>

<br>

## 🧠 Mechanisms

Jokes that live in **logic** travel across languages. Jokes that live in **one word** usually don't.

<table>
<tr>
<td valign="top" width="50%">

**✅ Travel well**

1. Delayed reveal
2. Reversal
3. Literal reading
4. Expert misses the obvious
5. Bathos
6. Deadpan understatement
7. Rule of three
8. Fake precision
9. Misdirection
10. Mirror twist
11. Anachronism
12. Running gag
13. Smash cut
14. Callback ending
15. Myth-then-debunk
16. Game of the scene (heightening)
17. Misplaced focus
18. Clash of context (far analogy)
19. Absurd hyperbole (one impossible thing)
20. Balanced self-deprecation
21. Tag / topper

</td>
<td valign="top" width="50%">

**⚠️ Rarely travel**

- Puns and homonyms
- Homophones and near-rhymes
- Spelling and grammar jokes
- Culture-only references

**🚫 Never**

- Jokes about grief, health or money trouble
- Ethnic, religious or regional stereotypes
- Jokes that punch down

</td>
</tr>
</table>

**Example: delayed reveal**

> The fort survived four sieges, two fires and a plague.
> *[beat]*
> The fifth siege was its own accountants.

<br>

## 🧩 Packs

The core skill works on its own. Packs load only when needed and split cleanly into two layers:

- **Language packs** (`references/locales/`) — **how jokes are built in a language:** wordplay, grammar tricks, translation pitfalls.
- **Audience packs** (`references/audiences/`) — **what a specific audience laughs at:** tone, shared rituals, pacing, and insider references.

### 🌍 Language packs

| Language | File | Status |
|---|---|---|
| 🇬🇧 English | [`en.md`](references/locales/en.md) | ✅ Available |
| 🇹🇷 Turkish | [`tr.md`](references/locales/tr.md) | ✅ Available |
| 🌐 Yours | [`_template.md`](references/locales/_template.md) | 🙌 Contributions welcome |

### 🎭 Audience packs

Real audiences overlap like a Venn diagram, not a rigid tree. Agents can **layer 1–2 (at most 3) packs** at once — broad + narrow (e.g. `european` + `bavarian`, where narrow overrides broad) or intersecting groups (e.g. `en` + `british` + `office`, or `tr` + `turkish` + `developers`).

> **The one rule:** describe how an audience jokes among itself, never jokes *about* an audience.

<table>
<tr>
<td valign="top" width="50%">

**🗺️ Regions** (`references/audiences/regions/`)

- [`anatolian.md`](references/audiences/regions/anatolian.md) — calm counter-logic, hospitality rituals, polite-surface irony
- [`british.md`](references/audiences/regions/british.md) — dry understatement, self-deprecation, weaponized politeness
- [`russian.md`](references/audiences/regions/russian.md) — stoic deadpan, bureaucratic irony, kitchen-table absurdism
- [`turkish.md`](references/audiences/regions/turkish.md) — urban deadpan escalation, bureaucratic satire, street-level wit

</td>
<td valign="top" width="50%">

**👥 Groups** (`references/audiences/groups/`) *(language-agnostic)*

- [`developers.md`](references/audiences/groups/developers.md) — legacy code archaeology, incident-report deadpan, production reality
- [`office.md`](references/audiences/groups/office.md) — calendar Tetris, corporate-speak literalism, sync meetings about syncs
- [`_template.md`](references/audiences/_template.md) — add yours (`students`, `parents`, `bavarian`, ...)

</td>
</tr>
</table>

Read the full rules and layering guide in [`references/audiences/README.md`](references/audiences/README.md).

<br>

## 📦 Structure

| Path | What it is |
|---|---|
| [`SKILL.md`](SKILL.md) | Core skill, language-neutral (~12 KB; loads references on demand) |
| [`.claude-plugin/`](.claude-plugin/) | Claude Code marketplace catalog ([`marketplace.json`](.claude-plugin/marketplace.json)) pointing to [`plugin/`](plugin/) |
| [`plugin/`](plugin/) | Clean Claude Directory plugin bundle ([`plugin.json`](plugin/.claude-plugin/plugin.json), static [`icon.svg`](plugin/assets/icon.svg), auto-synced skill) |
| [`scripts/`](scripts/) | Zero-dependency plugin sync & compliance validator ([`sync-plugin.mjs`](scripts/sync-plugin.mjs)) |
| [`evals/`](evals/) | Reproducible blind A/B benchmark prompts ([`cases.json`](evals/cases.json)) and 10-point [`rubric.md`](evals/rubric.md) |
| [`.github/`](.github/) | Auto-sync and release workflows, PR checklist, Discussions link, and issue forms |
| [`learned.template.md`](learned.template.md) | Starting point for `learned.md`, where the skill saves lessons and settings |
| [`plugin-overrides/`](plugin-overrides/) | Files that replace the root version inside the Claude plugin |
| [`assets/`](assets/) | Animated cover, How it works diagram and blind A/B evals scorecard |
| [`references/patterns.md`](references/patterns.md) | Comic forms and reusable joke shapes (loaded on demand) |
| [`references/dark-humor.md`](references/dark-humor.md) | Distance levers and dark-humor shapes (loaded only when `mild`/`on`) |
| [`references/learning.md`](references/learning.md) | Feedback storage and opt-in upstream lesson workflow (loaded on demand) |
| [`references/locales/`](references/locales/) | Language packs: [`en`](references/locales/en.md), [`tr`](references/locales/tr.md), [`_template`](references/locales/_template.md) |
| [`references/audiences/`](references/audiences/) | Composable audience packs: [`regions/`](references/audiences/regions/), [`groups/`](references/audiences/groups/), [`README`](references/audiences/README.md), [`_template`](references/audiences/_template.md) |
| [`PRIVACY.md`](PRIVACY.md) | What the skill stores, where, and when anything leaves your device |
| [`LICENSE`](LICENSE) | MIT license |

<br>

## 🤝 Contributing

New language and audience packs are the most useful contribution — check open [`good first issue`s](https://github.com/tahasar/humor/issues?q=is%3Aissue+is%3Aopen+label%3A%22good+first+issue%22) to jump right in.

| I want to... | Start here |
|---|---|
| Talk about what's funny, share hits & misses, or brainstorm packs | [GitHub Discussions](https://github.com/tahasar/humor/discussions) |
| Add a language pack | [`references/locales/_template.md`](references/locales/_template.md) |
| Add a regional or group audience pack | [`references/audiences/_template.md`](references/audiences/_template.md) |
| Fix or improve the core skill | Open an [issue](https://github.com/tahasar/humor/issues) first |

Ground rules for every pull request:

- ✍️ **Original examples only.** Don't paste jokes from websites, books or shows.
- 🎯 **Mechanism over material.** Explain *why* something is funny, not just *that* it is.
- 🤝 **No punching down.** If a joke needs a stereotype to work, it doesn't belong here.

<br>

## 📄 License

[MIT](LICENSE) © 2026 Taha Asar

<p align="center"><sub>Made with too many bad puns that didn't make the cut.</sub></p>

# Humor

Teach Claude when to joke, how jokes work, and how to write them well — without forcing gags or crossing boundaries.

Most AI humor fails in one of two ways: dropping forced clichés into every reply, or joking at the worst possible moment. **Humor** gives Claude judgment first and craft second.

## What it does

- **Reads the room first.** Stays strictly serious for bad news, grief, health, money, legal or safety issues, deadlines, and frustrated users. Never punches down.
- **21 humor mechanisms.** Moves beyond stock AI puns using incongruity, rule of three, deadpan understatement, escalation, callbacks, misdirection, literalism, self-deprecation, myth-then-debunk, and more.
- **3-part joke structure.** Builds a clean setup, places the pivot, puts the punch word dead last, and stops without explaining the joke.
- **Language packs (`en`, `tr`).** Adapts humor across languages by checking whether a mechanism travels or needs rebuilding in the target language.
- **Composable audience packs.** Layers 1–2 (up to 3) regional and group lenses (`anatolian`, `british`, `russian`, `turkish`, `developers`, `office`) to match how an audience jokes among itself — never jokes *about* a group.
- **Tunable tone.** Supports `Style` (`dry`, `playful`, `absurd`) and `Dark humor` (`off` by default, `mild`, or `on` with explicit distance guardrails).

## How to use it

Once enabled, the `humor` skill activates automatically whenever humor fits — casual banter, YouTube scripts, video narration, titles, hooks, captions, newsletters, or explaining why a joke lands. You can also invoke it directly with `/humor`.

Examples of what you can ask:

- "Rewrite this release note with a dry, developer-friendly touch."
- "Write a 60-second YouTube narration intro about daylight saving time — keep it witty, no cliché puns."
- "Use British + office humor for this newsletter opening."
- "Turn dark humor to mild and keep the style dry."
- "Explain why this joke works in English and adapt it naturally into Turkish."

## Data & privacy

This plugin ships Markdown instructions, reference guides, and a static SVG icon only. It includes no executable scripts, hooks, or MCP servers, collects no personal data, and makes no automatic network requests.

Optional preferences and generic comedy craft lessons you teach Claude are saved locally in `learned.md` (or Claude's persistent memory when the plugin folder is read-only). If a generic, non-personal lesson proves useful across multiple sessions, Claude may ask for your explicit approval before suggesting you share it as a public GitHub issue on the upstream repository — it never includes private details and never sends anything without your confirmation.

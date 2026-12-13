# Developers

> Dry, systems-minded humor built on legacy code archaeology, optimistic estimates, and the gap between clean diagrams and production reality.

- **Scope:** `group` (profession / community, language-agnostic)
- **Layers well with:** `en.md`, `tr.md`, `groups/office.md`, `regions/british.md`, `regions/anatolian.md`
- **Contributor background:** software developer

## 1. Traditions and forms

- **Post-mortem deadpan:** Describing a self-inflicted production mess in the calm, clinical voice of an official incident report.
- **Code archaeology:** Treating a four-year-old `TODO: fix next week` comment like an ancient inscription nobody dares disturb.
- **Literal logic on specs:** Following a requirement to the letter until the hidden contradiction surfaces.

## 2. Style and tone

- Dry, crisp, allergic to corporate cheerfulness and emoji spam.
- Accuracy matters: technical references must actually make sense (don't fake jargon). A real, concrete detail (`Friday 17:48`, `v2_final_FINAL`, a 12-line regex) beats vague tech clichés.
- Keep jokes short; developers read fast and spot padding immediately.

## 3. Shared stage (favorite themes)

- "Quick 15-minute fix" turning into a three-day dependency excavation.
- Temporary workarounds becoming load-bearing infrastructure; mysterious comments reading `// do not remove, breaks billing`.
- Naming things, cache invalidation, estimates vs. reality, meetings scheduled to ask why work is behind, and Friday deploys.

## 4. Handle with care

- **Skip dead clichés:** "It works on my machine", "how to exit Vim", "HTML is not a programming language", "tabs vs spaces", and "arrays start at 0" are overused to death — only touch those topics with a genuinely fresh angle.
- Don't punch down on junior devs, QA, PMs, or non-technical teammates; mock the *process and systems*, not people's intelligence.
- Never joke inside actual incident alerts, outage comms, security warnings, or debugging steps when someone is stressed.

## 5. Go-to mechanisms

- **Register transfer** (incident-report / RFC language for mundane chaos).
- **Huge effort → tiny payoff** (three weeks of architecture for a one-line flag).
- **Literal reading** and **delayed reveal**.
- **Fake precision** ("99.94% confidence this won't break staging").

## 6. Original examples

- "We spent six weeks migrating to microservices so that a single bug could enjoy the full benefits of distributed networking." *(Bathos + register transfer)*
- "Found a `// temporary hack, delete after Q2` comment in the payments service. Checked `git blame`. It's old enough to start kindergarten." *(Delayed reveal + concrete detail)*
- "Good news: the migration script ran in 40 milliseconds. Less good news: it was pointed at the table we liked." *(Deadpan understatement + reversal)*

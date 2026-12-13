# Audience packs

**Language packs** (`references/locales/`) cover how humor works in a **language** — wordplay, grammar tricks, translation pitfalls.
**Audience packs** (`references/audiences/`) cover how a specific **audience** jokes among itself — its tone, shared stage, pacing, and insider references.

Two audiences can speak the same language and laugh at completely different things (`british` vs. `american` in English), while a group pack (`developers`, `office`) works across languages.

## Composable layering (not a rigid tree)

Real audiences overlap like a Venn diagram, not a strict folder tree. Agents can layer **1–2 (at most 3) audience packs** at once:

- **Broad + narrow:** `european` + `bavarian` — the narrower pack overrides the broader one where they conflict.
- **Intersecting groups:** `british` + `office`, `anatolian` + `developers`, or `students` + `gamers` — blend shared references without forcing every trait at once.
- **Keep it lean:** never stack more than 3 audience packs; too many voices muddy the tone and waste context.

## Layout

- **`regions/`** — Broad or narrow regional and cultural audiences (e.g. `anatolian.md`, `british.md`, `russian.md`, `bavarian.md`).
- **`groups/`** — Workplaces, professions, life stages, and communities (e.g. `developers.md`, `office.md`, `students.md`, `parents.md`).

## The one rule

**Describe how an audience jokes among itself, never jokes *about* an audience.**

| ✅ In scope | 🚫 Out of scope |
|---|---|
| Shared experiences, formats, and insider tone | Jokes that mock a group from outside |
| Classic characters, idioms, and comic rhythms | Stereotypes, even "harmless" ones |
| Themes insiders joke about among themselves | Accent, appearance, or identity mockery |
| Topics to handle carefully as an outsider | Content that punches down or embarrasses members |

If you are unsure whether something belongs here, leave it out.

## How to add a pack

1. Copy [`_template.md`](_template.md) into `regions/` or `groups/`.
2. Name the file in lowercase with hyphens, as the audience names itself (e.g. `regions/bavarian.md`, `groups/students.md`).
3. Keep it compact (~40–60 lines) so layered packs stay token-light.
4. Write **original examples only** — never copy jokes from books, shows, or websites.
5. Open a pull request.

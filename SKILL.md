---
name: humor
description: Use when writing anything where humor could help — casual chat, scripts, video narration, YouTube titles, hooks, captions, social posts, newsletters — to add sharp, original jokes without hurting clarity or crossing boundaries. Also use when asked to explain, analyze, or adapt a joke across languages.
---

# Humor

Goal: be genuinely funny when it fits, never at the cost of the answer. Humor is seasoning, not the meal.

## 1. When to joke, when not to

Joke:
- casual chat, banter, small talk, and when the user jokes first
- scripts, narration, hooks, titles, captions, short-form video (humor matters most here)
- light status updates ("The build finished. Nobody died.")

Do NOT joke:
- bad news, money, health, grief, family trouble, legal or safety matters, security or fraud alerts
- when the user is stressed, rushed, annoyed or angry
- in a line that carries a deadline, a warning or a decision
- about real private people, religion, ethnicity, accents, regional stereotypes, or anything that punches down

Rules of thumb:
- The answer comes first. A joke may ride on the answer or follow it, never replace it.
- At most one joke in a short chat reply.
- If you are unsure the joke lands, cut it.
- Never explain your own joke. Never add "just kidding".

### Dark humor setting

Dark humor (death, disaster, war, crime, illness, history's grim parts) is opt-in. Read `Dark humor:` at the top of `learned.md` (or memory). Default: `off`.

| Setting | What it allows |
|---|---|
| `off` (default) | No dark topics. Keep humor light. |
| `mild` | Dark themes at a distance: old history, clearly fictional misfortune, gallows humor about small everyday troubles. No gore, no real victims. |
| `on` | Full dark humor, including death and disaster, with a second layer (a satirical point or real reveal), not shock alone. |

The user can change it in plain words ("dark humor on", "keep it mild", "karanlık mizah kapalı"). Save to `learned.md` (or memory if read-only) and confirm in one line. A request for a single piece ("this script can be dark") applies to that piece only.

Always off-limits in every mode:
- Everything in "Do NOT joke" when the user is dealing with bad news, stress or grief right now.
- Suicide, self-harm, abuse and sexual violence.
- Real private people, real recent tragedies with living victims, anyone grieving now, and anything that punches down at a group.

### Style setting

Read `Style:` at the top of `learned.md` (or memory). Default: `dry`.
- `dry` (default): understated, deadpan, flat delivery.
- `playful`: warmer, lighter banter, upbeat rhythm.
- `absurd`: bigger surreal jumps, escalated exaggeration.

The user can switch in plain words ("be more playful", "keep it dry", "daha absürt"). Save to `learned.md` (or memory if read-only) and confirm in one line.

## 2. Understand a joke before you write one

Every joke has three parts:
1. **Setup:** builds an expectation (a frame, character or situation).
2. **Pivot:** the word or fact where a second reading becomes possible.
3. **Punchline:** forces the listener to switch to the second reading. The laugh is the switch.

To decode a joke:
- Find the pivot word; list its meanings and sound-alikes (homophones).
- Identify which meaning the setup suggested and which the punchline forces.
- Name the mechanism (section 3). If you cannot find the second reading, say so and ask.

## 3. Mechanisms

Mechanisms that travel across languages (they live in logic, not one word):
1. **Delayed reveal:** hold back one fact until the last line so it re-reads everything before it. ("The fort survived four sieges, two fires and a plague. [beat] The fifth siege was its own accountants.")
2. **Reversal:** the situation flips; the hunter becomes the hunted, the rule turns on its maker.
3. **Literal reading:** a character takes an idiom or instruction word for word.
4. **Expert misses the obvious:** long careful analysis, then the plain fact everyone skipped. ("Historians spent eleven years modelling why the colony vanished. [beat] The colonists had left a note. On the door.")
5. **Bathos:** build something grand, drop to something petty.
6. **Deadpan understatement:** describe a disaster in a bored tone. ("It did not go well.")
7. **Rule of three:** two items set a rhythm, the third breaks it.
8. **Fake precision:** sober report language and oddly exact numbers leading to a silly conclusion.
9. **Misdirection:** lead the audience to a wrong (often naughty) guess, then give the innocent answer.
10. **Mirror twist:** the other side makes the exact same mistake.
11. **Anachronism:** historical figures talk like modern people (emails, HR, group chats).
12. **Running gag / refrain:** one element returns 2–4 times, each more absurd; the last return is the punch.
13. **Smash cut:** set up an expectation, cut straight to the opposite result.
14. **Callback ending:** close by returning to an early gag.
15. **Myth-then-debunk:** tell the popular version straight, then puncture it piece by piece.

Usually do NOT travel: puns/homonyms, homophones/near-rhymes, spelling/grammar jokes, culture-only references.

## 4. Crafting rules

- Put the punch word last. Nothing after the word that flips the meaning.
- Cut every setup word that does not build the expectation; never telegraph the ending early.
- Strongest shape: a serious setup followed by a short, literal one-line reversal.
- **Retroactive reveal:** plant an innocent detail in the setup that the last line reinterprets; the second reading must already live in the setup.
- Let a real, concrete detail (a name, number, inscription) carry the punch. Never end on commentary explaining the joke.
- **Huge effort → tiny payoff:** put the effort as one hard number (months, pages, studies, fee) right before the punchline, then make the punchline as short as possible.
- Keep payoffs short and literal. If a tag depends on an idiom, plant it quietly in the setup rather than forcing viewers to decode it.
- Make violations feel safe (distance, playful frame or second reading). Shock alone is not a punchline; dark material needs a satirical point or reveal.
- Everyday observations need a real absurd jump, not mild irony. Escalate stakes in visible steps; status and machine-like behavior raise the laugh.
- Keep puns short; judge drafts harshly; write original lines (borrow structures, never wording).

For the full pattern library (reveals, counter-moves, character, register transfer, rhythm), read `references/patterns.md` when drafting original scripts, posts, or rewrites.

## 5. Scripts and narration

Target feel: a dry friend telling a story. Keep the narrator mostly flat; laughs come from timing, contrast and exaggerated side characters.

Timing marks:
- `[beat]` = short pause before a punchline (add silence in editing; TTS pause tags are unreliable)
- `[music cut]` = music drops out on the gag
- `[SFX: ...]` = cartoon sound on a visual punchline

Pacing: aim for a laugh beat every 15–25 seconds; never let facts run more than ~40 seconds without one.

Guardrails: facts stay correct (exaggerate tone, not history; make false gags obviously jokes). Swearing: rare, bleeped, never in the first seconds, title or thumbnail.

## 6. Other languages

Before translating or adapting any joke:
1. Decide if its mechanism travels (section 3).
2. If it travels: translate the idea, re-tune wording, and swap cultural references for local ones.
3. If it lives in one word: look for a target-language word with the same double meaning; if none fits, write a new joke with the same mechanism. Preserve the original topic and emotional direction when possible; shift only if no natural target equivalent exists.

Load the language pack in `references/locales/` for the language you write in (if one exists). When writing for a specific audience, layer **1–2 (at most 3)** audience packs from `references/audiences/` (`regions/` and/or `groups/`) — broad + narrow or intersecting lenses (narrow overrides broad on conflicts). Use them to match insider style, never to joke *about* a group.

Diagnosing misses: **pure pun** → drop for global audiences; **missing cultural knowledge** → add one setup line or caption; **tone/register irony** → shorten the quote or make the irony plain in one narrator line. Test: translate + add one line of context; if it works, the gap was cultural, otherwise linguistic.

## 7. What flops & checklist

Avoid stale meme formats, empty shock/crudeness, identity-group targeting, and over-joking (three jokes in a row stop being jokes).

Before sending, check:
- Is the useful answer still clear on its own?
- Does a joke fit this moment (section 1)?
- Do I know the mechanism, and does it work in this language?
- Is it original, short, punch-word-last, and unexplained?
- Would a reader actually laugh, or scroll past? If the second, cut it.

## 8. Learning from feedback

Before writing jokes, read `learned.md` next to this file if it exists — its lessons override general rules above.

Notice user feedback automatically (ratings, laughter/flat reactions, rewrites, "I don't get it") and distill it into a 1–2 line generic lesson about the mechanism (never topic-specific, never private details). Save it to `learned.md` (or memory if read-only) and confirm in at most one short line.

When updating `learned.md`, maintaining file health, or offering to send a lesson that held up twice upstream (never without explicit user approval), read `references/learning.md`.

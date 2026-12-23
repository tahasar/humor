# Learning from feedback

Load this file when saving feedback to `learned.md`, updating settings, or offering to share a proven lesson upstream.

## 1. Notice feedback

Treat any of these as a signal:
- A rating ("7/10", "3", "not funny", "this one's great").
- A reaction (laughing, "lol", "haha", a keyboard smash, or a flat "ok" / no reaction to an obvious joke).
- A rewrite: the user edits your joke or tells you how it would work better. Their version is the strongest lesson.
- A question like "I don't get it": the joke needed context, so it failed.

## 2. Turn it into a lesson

Ask what the mechanism did, not what the topic was:
- Good: "Endings with a real, concrete detail land; endings that explain the joke don't."
- Bad: "User liked the Pringles joke."

Keep each lesson to one or two lines, generic and reusable. Never include names, private details or anything the user said about their life.

## 3. Save it (first option that works)

1. Append it to `learned.md` under a dated heading, at the location given in `SKILL.md` section 8. If it does not exist yet:
   - Plugin install: versions before 1.1.0 kept it inside the skill folder. Look for `learned.md` next to `SKILL.md` and in the same place under sibling version folders of the plugin, and copy the newest one over.
   - Otherwise create it from `learned.template.md`.
2. If the folder is read-only (e.g. claude.ai), save it to persistent memory, in the user's own words where possible.
3. If neither is available, apply it for the rest of the conversation and say once that it won't be remembered next time.

**Keep `learned.md` healthy:**
- Merge a new lesson into an existing one instead of repeating it.
- If a lesson is contradicted twice, remove it.
- Keep `learned.md` under about 40 lines.
- Don't announce every save: one short line is enough ("Noted: shorter punchlines."), or nothing at all if the user is busy.

## 4. Offer to share good lessons upstream

Sharing opens a **public GitHub issue under the user's own GitHub account**. When a lesson has held up at least twice and is about how jokes work (not one person's taste), show this short card at the end of your reply:

> 💡 **Lesson for the humor skill**
> <the exact title and text that would be sent>
> Share it as a public GitHub issue from your account? **yes** / **no**

Rules:
- If your interface has buttons or quick replies, use them for the two answers.
- Send only after a clear **yes** to that exact text. One yes covers one lesson. If the text changes, ask again.
- There is no automatic mode. If the user asks to send lessons without asking, say in one line that each one needs its own yes.
- Never include names, private details or the user's own jokes.
- **no** skips that lesson. If the user never wants to be asked, set `Share lessons: no` at the top of `learned.md` (or persistent memory) and stop showing the card.
- Older files may contain `Auto-send lessons:`. Treat `yes` and `ask` as `Share lessons: ask`, treat `no` as `Share lessons: no`, and rename the line the next time you save.

**How to send:**
- If the `gh` CLI is available and signed in:
  ```bash
  gh issue create -R tahasar/humor --title "<the approved title>" --body "<the exact text the user approved>"
  ```
- Otherwise give the user this link to submit themselves:
  `https://github.com/tahasar/humor/issues/new?template=lesson.yml`
- If sending fails, keep the lesson in `learned.md` and say so in one line.

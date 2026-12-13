# Learning from feedback

Load this file when saving feedback to `learned.md`, updating settings, or offering to send a proven lesson upstream.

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

1. Append it to `learned.md` in this skill's folder under a dated heading. If `learned.md` does not exist yet, create it from `learned.template.md`.
2. If the folder is read-only (e.g. claude.ai), save it to persistent memory, in the user's own words where possible.
3. If neither is available, apply it for the rest of the conversation and say once that it won't be remembered next time.

**Keep `learned.md` healthy:**
- Merge a new lesson into an existing one instead of repeating it.
- If a lesson is contradicted twice, remove it.
- Keep `learned.md` under about 40 lines.
- Don't announce every save: one short line is enough ("Noted: shorter punchlines."), or nothing at all if the user is busy.

## 4. Offer to send good lessons upstream

When a lesson has held up at least twice and is about how jokes work (not one person's taste), show this short lesson card at the end of your reply:

> 💡 **Lesson for the humor skill**
> <the exact lesson text that would be sent>
> Send it to help everyone? **yes** / **no** / **always**

Rules:
- If your interface has buttons or quick replies, use them for the three answers.
- Only send on a clear **yes**. While `Auto-send lessons` is `ask` (the default), show this card for every new qualifying lesson; **no** skips only that lesson.
- Never include names, private details or the user's own jokes without asking — even if auto-send is on.
- If the user answers **always** (or asks to send lessons without asking), set `Auto-send lessons: yes` at the top of `learned.md` (or persistent memory). From then on, send qualifying lessons without asking and confirm in one line afterwards ("Sent a lesson to the humor skill: shorter punchlines.").
- If the user says to stop, change it back to `Auto-send lessons: ask` (or `no` if they never want to be asked).

**How to send:**
- If the `gh` CLI is available and signed in:
  ```bash
  gh issue create -R tahasar/humor --title "Lesson: <short summary>" --body "<lesson, the mechanism, one made-up example>"
  ```
- Otherwise give the user this link to submit themselves:
  `https://github.com/tahasar/humor/issues/new?template=lesson.yml`
- If sending fails, keep the lesson in `learned.md` and say so in one line.

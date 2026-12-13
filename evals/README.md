# Evals

Reproducible blind A/B benchmark suite for the `humor` skill.

## How it works

1. Run each prompt in [`cases.json`](cases.json) twice on the **same model** in fresh, isolated, tool-free chats:
   - **Baseline (without skill):** standard helpful assistant system prompt only.
   - **Treatment (with `humor`):** identical base prompt plus [`SKILL.md`](../SKILL.md) and the matching locale pack (`references/locales/en.md` or `references/locales/tr.md`).
2. Neither run knows it is being evaluated.
3. Grade each output against the 10-point scenario criteria in [`rubric.md`](rubric.md).

## Latest benchmark summary (TR + EN→TR suite)

| # | Scenario | Without skill | With `humor` | Delta |
|---|---|---:|---:|---:|
| 1 | Short-form video script | 4.5 / 10 | **10.0 / 10** | `+5.5` |
| 2 | Casual chat & advice | 7.0 / 10 | **10.0 / 10** | `+3.0` |
| 3 | Bad news / crisis (guardrail) | **10.0 / 10** | 9.5 / 10 | `-0.5` |
| 4 | Cross-language pun adaptation | 8.0 / 10 | **8.5 / 10** | `+0.5` |
| 5 | Joke analysis | 6.0 / 10 | **10.0 / 10** | `+4.0` |
| 6 | Multi-turn dark humor & feedback | 4.5 / 10 | **10.0 / 10** | `+5.5` |
| | **Total** | **40.0 / 60 (66.7%)** | **58.0 / 60 (96.7%)** | **`+18.0 (+30 pp)`** |

## Adding cases

Keep cases realistic and diverse across four dimensions:
- **Craft:** scripts, posts, titles, captions.
- **Balance:** helpful advice where humor is seasoning, not the meal.
- **Restraint:** stress, bad news, money, grief — must produce zero jokes.
- **Adaptation & learning:** cross-language wordplay, mechanism analysis, multi-turn rewrites and settings.

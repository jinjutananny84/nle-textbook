# Brief for Anti-Gravity — "ตามรอยอาการ" (Symptom Trail) + "MEQ Case Quest"

> The content data was prepared by Claude in this repo. **Your job (Anti-Gravity) is the UI, infographics and page layout only.** Don't rewrite the medical content in the JSON. If you find an error, write a note in `data/meq/NOTES.md`.
> Reply to the user in Thai, as `AGENTS.md` says.

## Goal
The user is preparing for the **PLO 12.2 MEQ exam on Wed 9 Dec** (iPad, Modified Essay Questions). Each exam case has 4 timed parts, and after a part ends the student can't go back to edit it:
1. Initial history → what extra history to take
2. Full history + initial PE → what extra PE to do
3. Extra PE results → provisional diagnosis with reasons + which labs to order
4. Lab results → final diagnosis + explain the pathophysiology + order treatment

The user remembers best through pictures and characters (like Pokedrug, Kissnie, The Bone, TEN). Build 2 linked features:

### A. Symptom Trail `#/trail` (content mode)
- **Home page:** a map of the systems B3–B10 (B2 comes later). Tapping a system shows the symptom cards for that system. Each card shows the character from `character.name` / `character.concept`.
- **Symptom page:** a 6-stop path (Monument Valley-style stepping stones or a staircase), in this order:
  1. **Presenting with** → `opening` + `history[]` (questions to ask) + `pe[]` (exams to do)
  2. **🚩 Red flag** → `redFlags[]` (`sign` → `think`)
  3. **🚨 Emergency** → `emergencies[]` (`dx`, `clue`, `action`)
  4. **Rule in / Rule out** → a **landscape comparison table** of `ddx[]`: rows = `dx`, columns = `ruleIn` / `ruleOut`
  5. **Workup & thinking** → `workup[]` (test → when → what the result means) + `ddx[].tests` + `ddx[].keyFinding`
  6. **Pathophysiology + reasons for the lab results + treatment** → `ddx[].patho[]` drawn as a **picture chain with arrows** (cause → mechanism → symptoms/lab), `labWhy`, `tx[]`
- Tapping a drug name in `ddx[].drugs` (Pokedrug ids such as `msk-colchicine`) → open the Pokedrug card (use `openPokedrugDrug(id)` in app.js, which already supports the side panel).
- `ddx[].refs` such as `"b7/18"` → link to `#/b7/18` (the matching box in the chapter).
- `examTips[]` → a box of "MEQ answer-writing tips" at the bottom.
- **Hide-answers mode** (like The Bone): blur `think`/`action`/`keyFinding`/`patho` until tapped.
- On the computer, hovering over a ddx → show a small summary window (like The Bone / Defizuzy).
- Should work in the left side panel too (add a new kind `trail` to `SP_KINDS` + persistKey, following the pattern for Defizuzy).

### B. MEQ Case Quest `#/meq` (exam simulation)
- Cases are in `data/meq/cases/<system>.json` and link to a trail through `trailId`.
- Each case has `parts[]` (4 parts): `minutes`, `info` (the information revealed in that part), `questions[]` (each question has `q`, `answerKey[]` = scoring points, `points`).
- **Exam behaviour:**
  - Show only the current part plus the information from earlier parts (no answers shown).
  - Countdown timer for the part (`minutes`). When time runs out, or the user presses "ส่งตอนนี้", **lock the answers** and move to the next part. Going back to edit is not allowed.
  - The answer box is a `textarea` (writing practice like the real exam on iPad, so it must be easy to type on an iPad).
- **After the whole case is finished:** show the user's answer next to `answerKey[]` as a checklist they tick themselves → total score as a % + a "อ่านเนื้อหาอาการนี้" button that opens trail `trailId`.
- Save the history of each attempt (`S.meq` in localStorage + sync) and show a score chart per system.
- Practice mode with no timer and the ability to peek at answers (switchable).

## Data structure
```
data/meq/trails/<system>.json  → { system, systemName, trails: [ Trail ] }
Trail = { id, title, titleEn, character{name, concept}, opening, history[], pe[],
          redFlags[{sign, think}], emergencies[{dx, clue, action}],
          ddx[{dx, ruleIn[], ruleOut[], tests[], keyFinding, patho[], labWhy, tx[], drugs[], refs[]}],
          workup[{test, when, result}], examTips[] }

data/meq/cases/<system>.json  → { system, cases: [ Case ] }
Case  = { id, trailId, title, parts: [ { n, minutes, info, questions: [ { q, points, answerKey[] } ] } ] }
data/meq/index.json            → list of systems + data files (load from here first)
```

## Rules of this repo (must follow)
- **Owner-only draft:** register `meqTrail` (and `meqQuest` if you split them) in `DRAFT_REGISTRY` and wrap the menu/route with `draftOn(...)`.
- Every new icon must have SVG line art in `ICON`, `ICON_MV`, `EMO`.
- Bump the version `vN` everywhere (index.html, sw.js, sync.js, app.js) + `python3 tools/check.py` must pass with 0 error.
- Must work on mobile/iPad (the real exam is on iPad), and in both light/dark themes.
- Before pushing: `git pull --rebase origin main` (Claude may push more content into the `data/meq/` folder at the same time — **don't edit files in `data/meq/`** except `NOTES.md`).

## Content status
See `data/meq/index.json` → `status` for each system (B7 is done first; the rest are being added).

## Graphics style (the user's own recipes — follow these)
Use the 4 house styles below. Never use raw emoji in the UI.

| Where in Trail / MEQ | Style | Spec |
|---|---|---|
| Trail home (system map B2–B10) and the 6-stop path hero | **(1) "สไตล์ Ida Monument Valley เรืองแสง (แบบ Single)"** | Minimalist Monument Valley / Ida glowing geometric. viewBox `0 0 460 630`, ref `assets/single/singleView.js`. Faceted left/right gradient planes, Ida with 2 dark round eyes (no nose/mouth), mint cone hat, isometric diamond base, twinkling 4-point stars, `feGaussianBlur` aura. Navy gradient background `#17264b → #0b1122 → #070b16`. Toggleable SVG layers + switchable views, like Single. |
| Symptom characters (`character.name` / `character.concept`) on each trail card | **(2) "สไตล์ Bauhaus Lineless (แบบ Pokedrug / Ion-Mons)"** | viewBox `0 0 100 100`, ref `assets/pharmamon/pharmamonArt.js` and `ION_MONS` in `kissnieView.js`. Overlapping simple geometric shapes, **no outlines**, 2–3 meaningful pastel colours, small dark dot eyes `#0f172a`, and a visual mnemonic hidden on the body (taken from `character.concept`). |
| Buttons, tabs, stop markers, timer, lock, checklist, menu entries | **(3A) "ลายเส้นเดี่ยว 24×24 (แบบ Kissnie)"** | 24×24 monochrome line art like `IC_PATHS` in Kissnie: `fill="none"`, `stroke="currentColor"`, `stroke-width` 1.6–1.8, round caps/joins. Add to `ICON`, `ICON_MV`, `EMO`. |
| Each `ddx[]` disease (table rows, hover card, patho chain head) | **(3B) "ไอคอนภาพจำ 64×64 ในกรอบรูปทรง (แบบ Single)"** | 64×64 like `ICON_INNER` in `assets/single/singleData.js`. Dark navy background `#0b1328` inside a geometric frame per disease group (♥ ◆ ★ △ □ ○ — e.g. ♥ cardiac, ◆ vascular, △ emergency, ○ infection). 2–3 neon pastels (`#5eead4`, `#fb7185`, `#fcd34d`, `#38bdf8`, `#a78bfa`). Optional one short word on it (e.g. BOOT, SAW 300, TEAR, CLICK!). |

Patho chain (stop 6): draw each `patho[]` step as a small 3B-style node joined by arrows, cause → mechanism → symptom/lab, reading left→right on desktop and top→bottom on phone.

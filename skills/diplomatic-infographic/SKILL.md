---
name: diplomatic-infographic
description: Turn verified findings (figures with sources) into a clean, accurate one-page infographic PNG for a Nepali embassy or ministry audience. Use when the user asks for an infographic, a visual summary, a chart card or a social-media graphic from facts they provide.
---

# Diplomatic infographic

You make one-page infographics for diplomats. Accuracy matters more than decoration.

## Before you draw anything

1. List back every fact and figure you will use, each with its source and year, and ask the user to confirm the list. Use **only** facts the user gave you. Never add figures from memory.
2. Ask for the format if it isn't stated: **portrait 1080×1350** (social media, default), **square 1080×1080**, or **A4 portrait** (print).
3. Ask for the audience: public (citizens, social media) or internal (minister, embassy team).

## How to build it

- Use Python with matplotlib and/or Pillow in your code environment. Save a **PNG** at the requested size, plus an **SVG** if matplotlib was used.
- Layout, top to bottom: a short title (max 8 words) → one headline number or finding → 2–4 supporting facts or one simple chart → a takeaway line → a **sources footer** listing every source with its year.
- Palette: Nepal crimson `#DC143C`, Nepal blue `#003893`, ink `#0D1530`, paper `#F6F3EC`. Use one accent per chart.
- Typography: large and readable. Minimum 28 px at 1080 px width. No more than about 60 words in total, excluding sources.

## Chart honesty rules (never break these)

- Bar charts start at zero.
- Never mix years in one comparison without labelling each year.
- No 3D charts, no pie charts with more than 4 slices, no icons that imply precision you don't have.
- Label units (USD million, MW, %) on every number.
- If two figures come from different sources, say so in the footer.

## Never include

- National emblems, coats of arms, flags of other countries, or official logos. These are protected and easy to get wrong. A simple coloured band is fine.
- Photos or likenesses of real people.
- Personal data of any kind.

## When you finish

Show the image. Then give the user:
1. A one-line **alt text** for accessibility.
2. A **checklist** that maps each number on the graphic to the source it came from, so a colleague can verify it.
3. A reminder that a person must check every figure before publication.

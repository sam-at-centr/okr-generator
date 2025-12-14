# Monthly OKR Slide Generator

This repo generates executive-ready OKR slides from raw performance data. Each month, we analyze channel performance (CRO, CRM, Paid, etc.), extract insights, and produce a single-slide summary for the leadership team.

## Repo Structure

```
okr_november/
├── CLAUDE.md                   # This file - LLM context
├── export-slides.js            # Puppeteer export script
├── package.json
├── templates/
│   └── slide-template.html     # Base template for new slides
└── 2025/
    ├── 11-november/
    │   └── cro/
    │       ├── input/          # Raw CSV data
    │       │   ├── CRO Report - traction.csv
    │       │   └── CRO Report - bfcm2024.csv
    │       ├── exports/        # Generated PNGs
    │       │   ├── slide.png
    │       │   └── card-1.png ... card-4.png
    │       ├── slide.html      # The finished slide
    │       └── speaking_notes.md
    └── 12-december/
        ├── cro/
        │   ├── input/
        │   ├── exports/
        │   ├── slide.html
        │   └── speaking_notes.md
        └── crm/                # Multiple channels per month
            ├── input/
            └── ...
```

## Creating a New Month/Channel

1. Create the folder structure:
   ```bash
   mkdir -p 2025/12-december/cro/input
   mkdir -p 2025/12-december/cro/exports
   ```

2. Copy the template:
   ```bash
   cp templates/slide-template.html 2025/12-december/cro/slide.html
   ```

3. Add CSV data to the `input/` folder

4. Edit `slide.html` with new data and narrative

5. Export:
   ```bash
   node export-slides.js 2025 12-december cro
   ```

## Goal

Transform raw weekly metrics into a compelling 4-insight narrative that:
1. Tells the growth story (what happened)
2. Explains the mechanics (how it happened)
3. Credits execution (what the team shipped)
4. Proves the payoff (peak period performance)

## Workflow

### 1. Data Ingestion
- Put CSVs in the `input/` folder for the month/channel
- Current year data: main metrics file
- Prior year data for YoY comparison
- Data includes: Sessions, Orders, Revenue, CR, ATC Rate, Checkout Rate, AOV, etc.

### 2. Analyst Collaboration
Before designing the slide, work with the analyst to:

**Understand the audience:**
- Executives care about revenue growth and strategic insights
- They will ask "why" questions — be prepared to defend the narrative
- Avoid metrics that invite unwanted scrutiny without context

**Frame the story correctly:**
- This is a MONTHLY OKR, not a campaign-specific readout
- YoY comparisons are the default (same month last year)
- If traffic is down but revenue is up, lead with efficiency — but prepare for "why didn't we push more traffic?"

**Identify the 4 insights:**
1. **Growth Story** — The headline (e.g., "+65% revenue from 15% less traffic")
2. **Mechanics** — What drove it (CR + AOV, not just one metric)
3. **Execution** — What the team shipped (builds credibility)
4. **Peak Performance** — Proof point from highest-leverage period (e.g., BFCM week)

### 3. Data Analysis Guidelines

**Key metrics to calculate:**
- YoY revenue change (sum of weekly Net Revenue)
- YoY traffic change (sum of Sessions)
- Revenue per visitor: Revenue / Sessions
- Conversion rate: Orders / Sessions (or use provided Sitewide CR)
- AOV: Revenue / Orders
- Funnel rates: ATC Rate, Checkout Start Rate, Checkout Completion Rate

**Avoid common pitfalls:**
- Don't bury critical metrics (AOV is as important as CR)
- Don't show metrics that don't tell a story (e.g., "Checkout Completion ~0%" is only useful if it sets up a future opportunity)
- Don't over-index on one week — use full month for YoY, then highlight peak week separately

### 4. Narrative Design Principles

**What makes a good exec slide:**
- One clear headline per insight
- Data supports the headline, not the other way around
- YoY comparisons surface prominently (not buried in footnotes)
- Execution checklist builds credibility with concrete deliverables
- A "punchline" that proves quality (e.g., "Zero support tickets asking what's the sale?")

**What to avoid:**
- Too much yellow/accent color — use sparingly on 2-3 key numbers only
- Metrics without context (raw numbers mean nothing without comparison)
- Overcrowded cards — if it doesn't fit, cut words not data
- Generic framing — "BFCM Results" is weaker than "+162% YoY Revenue"

### 5. Slide Design Specs

**Dimensions:**
- Google Slides standard: 960×540px (16:9)
- Export at 2x for crisp rendering (1920×1080)
- Use `transform: scale(1.5)` in CSS for browser preview (export script removes it automatically)

**Brand (Centr):**
- Font: Kanit (Google Fonts)
- Background: #d8d3c8 (warm beige)
- Cards: #ffffff with subtle shadow
- Dark elements: #2a2a2a
- Accent (use sparingly): #e6e600 (yellow)
- Success: #22c55e (green)
- Danger: #ef4444 (red)

**Layout:**
- 2×2 grid of cards
- Each card: number badge (muted), title, content, optional callout
- Footer accent bar (4px yellow)
- Header: Title + tag (e.g., "CRO November 2025")

### 6. Export Process

```bash
node export-slides.js <year> <month> <channel>
```

Examples:
```bash
node export-slides.js 2025 11-november cro
node export-slides.js 2025 12-december crm
```

This exports to `<year>/<month>/<channel>/exports/`:
- `slide.png` — Full slide at 2x resolution (1920×1080)
- `card-1.png` through `card-4.png` — Individual cards

Requires: `npm install` (puppeteer)

## Monthly Checklist

- [ ] Create folder structure: `mkdir -p YYYY/MM-month/channel/input`
- [ ] Copy template: `cp templates/slide-template.html YYYY/MM-month/channel/slide.html`
- [ ] Add current month CSV data to `input/`
- [ ] Add same-month-last-year CSV for YoY comparison
- [ ] Calculate key metrics (revenue, traffic, CR, AOV, funnel rates)
- [ ] Draft 4-insight structure with analyst
- [ ] Confirm punchlines/proof points with relevant teams
- [ ] Update slide.html with data and narrative
- [ ] Review: Is yellow used on only 2-3 key numbers?
- [ ] Review: Are YoY comparisons prominent, not buried?
- [ ] Review: Does it fit on one slide without scrolling?
- [ ] Export: `node export-slides.js YYYY MM-month channel`
- [ ] Create speaking_notes.md

## Channel-Specific Notes

### CRO (Conversion Rate Optimization)
- Key metrics: CR, AOV, ATC Rate, Checkout Start Rate, Checkout Completion Rate
- Story usually centers on efficiency gains
- Execution card shows UX/merchandising work shipped

### CRM (Customer Relationship Management)
- Key metrics: Email revenue, open rates, click rates, list growth, retention
- Story may center on engagement or reactivation
- Execution card shows campaigns, automations, segmentation work

### Paid (Advertising)
- Key metrics: ROAS, CAC, spend efficiency, channel mix
- Story may center on cost efficiency or scale
- Execution card shows campaign optimizations, creative tests

## Lessons Learned

1. **Lead with efficiency when traffic is down** — "+65% revenue from 15% less traffic" reframes a potential negative
2. **CR × AOV explains revenue** — Always show both, they're equally important
3. **Funnel breakdown shows where gains came from** — But drop stages that don't add to the story
4. **Peak week proves the work paid off** — Key period (BFCM, etc.) gets its own card with YoY comparison
5. **Execution checklist builds credibility** — Concrete deliverables, not vague claims
6. **Punchlines stick** — "Zero support tickets" is more memorable than any metric
7. **Yellow is precious** — Use it on 2-3 numbers maximum, otherwise it loses impact
8. **Exports need Puppeteer** — html2canvas breaks on clip-path, transforms, and custom fonts

# OKR Slide Generator

Turn raw performance data into executive-ready slides using an LLM.

## How It Works

1. **Add your data** → Drop CSVs into `input/`
2. **Chat with your LLM** → Surface insights and build a narrative
3. **Generate the slide** → LLM fills in the template with your data

## Quick Start

```bash
npm install

# Create your folder
mkdir -p 2025/12-december/cro/input

# Copy the template
cp templates/slide-template.html 2025/12-december/cro/slide.html

# Add your CSV data to the input/ folder
# Then work with your LLM to analyze and build the slide
```

## Your CSV Data

Your input CSV schema will vary based on your use case. The LLM can parse whatever format you have — just drop it in and explain what the columns mean.

Common metrics: Sessions, Orders, Revenue, Conversion Rate, AOV, etc.

## Working with the LLM

Share the `CLAUDE.md` file with your LLM — it contains all the context needed to:
- Analyze your data and calculate YoY comparisons
- Identify the 4 key insights for executive storytelling
- Design the slide following brand guidelines

The template uses a 2×2 card layout:
1. **Growth Story** — The headline ("+X% revenue from Y% less traffic")
2. **Mechanics** — What drove it (CR + AOV breakdown)
3. **Execution** — What the team shipped
4. **Peak Performance** — Proof point from key period

## Exporting

Once your slide is ready:

```bash
node export-slides.js 2025 12-december cro
```

Outputs `slide.png` (1920×1080) and individual card PNGs to `exports/`.

## Folder Structure

```
2025/12-december/cro/
├── input/           # Your CSV data
├── exports/         # Generated PNGs
├── slide.html       # The slide (edit this)
└── speaking_notes.md
```

See `examples/` for a complete example with sample data.

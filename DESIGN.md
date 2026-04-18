# Design Brief: Luminous Brutalism Agency Website

## Tone & Direction
Stark brutalist geometry meets digital minimalism. Monochrome palette with vibrant red accents. Designed to command attention through high contrast and bold typography rather than decoration. Unusual layouts and sharp transitions reflect premium agency positioning.

## Palette & Tokens

| Token | OKLCH | Hex | Usage |
|-------|-------|-----|-------|
| Background | 0 0 0 | #000000 | Full-page black |
| Foreground | 1.0 0 0 | #FFFFFF | Primary text |
| Accent | 0.55 0.23 28 | #FF0033 | CTAs, highlights, red footer |
| Card | 0.08 0 0 | #0D0D0D | Subtle content containers |
| Border | 0.2 0 0 | #333333 | Dividers, input borders |
| Muted | 0.4 0 0 | #666666 | Secondary text, disabled states |

## Typography

| Tier | Family | Size | Weight | Usage |
|------|--------|------|--------|-------|
| Display | General Sans | 3.5rem / 48px+ | 700 (bold) | Hero headline, section titles |
| Headline | General Sans | 2rem / 32px | 700 | Service/portfolio titles |
| Body | General Sans | 1rem / 16px | 400 | Paragraphs, descriptions |
| Mono | Geist Mono | 0.875rem / 14px | 400 | Code, sub-labels |

## Structural Zones

| Zone | Background | Depth | Border | Notes |
|------|------------|-------|--------|-------|
| Header | Black | — | None | Minimal; no nav required |
| Hero | Black | — | None | Full-bleed, centered, h-screen |
| Service Cards | Charcoal (#0D0D0D) | Raised | 1px light-grey border | White text, red accents on hover |
| Portfolio Image | Black | Fixed/sticky | None | 60% width, vertical stack |
| Portfolio Text | Black | Scrollable | Left border 1px grey | 40% width, high padding |
| Philosophy | Black | — | None | Massive typography |
| Footer | Red (#FF0033) | — | None | Full-width, black text |

## Spacing & Rhythm
- Hero padding: 4rem vertical, centered container
- Section gaps: 6rem vertical between major sections
- Card padding: 2rem internal
- Text line-height: 1.6 for body, 1.2 for headlines
- Grid: 4-column mobile, 12-column desktop

## Component Patterns
- **Buttons**: Red background, white text, sharp corners (0px radius), bold sans-serif, no shadow
- **Service Cards**: Dark charcoal background, 1px light border, red highlight on left edge (4px), hover lifts opacity
- **Portfolio Images**: Placeholder frames with 1px charcoal border, stacked vertically
- **Text Blocks**: Left-aligned, no background, high contrast white on black

## Motion & Animations
- **Fade-in-up**: 0.6s ease-out on all section headers upon scroll
- **Glitch hover**: Rapid clip-path shifts on button hover (red/white offset layers)
- **Smooth scroll**: Site-wide (enabled via CSS scroll-behavior)
- **Stagger**: Service cards enter with 0.1s delay between each

## Constraints
- No rounded corners (radius: 0px)
- No gradients — solid colors only
- No drop shadows or glows
- No emoji or decorative icons
- Red used sparingly (only CTAs, accents, footer)
- Pure monochrome + single accent color (no tertiary palette)

## Signature Detail
Brutalist red footer serves as ultimate CTA zone — entire section becomes a high-contrast call-to-action. Monospace sub-headline in hero uses red brackets `[ DIGITAL ARCHITECTS ]` to frame the tagline with geometric precision.

## Dark Mode
Dark mode only. No light-mode variant. Palette is optimized for dark backgrounds and high-contrast white text.

# Pancha Pakshi design system

**Product:** daily timing tool for Tamil/South Indian families, elders to young adults, phone first.
**Style:** warm, calm, saffron-and-parchment; large readable type; one accent; status colour always paired with an icon and a word.

## Tokens
- Colour (semantic, light/dark mapped): bg, surf, surf2, ink, mut, line, acc, acc2; status best/good/ok/avoid
- Spacing 4/8/12/16/24/32; radius 10/14/20/26
- Type: system + Noto Indic stack; 16px body, 1.55 line-height; scale 12/13.5/16/19/24/30
- Motion: 120ms (press), 200ms (reveal), ease cubic-bezier(.2,.7,.2,1); disabled under prefers-reduced-motion

## Patterns
- Bottom tab bar, 5 items (Today, Plan, Day, Learn, Me), hash deep links (#plan), 64px tall, safe-area aware
- Icons: one family (Lucide-style, 24px grid, 1.9 stroke), inline SVG, aria-hidden when beside text. Emoji only for bird illustrations (content)
- Targets >= 44px; pressed state by colour, never layout shift
- Status = icon + label + colour (never colour alone)
- First run lands on Me with an empty-state CTA on other tabs

## Accessibility
- Contrast >= 4.5:1 for text in both themes; focus ring 3px; semantic buttons, aria-current on nav, aria-pressed on toggles
- Text size control (3 steps), six languages, lang attribute updated

## Anti-patterns avoided
Emoji as structural icons, hover-only actions, placeholder-only labels, gray-on-gray text, many nav items.

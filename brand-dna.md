# Brand DNA: Home of Mercy Community Development

Direction: "Open Door" (chosen by the studio on 4 Dec 2026, like the other new community sites: one strong direction per site).

## 1. Brief
- Who: Brampton (Peel Region) community development organization. Domain bought 2 Dec 2026. Contacts, people and real photos to come.
- Visitors must: get help (food first), find a program, volunteer or give, contact.
- Personality: welcoming, steady, hopeful. Not: not pitying, not churchy-generic, not corporate.
- Roots: the name itself: a home whose door is always open; lamplight in a doorway; the welcome mat.
- Program names (studio doc "Program names by organization"): Mercy Table, Mercy Rising Youth, Graceful Strength, Mercy Women in Tech, Silver Mercy Connect, Hand in Hand, Gentle Mercy Wellness, Brampton Nights of Culture, Open Door Welcome.

## 2. Design system (tokens in `tailwind.config.ts`)
| Role | Colour | Meaning |
| --- | --- | --- |
| Porcelain | `#F5F6F2` (2 `#ECEEE7`) | clean, cool welcome: page background |
| Cobalt | `#2D4FA0` (soft `#5876C4`, pale `#DDE5F6`) | the open door: brand, buttons with white text |
| Ink | `#161C2C` (2 `#232B40`) | deep text and dark sections |
| Marigold | `#E9A23B` (pale `#FBEACB`) | lamplight: lintels, accents, ink text on it |
| Slate | `#4B5468` | body text on porcelain |
All text/background pairs used pass WCAG AA (cobalt on porcelain 7.1:1, white on cobalt 7.7:1, slate on porcelain 7.0:1, ink on marigold 7.8:1; marigold is never used for small text on cobalt).

- Type: Bricolage Grotesque Variable (bold, warm grotesque headings) + Atkinson Hyperlegible (body, built for readability).
- Layout rhythm: cobalt rule across the top of every opener; split hero with the door photo; programs as a building directory (house-number plates "No. 01"); alternating porcelain / porcelain-2 bands; cobalt quote band; marigold invitation band.
- Shape language: doorway frames (`.door`, `.door-sm`): tall rounded top, square bottom, a marigold lintel bar; squared buttons (12 px radius); house-number plates (`.plate`).
- Signature: on the home page a cobalt door with a marigold knob swings open on arrival to reveal the photo, with a marigold welcome mat beneath ("Come in. You're welcome here."). Accent words in headings sit on a band of lamplight.
- Imagery: neighbours serving neighbours, women's circles, seniors with youth, Canadian-flag culture nights; North American settings only.
- Motion: door swing, gentle fade-ups; all off under `prefers-reduced-motion` (the door is simply open).
- Overlap check: no other client uses cobalt + marigold, this font pairing, doorway frames or house-number plates.

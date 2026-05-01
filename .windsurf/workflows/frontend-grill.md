---
description: Optimal frontend design workflow combining deep requirements discovery with distinctive design execution
---

# Frontend Grill — The Optimal Design Workflow

A workflow that combines the relentless requirements discovery of "grill me" with the bold, distinctive design principles of frontend-design to create truly memorable interfaces.

## Phase 1: Discovery — The Grill

Ask one question at a time. Don't proceed until each answer is clear.

### 1. Purpose & Problem

- What problem does this interface solve?
- Who are the primary users? What do they care about?
- What would make this interface "successful" from the user's perspective?

### 2. Context & Constraints

- What is the technical stack? (React, Vue, vanilla, etc.)
- Are there any hard constraints? (brand colors, accessibility requirements, performance budgets)
- What existing design system or assets must we work with, if any?

### 3. Differentiation & Memory

- What's the one thing someone will remember about this interface?
- What makes this UNFORGETTABLE compared to generic alternatives?
- What would be the headline someone uses to describe this to a friend?

### 4. Tone & Aesthetic Direction

Pick a bold direction. Recommend one based on the context, but let them choose or refine:

| Direction | Best For |
|-----------|----------|
| **Brutally minimal** | Tools, dashboards, clarity-first experiences |
| **Maximalist chaos** | Creative portfolios, art projects, events |
| **Retro-futuristic** | Tech products, gaming, sci-fi contexts |
| **Organic/natural** | Wellness, sustainability, lifestyle brands |
| **Luxury/refined** | Premium services, fashion, hospitality |
| **Playful/toy-like** | Education, children, casual consumer apps |
| **Editorial/magazine** | Content-heavy, publishing, storytelling |
| **Brutalist/raw** | Developer tools, counter-culture brands |
| **Industrial/utilitarian** | B2B tools, manufacturing, logistics |
| **Soft/pastel** | Healthcare, personal services, gentle experiences |

### 5. Content & Structure

- What content types need to be displayed? (text, images, data, forms, media)
- What is the primary action users should take?
- What is the information hierarchy? (what's most important?)
- Are there specific interactions that need special attention?

### 6. Motion & Interaction

- What state changes need animation? (page loads, transitions, micro-interactions)
- What should feel fast vs. deliberate?
- Any hover states, modals, or progressive disclosure needed?

---

## Phase 2: Design — Apply Frontend Principles

Once the discovery phase is complete, commit to a bold direction and execute with these principles:

### Typography

- Pair a **distinctive display font** with a refined body font
- Use **fluid sizing with `clamp()`** for responsive scales
- Create clear hierarchy with varied weights and sizes
- **Avoid**: Inter, Roboto, system defaults, monospace for "tech vibes"

### Color & Theme

- Commit to a **cohesive, intentional palette** (dominant colors with sharp accents)
- Use **OKLCH, `color-mix()`, `light-dark()`** for modern, maintainable colors
- Tint neutrals toward your brand hue for subconscious cohesion
- **Avoid**: Pure black/white, gradient text as "impact," cyan-on-dark "AI palette"

### Layout & Space

- Create **visual rhythm through varied spacing** (tight groupings, generous separations)
- Embrace **asymmetry and unexpected compositions**
- Break the grid intentionally for emphasis
- Use **container queries** for component-level responsiveness
- **Avoid**: Card grid templates, hero metric layouts, centered everything

### Visual Details

- Use **intentional decorative elements** that reinforce brand
- Make every interactive surface feel intentional
- Design empty states that teach, not just inform
- **Avoid**: Glassmorphism everywhere, sparklines as decoration, rounded rectangles with generic shadows

### Motion

- Focus on **high-impact moments**: one orchestrated page load with staggered reveals
- Use **exponential easing** (ease-out-quart/quint/expo) for natural deceleration
- Animate `transform` and `opacity` only—not layout properties
- **Avoid**: Scattered micro-interactions, bounce/elastic easing

### Interaction

- Use **optimistic UI** — update immediately, sync later
- **Progressive disclosure** — start simple, reveal sophistication through interaction
- Make every button earn its place (ghost, text links, secondary styles)
- **Avoid**: Modals unless truly necessary, repetitive information

---

## Phase 3: Quality Check — The AI Slop Test

Before finishing, verify:

> If you showed this interface to someone and said "AI made this," would they believe you immediately?

If yes — **that's the problem**. Iterate until the design makes someone ask "how was this made?" not "which AI made this?"

**Checklist:**

- [ ] Typography is distinctive and intentional
- [ ] Color palette is cohesive and avoids "AI defaults"
- [ ] Layout has rhythm and intentional asymmetry
- [ ] No card-grid templates or hero-metric layouts
- [ ] Motion serves a purpose, not decoration
- [ ] Every element earns its place
- [ ] The interface is memorable and differentiated

---

## Usage

Invoke this workflow when you need a frontend interface that:

- Goes beyond generic templates
- Has a clear, distinctive point of view
- Solves a real problem for real users
- Will be remembered and shared

**Do not use** for:

- Internal admin tools where function trumps form
- Quick prototypes that will be discarded
- Interfaces where users expect "familiar" over "differentiated"

---

*This workflow combines the relentless questioning of grill-me with the bold execution principles of frontend-design to create interfaces that don't just work—they make an impression.*

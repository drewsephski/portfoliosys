# Refactor & Enhance Classic Portfolio with Retro UI

## Mission
Greatly enhance this brutalist portfolio using retro UI for consistent brutalist components and a more refined UI/UX with a better hero section and overall design and layout.

## Current State Analysis
The portfolio at `app/portfolio/classic/page.tsx` has a solid brutalist foundation but contains several AI slop patterns that need addressing:

### Strengths to Preserve

- Strong border-based brutalist aesthetic
- Good use of existing retro UI Button and Badge components  
- Effective kinetic typography in hero section
- Distinctive display typography

### AI Slop Patterns to Fix

1. **Generic metric layouts** - Stats section follows predictable "big number, small label" template
2. **Repetitive hover states** - Contact links use identical black→accent transitions
3. **Monochrome fallbacks** - Areas relying on basic grays instead of brand colors
4. **Standard animations** - Basic fade-in/slide effects without personality
5. **Card-heavy patterns** - Some elements unnecessarily wrapped in containers

## Enhancement Requirements

### 1. Import & Use All Retro UI Components
```typescript
// Add these imports to replace custom implementations
import { Button, Badge, Card, Input, Text, Carousel, Dialog } from "@/components/retroui"
```

### 2. Hero Section Enhancement

- **Replace generic role badges** with distinctive retro UI Badge variants
- **Enhance CTA buttons** using retro UI Button with proper brutalist variants
- **Improve the photo section** with retro UI Card components and better visual hierarchy
- **Refine ticker animations** with more sophisticated motion patterns

### 3. Stats Section Redesign

- **Break the metric template** - Use retro UI Card components for each stat
- **Add visual variety** - Different sizes, arrangements, or visual treatments per stat
- **Incorporate icons** meaningfully, not as decorative afterthoughts
- **Use retro UI Badge** for stat labels instead of plain text

### 4. About Section Improvements

- **Replace skill badges** with retro UI Badge variants for consistency
- **Use retro UI Card** for the quote block to make it stand out
- **Enhance typography** using retro UI Text component for better hierarchy
- **Improve spacing** with varied, intentional rhythms

### 5. Contact Section Overhaul

- **Replace generic link cards** with retro UI Card components
- **Use retro UI Button** for the primary CTA with enhanced variants
- **Add retro UI Input** components for a contact form (optional enhancement)
- **Create distinctive hover states** that feel brutalist, not generic

### 6. Typography & Spacing

- **Use retro UI Text** component throughout for consistent typography
- **Vary spacing intentionally** - Create rhythm with tight groupings and generous separations
- **Improve visual hierarchy** with better size and weight variations
- **Remove monospace overuse** - Reserve for truly technical content

### 7. Color & Visual Consistency

- **Tint neutrals toward accent colors** - Even subtle hints create cohesion
- **Use retro UI color system** consistently across all components
- **Avoid pure black/white** - Always tint for more natural appearance
- **Enhance accent usage** - Make colors feel intentional, not decorative

### 8. Motion & Interactions

- **Replace standard animations** with more distinctive brutalist motion
- **Use transform-only animations** - Avoid width/height/margin/padding animations
- **Add micro-interactions** that reinforce the brutalist aesthetic
- **Implement staggered reveals** with exponential easing (ease-out-quart/quint)

## Specific Implementation Tasks

### Phase 1: Component Integration

1. Add missing retro UI imports
2. Replace all generic buttons with retro UI Button
3. Replace all badges with retro UI Badge variants
4. Wrap appropriate sections in retro UI Card components

### Phase 2: Hero Section Enhancement

1. Redesign role cycling with retro UI Badge
2. Enhance CTA buttons with proper retro UI variants
3. Improve photo section with retro UI Card
4. Refine ticker animation and styling

### Phase 3: Content Sections

1. Redesign stats section to break metric template
2. Enhance about section with retro UI components
3. Overhaul contact section with distinctive patterns
4. Apply retro UI Text throughout for typography consistency

### Phase 4: Visual Refinement

1. Enhance color scheme with retro UI consistency
2. Improve spacing and visual rhythm
3. Refine animations and micro-interactions
4. Ensure brutalist aesthetic is maintained throughout

## Design Principles to Follow

### Brutalist Consistency

- **Borders over shadows** - Use 2.5px borders consistently
- **Sharp corners** - Avoid rounded corners unless intentional
- **Bold typography** - Use display fonts with confidence
- **High contrast** - Clear visual hierarchy through contrast

### Retro UI Integration

- **Component consistency** - Use retro UI variants properly
- **Prop usage** - Leverage size, variant, and className props effectively
- **Composition patterns** - Combine retro UI components thoughtfully
- **Visual hierarchy** - Let retro UI components guide the structure

### Anti-AI-Slop Measures

- **Avoid templates** - Break predictable layouts intentionally
- **Vary patterns** - No identical repeated elements
- **Purposeful decoration** - Every visual element should have meaning
- **Distinctive interactions** - Hover states should feel unique, not generic

## Success Criteria

1. **100% retro UI component usage** where applicable
2. **Zero AI slop patterns** remaining
3. **Enhanced visual hierarchy** and typography
4. **Consistent brutalist aesthetic** throughout
5. **Improved user experience** with better interactions
6. **Production-ready code** with proper TypeScript types

## Technical Notes

- Maintain all existing functionality while enhancing visuals
- Preserve responsive design patterns
- Keep performance in mind with animations
- Ensure accessibility standards are met
- Use proper TypeScript types for all retro UI components

## Reference

- Retro UI components located at: `@/components/retroui/`
- Current implementation: `app/portfolio/classic/page.tsx`
- Design inspiration: Brutalist architecture, retro computing, industrial design

---
name: smarter-ai-editorial-ui
description: Refine Smarter AI as a premium mobile-first knowledge journal; check actual rendered views and protect discovery, reading, and saved-history behavior.
---
# Editorial design standard

This original project-specific synthesis draws on Impeccable (art direction, critique and polish), Anthropic Frontend Design (purposeful visual identity), Ibelick UI Skills (taste and documented systems), and Vercel Web Design Guidelines (interaction and accessibility review). Read the linked original repositories for additional guidance; do not run third-party installers or unreviewed scripts automatically.

- Treat the feed as a publication for curious, busy people, not a marketing landing page or SaaS dashboard. The first useful idea should be visible in the initial phone viewport.
- Build a clear visual hierarchy: the headline carries the most weight, source/type metadata are quieter, the takeaway is readable and the related/save/known actions are accessible without four competing primary buttons.
- Preserve the exact supplied navy-and-turquoise logo. Newsreader (OFL) gives headlines an editorial rhythm; Source Sans 3 (OFL) is the primary interface/reading sans. Use ink navy, luminous paper white, deep cyan accent (bright on dark background), and limited topic accents. No arbitrary decorative gradients, generic alphabet tiles, or ornamental visuals that push content down.
- Keep mobile navigation within thumb reach; maintain safe area, 44px target aspiration, persistent visible focus indicators and no horizontal page overflow. Keep the knowledge tree separate from Discovery, and preserve related ideas one tap away.
- Actual publisher imagery and meaningful original concept diagrams only. Reserve image space and provide a graceful image-failure state. Never invent charts, quotations, claims or book provenance.
- Use natural text wrapping, meaningful contrast, a consistent type scale and a clear reading width. Avoid redundant labels, repetitive card boxes, excessive rounded tiles and long intro text. Prefer fine dividers and spacing to visible outlines everywhere.
- Treat light and dark themes as intentional designs, not invert filters. Make motion brief and explanatory; honor reduced-motion preferences.
- Check at 360x800, 390x844, 768 and 1365+ widths, and at increased font sizes. Test title navigation, source link, related items, save, known, unseen skip, type filter, theme, tree and keyboard focus. Review loaded, empty, offline and image-failure states. Never call a visual redesign complete from source code only.

## References
- https://github.com/pbakaus/impeccable
- https://github.com/anthropics/skills/tree/main/skills/frontend-design
- https://github.com/ibelick/skills
- https://github.com/vercel-labs/agent-skills/tree/main/skills/web-design-guidelines

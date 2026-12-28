[![Sunlight passes through a glass prism on an open book beside a branching idea diagram. Original editorial cover.](docs/project-house-research-hero.webp)](https://smarter-ai.benclawbot.chatgpt.site/)

# Smarter AI

**Think sharper. Stay curious.** A mobile-friendly, endlessly replenished discovery feed for learning, judgment and adapting to an AI-shaped world.

[Open Smarter AI](https://smarter-ai.benclawbot.chatgpt.site)

## Discovery Atlas × Collector edition

The approved photographic editorial stream offers a compact contour-map masthead, an unseen lead story, two inline related-reading choices, mobile search and topic controls, and original labeled editorial illustrations alongside source-provided graphics. [Design and QA](docs/DISCOVERY-ATLAS.md).

## Knowledge Journal foundation

A premium editorial design, with Paper as the default for new readers and an optional Night edition. The supplied logo and existing preferences are preserved. Headline and interface typefaces are self-hosted SIL Open Font License assets. See [design direction](docs/DESIGN.md) and [editorial design skill](skills/editorial-ui/SKILL.md).

## What's included

- Original editorial notes from 74 classic and modern concepts: business, human relationships, organizational design, first principles, science, philosophy, world knowledge and AI adaptation. Each includes a source, a practical application, and a limitation.
- 19 hand-selected live RSS/Atom feeds, including nonfiction book summaries, science, decision-making, leadership, economics, and long-form essays.
- A continuously refreshed new-and-timeless feed. Read cards are tracked locally after a visible dwell or explicit opening; already-known items are suppressed. Exact item, canonical URL, concept and close-title matching reduce duplicates. Semantic matching is heuristic, not proof of conceptual uniqueness.
- Knowledge tree, thinker index, related ideas, saved library, history, query and topic filtering, responsive magazine/compact layouts and light/dark theme.
- Source-supplied imagery when available (optional; loaded from publishers), and original concept maps on selected ideas. No invented quantitative figures.

The discovery feed doesn't automatically recycle previously seen records. When the current corpus is exhausted the app refreshes the sources or shows a caught-up state. Seen and saved state stays in the current browser; use export/import to move it across devices. No paid model API, account requirement or third-party analytics. This is an editorial/heuristic first release, not an automated fact-checking system. Live cards display brief publisher excerpts and link to originals; the authored ideas are original paraphrases, not whole-book replacements. Original sources are linked, sometimes with publication access restrictions.

## Source map

- Project Gutenberg, Nobel Prize lectures, publisher records and original papers, university archives and the Stanford Encyclopedia of Philosophy.
- Current feeds: Quanta, MIT Sloan Management Review, Behavioral Scientist, Farnam Street, EconoFact, Bank Underground, Our World in Data, Aeon, Noema, MIT Technology Review, The Conversation, Smithsonian, Ideas for Leaders, Four Minute Books, The Marginalian, ReadinGraphics, Public Books, Works in Progress and Edge.
- All 19 live feeds were available in the initial preview; this can change. HTTP errors and empty results are handled without inventing stories.

## Develop

Dependency-free Worker ESM, using actual server-side RSS retrieval and a bounded public feed cache. Node 22+ recommended.

```sh
npm run build
npm test
npm run validate
npm run dev
```

The original notes live in `src/ideas.tsv`, feed parser/novelty and ranking in `src/core.mjs`, responsive UI in `src/app.mjs` and `src/styles.css`, and server routes in `src/worker.mjs`. Compile builds the self-contained Worker entry and deployable artifact. The public hosting manifest is portable. To publish a separate Site, bind the checkout to your own Site project; running locally needs no API keys. Publisher images and text belong to their respective owners; the included illustrations are original. The exact navy-and-turquoise book logo is owner-supplied.

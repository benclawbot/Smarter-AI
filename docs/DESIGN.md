# Smarter AI: The Knowledge Journal

A mobile-first editorial direction, where ideas are the interface. Original blue/teal brand mark; dark ink or bright paper reading surfaces; Newsreader and Source Sans 3 (SIL Open Font License; license files in src/fonts). The application is an artifact of a reading journey, not a dashboard or marketing site.

## Design decisions
- Small masthead, immediate content, bottom navigation on phones.
- Text-first article hierarchy with restrained dividers. Publisher-provided photos/diagrams stay available when relevant, while articles without images use typography rather than placeholder art.
- Reading view fills small screens. The source action and related threads are easy to reach.
- Knowledge tree has eight subject branches with unread counts, plus thinker index.
- Search and format control include book summaries as a first-class format.
- User preferences, seen matching, saved library, sources, original articles, and user-supplied logo are preserved.

## Source inspiration
Impeccable, Anthropic Frontend Design, Ibelick UI Skills, and Vercel Web Design Guidelines. See the original project-specific guidance in skills/editorial-ui/SKILL.md for links and acceptance criteria. No third-party installers or scripts are embedded in the application.

## Verification
Actual Chromium app rendering at 360, 390 and 1365px viewport widths using the production Worker route and a live feed-response snapshot, with the actual publisher-provided Quanta image replayed in the test fixture. Both themes; saving and suppression of seen items passed, no JavaScript errors, no horizontal page overflow. 12 unit tests passed. This is not a physical-device accessibility certification.

# Virtual Staffing Layout 2 project context

- Second layout option for Virtual Staffing (sister site to Virtual Office Angels: generalised support
  with AI literacy). Layout 1 is `../Virtual Staffing` (dark, cinematic); this one is light and
  people-first ("the workspace"). Both are presented to Ms Anne on Friday 4 December 2026.
- Read `docs/BLUEPRINT.md` first: direction, sections, open questions.
- Work-in-progress stage (user decision, 2 December 2026): no entrance, exit or self-running
  animation; hover effects only; labels on by default; Draft badge.
- Placeholder content (3 December 2026): the text is copied from the live Virtual Office Angels
  website and the VFS/VLA November articles, in `src/content/placeholder.ts` (the same verified file
  as Layout 1). Sections with no source keep labelled placeholders (class `ph`): the day timeline,
  human + AI lanes, fit check, prices, AI page, newsletter, booking. Never invent copy, figures,
  clients or prices.
- Photos and videos are Pexels stock (user decision, 3 December 2026), not the live websites' own
  images: `public/media/`, sources in `docs/MEDIA_SOURCES.md`. Never put a stock face on a named real
  person (the leadership cards stay empty); testimonials use initials. Videos play only on hover.
- Vercel deployment files are ready (`vercel.json`, `.vercelignore`, noindex, `DEPLOY.md`). Do not
  deploy without an explicit request.
- Same stack and versions as Layout 1 and the VOA mockup (React 18.3, Vite 6, TypeScript). Not a Git
  repository; do not create one, commit or push unless asked.

## Revision of 3 December 2026

The user's review of Layout 1 (`../Virtual Staffing/docs/REVISIONS_2026-12-03.md`) was applied here
where it does not cost Layout 2 its minimalism: smaller type, a blue-cyan highlighter, no section labels
or Labels toggle, the shared logo, scroll snapping, the six generalised services with a hover clip per
bento tile, single-open FAQs, the family websites on About, the rebuilt AI & Tools page, a contact page
that opens on the form, and looping videos in the page openings. Draft copy comes from
`src/content/draft.ts` (a copy of Layout 1's; keep the two in step) and is listed in
`../Virtual Staffing/docs/DRAFT_COPY.md`.

# Virtual Staffing: Layout 2 blueprint

Started 2 December 2026. A second, different layout for Virtual Staffing, so Ms Anne can compare two
directions on Friday 4 December. Layout 1 (`../Virtual Staffing`) is dark and cinematic; Layout 2 is
light and people-first. No references were given for Layout 2: its direction comes from the research in
`docs/research/` (seven virtual-assistant, remote-staffing and AI-talent websites).

## Direction: "the workspace"

A calm, light workspace where the visitor sees their virtual staff and AI tools getting work done:
rounded app-like cards, real faces in every section, blue for the team's work, orange for actions and
the highlighter marks. Same Virtual Office Angels palette and fonts as Layout 1, opposite mood.

## Stage: work in progress

- No entrance, exit or self-running animation. Hover effects only.
- Blueprint labels on by default (header **Labels** button), dashed section outlines, and a
  "Layout 2 · Draft · work in progress" badge.
- Every visible string is a placeholder. The placeholder content from the live Virtual Office Angels
  website goes in tomorrow (3 December), with the deployment.

## Homepage

| # | Section | Pattern | From the research |
| --- | --- | --- | --- |
| H01 | Hero | Headline and a short enquiry form; video-call frame with the virtual professional, a self-view, and "done" task cards | Magic, Wing, BELAY |
| H02 | Proof bar | Figures, rating, badge places, client logos | Somewhere, Virtual Coworker |
| H03 | A day with your virtual staff | Time-stamped task cards: by your VA / drafted with AI, checked by your VA / needs you | BELAY, Wing (timeline is original) |
| H04 | Services | Bento grid; the large tile holds a hover video | Prialto, reworked |
| H05 | Talent | Portrait cards with a figure chip and skill chips; clips play on hover; role filter chips | Somewhere, Turing |
| H06 | Human + AI | Three lanes (You, Your virtual staff, AI tools) per example task | Original |
| H07 | How it works | Five numbered steps joined by a dashed line | BELAY |
| H08 | Fit check | Built for teams that… / Not a fit if… | Wing |
| H09 | Price guide | Three plans; prices empty until supplied | Virtual Coworker, Wing |
| H10 | Client stories | Video story in the player + quote cards | BELAY |
| H11 | FAQs + booking | Questions beside a booking card with a calendar | Common to the category |

## Inner pages (same six as Layout 1)

| Page | Sections |
| --- | --- |
| About | Opening with media card · story cards · leadership (talent cards) · values · FAQs + booking |
| Services | Opening with category chips · services bento · four steps · price guide · FAQs + booking |
| AI Integration | Opening with video card · human + AI lanes · tools grouped as chips · AI literacy programme (trailer + modules) · case example · FAQs + booking |
| How It Works | Opening · steps · a day with your virtual staff · onboarding checklist · support with a team-leader clip · fit check · FAQs + booking |
| Insights | Opening · featured article · filterable article grid · newsletter |
| Contact | Opening · enquiry form, booking card, office card with map |

## Photos and videos

Every place is listed in `src/content/media.ts` (photo or video, with a brief). Add `poster` (still)
and/or `src` (video) to fill one; files go in `public/media/` or `public/assets/`. Modes: `still`
(photo, or a muted loop once a video exists), `hover` (plays while its card is hovered), `player`
(opens the full video in a dialog).

## Open questions

1. Enquiry form in the hero, or just a button?
2. Show prices, "from" figures, or no pricing?
3. Can Virtual Staffing show real team portraits and clips? Layout 2 leans on faces more than Layout 1.

/* Every photo and video place in Layout 2, in one list (the same system as Layout 1). To fill a
   place: put the file in public/media/ and add `src` (video) and/or `poster` (still). Until then the
   place shows its id and brief. 3 December 2026: filled with Pexels stock media (docs/MEDIA_SOURCES.md);
   the leadership cards and the office map stay empty on purpose. */
export type MediaEntry = { label: string; kind: 'video' | 'photo'; src?: string; poster?: string };

export const media = {
  // Home
  'home.call': { kind: 'video', label: 'Hero: a virtual professional on a video call, looking at camera', src: '/media/call.mp4' },
  'home.self': { kind: 'photo', label: 'Hero: small self-view of the client', poster: '/media/self.jpg' },
  'home.bento': { kind: 'video', label: 'Services: hands-on work at a desk, short loop', src: '/media/typing.mp4' },
  'home.talent-1': { kind: 'video', label: 'Talent card 1: portrait loop', poster: '/media/talent-1.jpg' },
  'home.talent-2': { kind: 'video', label: 'Talent card 2: portrait loop', poster: '/media/talent-2.jpg' },
  'home.talent-3': { kind: 'video', label: 'Talent card 3: portrait loop', poster: '/media/talent-3.jpg' },
  'home.talent-4': { kind: 'video', label: 'Talent card 4: portrait loop', poster: '/media/talent-4.jpg' },
  'home.story': { kind: 'video', label: 'Client story film, with sound', poster: '/media/story-film.jpg' },

  // About
  'about.hero': { kind: 'video', label: 'About: the team together', poster: '/media/about-hero.jpg' },
  'about.story-1': { kind: 'photo', label: 'Story card 1', poster: '/media/about-story-1.jpg' },
  'about.story-2': { kind: 'photo', label: 'Story card 2', poster: '/media/about-story-2.jpg' },
  'about.story-3': { kind: 'photo', label: 'Story card 3', poster: '/media/about-story-3.jpg' },
  'about.story-4': { kind: 'photo', label: 'Story card 4', poster: '/media/about-story-4.jpg' },
  'about.leader-1': { kind: 'video', label: 'Leader 1 portrait loop' },
  'about.leader-2': { kind: 'video', label: 'Leader 2 portrait loop' },
  'about.leader-3': { kind: 'video', label: 'Leader 3 portrait loop' },

  // Services (3 December 2026: a clip per service tile, shared with Layout 1; the page opening loops a video)
  'svc.admin': { kind: 'video', label: 'Admin & Inbox Management', src: '/media/svc-admin.mp4' },
  'svc.support': { kind: 'video', label: 'Customer Support', src: '/media/svc-support.mp4' },
  'svc.research': { kind: 'video', label: 'Research & Data', src: '/media/svc-research.mp4' },
  'svc.content': { kind: 'video', label: 'Content & Social Media', src: '/media/svc-content.mp4' },
  'svc.books': { kind: 'video', label: 'Bookkeeping & Finance Admin', src: '/media/svc-books.mp4' },
  'svc.automation': { kind: 'video', label: 'AI & Workflow Automation', src: '/media/svc-automation.mp4' },
  'services.hero': { kind: 'video', label: 'Services: virtual professionals at work', src: '/media/services-hero.mp4', poster: '/media/services-hero.jpg' },

  // AI Integration
  'ai.hero': { kind: 'video', label: 'AI Integration: screen of an AI tool in use', src: '/media/ai-desk.mp4' },
  'ai.trailer': { kind: 'photo', label: 'How we use AI: a person checking the work', poster: '/media/ai-trailer.jpg' },
  'ai.case': { kind: 'video', label: 'Case example film, with sound', poster: '/media/ai-case.jpg' },

  // How It Works
  'how.hero': { kind: 'video', label: 'How It Works: a team at work', src: '/media/how-hero.mp4', poster: '/media/how-hero.jpg' },
  'how.support': { kind: 'video', label: 'Team leader check-in, short loop', src: '/media/checkin.mp4' },

  // Insights
  'insights.hero': { kind: 'video', label: 'Insights: hands at work', src: '/media/insights-hero.mp4' },
  'insights.featured': { kind: 'photo', label: 'Featured article image', poster: '/media/featured.jpg' },

  // Contact
  'contact.map': { kind: 'photo', label: 'Office map' },
} satisfies Record<string, MediaEntry>;

export type MediaId = keyof typeof media;

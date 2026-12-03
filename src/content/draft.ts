import type { MediaId } from './media';

/* DRAFT COPY for Virtual Staffing (3 December 2026). Written by Claude at the user's request:
   generalised and AI-leaning, so the mockup stops reading like the Virtual Office Angels website.
   None of it is approved; every line is listed in docs/DRAFT_COPY.md for review. Facts that come from
   the live website (testimonials, FAQs, contact details) stay in placeholder.ts. */

export const heroDraft = {
  eyebrow: 'Generalised virtual staff · AI-ready',
  lead: 'Skilled virtual assistants who take on the admin, support and busywork of your business, and use modern AI tools to get it done faster.',
  prompt: 'Describe the work you want off your plate…',
  button: 'Match me',
};

export type Service = {
  id: string;
  title: string;
  text: string;
  tasks: string[];
  tools: string[];
  media: MediaId;
};

export const servicesDraft: Service[] = [
  {
    id: 'admin',
    title: 'Admin & Inbox Management',
    text: 'Email, calendar, documents and the daily admin that fills your week.',
    tasks: ['Inbox triage and replies', 'Calendar and meeting scheduling', 'Document formatting and filing', 'Travel and booking admin'],
    tools: ['Microsoft 365', 'Google Workspace', 'Calendly'],
    media: 'svc.admin',
  },
  {
    id: 'support',
    title: 'Customer Support',
    text: 'Fast, friendly replies across email, chat and phone.',
    tasks: ['Email and live-chat support', 'Order and booking queries', 'Help-desk ticket updates', 'FAQ and reply-template upkeep'],
    tools: ['Zendesk', 'Freshdesk', 'Intercom'],
    media: 'svc.support',
  },
  {
    id: 'research',
    title: 'Research & Data',
    text: 'Clean data and clear answers, ready when you need them.',
    tasks: ['Market and competitor research', 'Data entry and clean-up', 'Spreadsheet reports and dashboards', 'Lead lists and CRM updates'],
    tools: ['Excel', 'Google Sheets', 'HubSpot'],
    media: 'svc.research',
  },
  {
    id: 'content',
    title: 'Content & Social Media',
    text: 'Posts, newsletters and content, kept on schedule.',
    tasks: ['Social post scheduling', 'Newsletter drafts', 'Simple graphics and resizing', 'Blog formatting and uploads'],
    tools: ['Canva', 'Meta Business Suite', 'Mailchimp'],
    media: 'svc.content',
  },
  {
    id: 'books',
    title: 'Bookkeeping & Finance Admin',
    text: 'Day-to-day finance admin, kept accurate and up to date.',
    tasks: ['Invoice entry and matching', 'Receipts and expense tracking', 'Payables and receivables follow-ups', 'Monthly report preparation'],
    tools: ['Xero', 'MYOB', 'QuickBooks'],
    media: 'svc.books',
  },
  {
    id: 'automation',
    title: 'AI & Workflow Automation',
    text: 'Repetitive steps turned into simple, reliable workflows.',
    tasks: ['Prompt templates for daily tasks', 'Automations between your apps', 'AI-assisted drafts and summaries', 'Process documentation'],
    tools: ['ChatGPT', 'Microsoft Copilot', 'Zapier'],
    media: 'svc.automation',
  },
];

export const servicesHead = {
  eyebrow: 'Services',
  intro: 'Six areas of everyday work, each handled by virtual staff who know the tools and use AI where it helps.',
};

/* "A day with your virtual staff" (from Layout 2). who: va = done by your VA, ai = drafted with AI and
   checked by your VA, you = needs you. */
export const dayDraft = {
  eyebrow: 'A day with your virtual staff',
  intro: 'What a working day can look like once the routine work moves to your virtual staff.',
  items: [
    { time: '08:30', who: 'va', task: 'Inbox sorted, urgent emails flagged' },
    { time: '09:15', who: 'ai', task: 'Meeting notes drafted with AI, checked by your VA' },
    { time: '11:00', who: 'va', task: 'Customer enquiries answered' },
    { time: '13:30', who: 'you', task: 'Approve this week’s social posts' },
    { time: '15:00', who: 'va', task: 'Invoices entered and matched' },
    { time: '17:00', who: 'va', task: 'End-of-day report sent' },
  ] as const,
  legend: { va: 'Your VA', ai: 'Drafted with AI', you: 'Needs you' },
};

/* "People first, AI built in": the pinned stages on the homepage. */
export const layersDraft = {
  eyebrow: 'How the work gets done',
  stages: [
    { name: 'You', hint: 'Set the priorities', desc: 'You decide what matters, approve key work and stay in control.' },
    { name: 'Your VA', hint: 'Does the work', desc: 'Your virtual assistant handles the tasks, follows your processes and keeps you updated.' },
    { name: 'AI tools', hint: 'Speed up the routine', desc: 'AI drafts, summarises and sorts, so routine work moves faster.' },
    { name: 'Team leader', hint: 'Keeps it on track', desc: 'A team leader checks in, reviews quality and steps in when something changes.' },
  ],
};

/* Example profiles. Stock portraits, so no names: roles and skills only. */
export const talentDraft = {
  eyebrow: 'Talent',
  note: 'Example profiles. Your shortlist is matched to your role.',
  profiles: [
    { role: 'Executive & Admin VA', skills: ['Inbox and calendar', 'Travel and events', 'Document control'], tools: ['Microsoft 365', 'Notion', 'ChatGPT'], media: 'home.talent-1' as MediaId },
    { role: 'Customer Support VA', skills: ['Email and chat support', 'Ticket handling', 'Customer follow-ups'], tools: ['Zendesk', 'Intercom', 'Microsoft Copilot'], media: 'home.talent-2' as MediaId },
    { role: 'Marketing & Content VA', skills: ['Social scheduling', 'Newsletters', 'Basic design'], tools: ['Canva', 'Mailchimp', 'ChatGPT'], media: 'home.talent-3' as MediaId },
    { role: 'Data & Finance VA', skills: ['Bookkeeping entry', 'Reports', 'Data clean-up'], tools: ['Xero', 'Excel', 'Zapier'], media: 'home.talent-4' as MediaId },
  ],
};

export const stepsDraft = {
  eyebrow: 'How it works',
  steps: [
    { title: 'Tell us the work', text: 'Share the tasks, tools and hours you need covered.' },
    { title: 'Meet your shortlist', text: 'Interview candidates matched to your role and systems.' },
    { title: 'Set up and start', text: 'We help set up access, tools and ways of working.' },
    { title: 'Grow with support', text: 'A team leader checks in as your needs change.' },
  ],
};

export const closingDraft = {
  eyebrow: 'Get started',
  line: 'Ready to hand off the busywork?',
};

/* Pages */
export const servicesPageDraft = {
  intro: 'Six service areas, one team. Choose one role or combine tasks across areas.',
};

export const howPageDraft = {
  intro: 'A short path from your first call to a virtual assistant who is set up, supported and working.',
};

export const aiPageDraft = {
  intro: 'Our virtual assistants work with today’s business software and AI tools, and we keep building those skills as the tools change.',
  skillsIntro: 'What sets a modern virtual assistant apart is how they work, not only what they do.',
  skills: [
    { title: 'AI literacy', text: 'Knows when AI helps, when it does not, and how to check what it produces.' },
    { title: 'Prompt writing', text: 'Writes clear instructions that return useful drafts, summaries and answers.' },
    { title: 'Automation', text: 'Connects your apps so routine steps run without manual copying.' },
    { title: 'Data care', text: 'Keeps records clean and handles your information with care.' },
    { title: 'Cloud tools', text: 'Comfortable across Microsoft 365, Google Workspace and team chat.' },
    { title: 'Clear reporting', text: 'Shares progress in start-of-day and end-of-day reports.' },
  ],
  toolsIntro: 'Your VA works inside your systems. These are the tools our team uses most.',
  tools: [
    { title: 'ChatGPT', text: 'AI assistant' },
    { title: 'Claude', text: 'AI assistant' },
    { title: 'Microsoft Copilot', text: 'AI assistant' },
    { title: 'Google Gemini', text: 'AI assistant' },
    { title: 'Zapier', text: 'Automation' },
    { title: 'Make', text: 'Automation' },
    { title: 'Microsoft Teams', text: 'Communication' },
    { title: 'Slack', text: 'Communication' },
    { title: 'Notion', text: 'Workspace' },
    { title: 'Canva', text: 'Design' },
    { title: 'Xero', text: 'Finance' },
    { title: 'HubSpot', text: 'CRM' },
  ],
  principlesIntro: 'AI makes the work faster. People stay responsible for it.',
  principles: [
    'A person reviews every AI-assisted result before it reaches you',
    'No confidential information goes into public AI tools without your approval',
    'AI tools are used in your work only with your agreement',
    'You know which tasks use AI and how',
  ],
  roadmap: [
    { title: 'Now', text: 'AI literacy for every VA: practical training on AI tools as part of onboarding.' },
    { title: 'Next', text: 'A shared library of proven prompts and workflows for common tasks.' },
    { title: 'Later', text: 'AI-assisted reporting: clearer progress updates with less manual effort.' },
  ],
};

/* The Virtual Office Angels family. Names, addresses and descriptions are from VOA Layout 1
   (src/content/siteContent.ts, condensed from each site's own description). */
export const familySites = [
  {
    name: 'Virtual Office Angels',
    url: 'https://virtualofficeangels.com.au/',
    domain: 'virtualofficeangels.com.au',
    logo: '/assets/brands/voa.png',
    description: 'HR-managed specialised virtual support for Australian businesses.',
  },
  {
    name: 'Virtual Financial Support',
    url: 'https://virtualfinancialsupport.com.au/',
    domain: 'virtualfinancialsupport.com.au',
    logo: '/assets/brands/virtual-financial-support.png',
    description: 'Specialised recruitment of virtual online support for financial planners, mortgage and insurance brokers, accountants and bookkeepers.',
  },
  {
    name: 'Virtual Loans Assistant',
    url: 'https://virtualloansassistant.com.au/',
    domain: 'virtualloansassistant.com.au',
    logo: '/assets/brands/virtual-loans-assistant.png',
    description: 'Online loans processing services through a team of professional, highly skilled and well-trained virtual assistants.',
  },
];

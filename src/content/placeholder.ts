/* PLACEHOLDER CONTENT (2 December 2026). Virtual Staffing has no content of its own yet, so its pages
   carry real copy from the live Virtual Office Angels website (taken from the approved VOA project,
   ../VOA Layout 1/src/content and its pages) and the November 2026 articles of VOA, Virtual Financial
   Support and Virtual Loans Assistant. Everything here is copied, not written; it is replaced when
   Virtual Staffing's own copy arrives. Where the VOA website has nothing equivalent (AI stages on the
   AI page, AI literacy modules, prices, case results, newsletter), the pages keep their labelled
   placeholders instead. In Layout 2 the images are Pexels stock (public/media/, docs/MEDIA_SOURCES.md), not the live
   websites' own images (user decision, 3 December 2026). */

const P = '/media';

export const hero = {
  eyebrow: 'Australian-managed specialist support',
  description:
    'Virtual Office Angels provides highly skilled virtual assistants for Australian businesses, matched to your industry, systems, and workflows. We manage recruitment, onboarding, HR, payroll, and day-to-day remote team support, so you can focus on acquiring more clients, profit, and growth.',
  primary: 'Find the Right Fit',
  secondary: 'Explore services',
};

export const figures = [
  ['15+ years', 'of helping Australian businesses'],
  ['Top 5%', 'hiring selection and requirements'],
  ['12 months', 'No-questions replacement guarantee'],
  ['100% managed', 'HR, payroll, and ongoing team support'],
] as const;

export const clientLogos = [
  { name: 'Rezi Finance' },
  { name: 'ACF Group' },
  { name: 'Cactus Skin Care' },
  { name: 'CrossRoads' },
  { name: 'First Class Accounts' },
  { name: 'GetIt Installed' },
  { name: 'Jennings Mortgages' },
  { name: 'MyBookkeeper' },
  { name: 'OctopusBot' },
  { name: 'SAI Real Estate' },
];

/* "Stays with you" / "Managed for you" from the VOA managed virtual support page. */
export const ownership = {
  intro: 'Your business directs the day-to-day work. Virtual Office Angels manages employment and provides ongoing support around the virtual assistant.',
  sides: [
    { label: 'Stays with you', heading: 'Your business manages', summary: 'The priorities, instructions, and decisions specific to your organisation.' },
    { label: 'Managed for you', heading: 'Virtual Office Angels manages', summary: 'The employment and support responsibilities surrounding the role.' },
  ],
};

/* "More than recruitment", VOA homepage. */
export const moreThanRecruitment = {
  intro: 'At Virtual Office Angels, you receive more than a candidate list. Our team helps define the role, assesses the match, and supports the working relationship after placement.',
  stages: [
    { name: 'Consulting & Role Planning', heading: 'Clarify the role before recruitment starts.', text: 'We review the work that needs attention, the systems involved and the experience required.' },
    { name: 'Sourcing & Candidate Matching', heading: 'Assess capability, experience and working fit.', text: 'We screen candidates against the practical demands of your role, then present a focused shortlist for your review.' },
    { name: 'Onboarding & Integration', heading: 'Prepare the new hire and the working conditions.', text: 'We help establish expectations, reporting lines and the initial working rhythm while your business provides its role-specific processes and approvals.' },
    { name: 'Ongoing Delivery & Support', heading: 'Keep performance and communication on track.', text: 'A dedicated support structure helps address feedback, availability, and performance matters throughout the engagement.' },
  ],
};

/* The six homepage service cards, with the systems each lists. */
export const services = [
  { title: 'Mortgage & Loans', text: 'Loan-processing and broker administration support.', systems: ['Mercury Nexus', 'Salestrekker', 'AFG FLEX', 'Infynity'] },
  { title: 'Financial Planning', text: 'Application, document, and client administration.', systems: ['Xplan', 'AdviserLogic', 'Midwinter', 'Worksorted'] },
  { title: 'Accounting & Bookkeeping', text: 'Reliable recurring finance and bookkeeping assistance.', systems: ['Xero', 'MYOB', 'QuickBooks', 'SAP'] },
  { title: 'Real Estate', text: 'CRM, documentation, scheduling, and back-office support.', systems: ['your property CRM', 'email and administration platforms'] },
  { title: 'Executive & Administrative', text: 'Everyday operational support that protects your focus.', systems: ['Your CRM', 'Microsoft 365 or Google Workspace', 'Task-management tools'] },
  { title: 'Digital Marketing', text: 'Campaign, publishing, reporting, and content coordination.', systems: ['Google Analytics', 'Facebook and Instagram', 'Your CMS'] },
];

export const servicesPage = {
  eyebrow: 'Specialised virtual assistant services',
  heading: 'Virtual support tailored around your industry, systems and standards.',
  summary: 'Virtual Office Angels provides experienced virtual assistants for Australian businesses across finance, property, administration, marketing, technology and content.',
  title: 'Specialised Virtual Assistant Services for Australian Businesses',
};

/* The systems named on the first three service cards: twelve tools, with the service as category. */
export const tools = services.slice(0, 3).flatMap((service) => service.systems.map((name) => ({ name, category: service.title })));

export const testimonials = [
  { name: 'Kathryn', role: 'Industrias Service Group', quote: 'An outstanding addition to our team! Their thoroughness and keen attention to detail have streamlined our day-to-day operation. Overall, their specialised virtual support has brought tremendous value to our business. Their flexibility, punctuality, and sound judgment give us complete confidence in the support we receive every day.' },
  { name: 'Rocky', role: 'Velar Finance', quote: 'The virtual support services we’ve received have been incredibly valuable to our business. From managing day-to-day administrative tasks to reducing our workload, their assistance has allowed us to save valuable time and focus more on client relationships and business development.' },
  { name: 'Greg', role: 'Sureserve Financial Services', quote: 'For eight years, the consistent and reliable virtual financial support we’ve received has been invaluable in helping us scale our business. Having that level of stability has allowed our local team to continue growing, making our virtual assistant a truly valuable member of our team.' },
  { name: 'Steven', role: 'RessFin Total Lending Solutions', quote: 'We’ve been with Virtual Office Angels for 10 years, and the quality of their remote support for mortgage and loans processing has been excellent. Our long-standing relationship reflects the value of the services they provide.' },
  { name: 'Paul Godden', role: 'Managing Director, Vision Quest Video Productions', quote: 'With Anne’s expertise in HR Management, the process of hiring through Virtual Office Angels was both easy and efficient. My Virtual Assistant is outstanding! She saves me time, does a fantastic job and is proving invaluable to my business.' },
];

export const founder = {
  eyebrow: 'Australian-led, people-first outsourcing company',
  heading: 'Built on HR expertise and first-hand market experience.',
  text: 'Virtual Office Angels was established by Anne Villavieja, whose two decades of HR experience with Australian companies shape our practical approach to recruitment and long-term virtual support.',
  link: 'Learn more about us',
};

export const about = {
  title: 'About Virtual Office Angels',
  summary: 'We work with Australian businesses that need capable, experienced virtual assistants who can contribute from day one. Whether the role is specialised or operational, we focus on finding support that fits the work and how your business runs.',
  story: [
    { meta: 'Founded in 2010', title: 'Built on HR expertise.', text: 'Anne Villavieja founded Virtual Office Angels in 2010. As an HR professional with over 35 years of experience in the Australian and Western markets, she saw an opportunity to build a company focused solely on recruiting and supporting professional virtual assistants for small and medium businesses.' },
    { meta: 'Australian-led and managed', title: 'Our story', text: 'Anne understands both the local talent market and Australian business expectations. Her knowledge of Philippine workplaces, education, and culture, combined with her HR experience, continues to shape how our team recruits and supports virtual assistants today.' },
    { meta: 'Who we support', title: 'Different businesses need different expertise.', text: 'Some roles need strong administration skills. Others require someone who already understands an industry’s terminology, systems, and day-to-day processes.' },
    { meta: 'The way we work', title: 'The standards behind our support.', text: 'We listen before we recruit, look beyond CVs, and stay involved after the virtual assistant begins. The aim is straightforward: a strong match, clear expectations, and a working relationship that delivers long-term value for everyone involved.' },
  ],
  values: [
    { title: 'Clarity', text: 'Good work depends on clear expectations. We define responsibilities, communication channels, approval points, and measures of success so everyone understands how the role should work.' },
    { title: 'Accountability', text: 'We take ownership of the support we provide. When an issue arises, we address it directly, agree on the next steps, and follow through on what was discussed.' },
    { title: 'Consistency', text: 'Reliable support requires steady communication and dependable processes. We keep recruitment, onboarding, HR, and client care organised throughout the working relationship.' },
    { title: 'Client Care', text: 'Our involvement continues after recruitment. We check in, listen to feedback, and support adjustments when responsibilities, systems, or business priorities change.' },
  ],
  valuesIntro: 'These values shape how we recruit, communicate, and support our clients.',
  closing: 'Looking for the right virtual support?',
};

/* How It Works: the four stages from HR-Managed Virtual Support.pdf, as on the VOA website. */
export const process = {
  eyebrow: 'End-to-end support',
  heading: 'From role planning to ongoing support.',
  pageTitle: 'A clear path from role brief to managed support.',
  pageSummary: 'Virtual Office Angels handles recruitment and matching, then stays involved through onboarding and the ongoing working relationship.',
  stages: [
    { title: 'Consulting & Role Planning', summary: 'Talk to our team and define what the role needs to achieve before candidate matching begins.', checkpoints: ['Role scope and task priorities', 'Working hours and reporting lines', 'Industry and system requirements'] },
    { title: 'Sourcing & Candidate Matching', summary: 'We assess candidates against the experience and working requirements of the virtual assistant role.', checkpoints: ['Focused candidate sourcing', 'Interviews and experience checks', 'Relevant shortlist for your review'] },
    { title: 'Onboarding & Integration', summary: 'After hiring, we prepare your virtual assistant to work within your business structure and established procedures.', checkpoints: ['Role and business orientation', 'Systems and access checklist', 'Communication and reporting'] },
    { title: 'Ongoing Delivery & Support', summary: 'Maintain the employment and support structure around your virtual assistant after they start.', checkpoints: ['HR and payroll administration', 'Day-to-day performance support', 'Team Leader and Client Care support'] },
  ],
};

/* "What VOA manages", from the managed virtual support page. */
export const manages = [
  'Role scope and candidate requirements',
  'Recruitment and experience assessment',
  'Employment administration and payroll',
  'Onboarding and role integration',
  'HR and leave administration',
  'Client care and performance support',
];

export const managedDefinition =
  'HR-managed virtual support combines a dedicated virtual assistant with ongoing employment and people support from Virtual Office Angels. Your business directs the work, while our team manages recruitment, onboarding, payroll, HR administration, and ongoing client care.';

/* VOA FAQs page, verbatim. */
export const faqs = {
  service: [
    ['What is a Virtual Assistant?', 'A Virtual Assistant, remote worker, or virtual personal assistant is an independent professional providing administrative, website, social media, real estate, marketing, and/or technical services.'],
    ['What type of tasks can be executed by a Virtual Office Angels virtual assistant?', 'Our virtual assistants are computer savvy and can perform tasks that require no physical presence. A detailed list can be found on the Services page. If you need a specialised virtual assistant, get in touch so we can discuss options that may assist you.'],
    ['What are the basic components covered by my investment?', 'Labour costs cover the time and services rendered by your virtual assistant, with costs varying according to skills and experience. Team Leaders manage groups of virtual assistants and communicate with clients. Management provides consultancy and guidance. Finance handles payroll and provides one bill and a monthly timesheet. Human Resources and Recruitment sources, screens, appoints, inducts, and manages your virtual worker.'],
    ['What are your business operating hours?', 'We follow Australian business hours from 9am–6pm AEST, Monday to Friday. Extra hours may be requested outside normal business hours or on weekends, subject to additional hourly fees.'],
    ['What is your satisfaction guarantee?', 'Assigned virtual assistants are managed by Team Leaders who monitor the tasks provided. Regular communication between Team Leaders, clients, and virtual assistants helps ensure tasks are completed according to each client’s specifications.'],
  ],
  working: [
    ['How would you know if your virtual assistant is working or not?', 'All our virtual assistants are required to be online through Microsoft Teams during their shifts and are monitored by their Team Leaders. A start-of-day report is sent once they log in, an end-of-day report is sent at the end of every shift, and updates are also sent every two hours during work shifts.'],
    ['How are accomplished tasks delivered?', 'A summary of completed tasks is sent by email, with attachments where applicable, at the end of every shift. Clients are also updated through Microsoft Teams as tasks are completed.'],
    ['How are the communication skills of your staff?', 'All virtual assistants assigned to clients, including their Team Leaders, are highly proficient in English.'],
    ['How can we get in touch with our virtual assistant?', 'Clients may communicate with their assigned virtual assistants through Microsoft Teams or email.'],
    ['How do you protect client privacy?', 'Virtual Office Angels values the confidentiality and privacy of every client. All virtual assistants assigned to clients sign a strict non-disclosure agreement. As part of the stated protocol, hard drives are inspected before onboarding and after a replacement, where necessary.'],
  ],
} as const;

export type Article = { title: string; date: string; category: string; excerpt: string; image: string };

/* The three November 2026 articles (VOA, Virtual Financial Support, Virtual Loans Assistant), with
   their SEO meta descriptions as excerpts, then the latest VOA website articles. */
export const novemberArticles: Article[] = [
  { title: 'How to Hire Specialised Virtual Support Without an Internal HR Team?', date: '29.11.26', category: 'Hiring a Virtual Assistant', excerpt: 'See how to hire a specialised virtual assistant without an HR team. Explore managed support for Australian mortgage brokers, financial advisers, and more.', image: `${P}/featured.jpg` },
  { title: 'The Future of Specialised Virtual Financial Support in Australia', date: '29.11.26', category: 'Financial Planning', excerpt: 'Learn what to look for in a financial planning virtual assistant and how a specialised recruitment can match you with someone who has relevant experience.', image: `${P}/post-1.jpg` },
  { title: 'How Specialised Virtual Loan Support Keeps Growing Businesses On Track', date: '29.11.26', category: 'Mortgage & Loans', excerpt: 'See how specialised virtual loan support can help your brokerage turn more enquiries into settled loans. Get in touch with our team today!', image: `${P}/post-2.jpg` },
];

export const recentArticles: Article[] = [
  { title: 'Why Niche Roles Are Moving Into the Virtual Recruitment Market', date: '26.10.26', category: 'Specialised Virtual Assistants', excerpt: 'Your next hire needs to make a difference to the business.', image: `${P}/post-3.jpg` },
  { title: 'When Does a Remote Support Role Require Industry Experience?', date: '15.10.26', category: 'Specialised Virtual Assistants', excerpt: 'A remote support role requires industry experience when the work depends on sector knowledge, carries compliance or financial risk, or affects a client outcome.', image: `${P}/post-4.jpg` },
  { title: 'How Can a Virtual Assistant Help Small Businesses Compete with their Larger Companies and with Bigger Brands?', date: '02.09.26', category: 'Business Growth', excerpt: 'Small businesses can compete with larger companies with bigger brands by directing limited resources towards work that improves revenue, customer retention, and profit.', image: `${P}/post-5.jpg` },
  { title: 'Virtual Assistants in the Era of Automation: Do You Need Specialised Remote Support?', date: '21.08.26', category: 'Specialised Virtual Assistants', excerpt: 'Automation can process information quickly, but it cannot independently understand every commercial priority, client expectation, or operational risk.', image: `${P}/post-6.jpg` },
  { title: 'Why Virtual Staffing Brings Consistency to Fast-Changing Business Priorities', date: '03.08.26', category: 'Business Growth', excerpt: 'Business priorities rarely stay fixed for long.', image: `${P}/post-1.jpg` },
  { title: 'Why Outsourcing Only Highly Skilled Virtual Assistants Works Best as a Long-Term Partnership', date: '16.07.26', category: 'Specialised Virtual Assistants', excerpt: 'Hiring a virtual assistant should never be treated as a quick fix for a busy week.', image: `${P}/post-2.jpg` },
];

export const latestArticles = [...novemberArticles, ...recentArticles];

export const insightsPage = {
  eyebrow: 'Insights and resources',
  heading: 'Learn more about delegation and virtual staffing.',
  lead: 'Explore current guidance on building capacity, choosing the right virtual assistant, and getting more value from a remote team.',
  title: 'Explore better ways to delegate and work with virtual assistants.',
};

export const contact = {
  eyebrow: 'Let’s talk',
  heading: 'Tell us where your business needs virtual support.',
  lead: 'Share the work that is taking time away from clients, revenue or delivery. We’ll help clarify the remote role and the experience it needs.',
  pageTitle: 'Tell us what the right support would change for your business.',
  pageSummary: 'Share the role, responsibilities, systems, and working hours you have in mind. The Virtual Office Angels team can then discuss the next step.',
  phone: '1 300 737 883',
  email: 'clientcare@virtualofficeangels.com.au',
  address: ['Ground Floor, 465 Victoria Avenue', 'Chatswood NSW 2067, Australia'],
};


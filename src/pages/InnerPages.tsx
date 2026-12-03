import { Link } from 'react-router-dom';
import { DayTimeline, FaqBooking, FitCheck, HumanAi, ServicesBento, Steps, Talent } from '../sections/Home';
import { about, faqs, insightsPage } from '../content/placeholder';
import { aiPageDraft, howPageDraft, servicesDraft, servicesPageDraft } from '../content/draft';
import { Checklist, ContactPanel, FamilySites, FeaturedPost, Newsletter, PageHead, PostGrid, Principles, Roadmap, Skills, StoryCards, Support, ToolsCloud, Values } from '../sections/Inner';

/* Layout 2 inner pages: the same six pages as Layout 1, built from Layout 2's own sections. Section
   tags P01, P02… per page. Placeholder content from the live Virtual Office Angels website where it
   has an equivalent (3 December 2026); the AI page and a few cards keep labelled placeholders. */

export function AboutPage() {
  return (
    <>
      <PageHead page="About" title={<>About <mark>Virtual Office Angels</mark></>} intro={about.summary} mediaId="about.hero" />
      <StoryCards tag="P02" />
      {/* The founder is named on the live website; her card keeps an empty photo place (no stock face on a real person). */}
      <Talent
        tag="P03"
        ids={['about.leader-1', 'about.leader-2', 'about.leader-3']}
        title={<>Australian-led, <mark>people-first</mark> outsourcing company</>}
        people={[{ name: 'Anne Villavieja', role: 'Founder' }]}
      />
      <Values tag="P04" />
      <FamilySites tag="P05" />
      <FaqBooking tag="P06" count={3} items={faqs.working} />
    </>
  );
}

export function ServicesPage() {
  return (
    <>
      <PageHead
        page="Services"
        title={<>Everyday support, <mark>done smarter</mark>.</>}
        intro={servicesPageDraft.intro}
        mediaId="services.hero"
        mode="loop"
        chips={servicesDraft.map((s) => s.title)}
      />
      <ServicesBento tag="P02" />
      <Steps tag="P03" />
      <FaqBooking tag="P04" />
    </>
  );
}

export function AiPage() {
  /* AI & Tools, rebuilt 3 December 2026 (AI1, AI2): draft copy throughout (draft.ts). */
  return (
    <>
      <PageHead
        page="AI & Tools"
        title={<>Modern virtual staff, <mark>fluent in AI</mark> and the tools you use.</>}
        intro={aiPageDraft.intro}
        mediaId="ai.hero"
        mode="loop"
      />
      <Skills tag="P02" />
      <ToolsCloud tag="P03" />
      <HumanAi tag="P04" />
      <Principles tag="P05" />
      <Roadmap tag="P06" />
    </>
  );
}

export function HowPage() {
  return (
    <>
      <PageHead page="How It Works" title={<>From first call to a <mark>working team member</mark>.</>} intro={howPageDraft.intro} mediaId="how.hero" mode="loop" />
      <Steps tag="P02" />
      <DayTimeline tag="P03" />
      <Checklist tag="P04" />
      <Support tag="P05" />
      <FitCheck tag="P06" />
      <FaqBooking tag="P07" items={faqs.working} />
    </>
  );
}

export function InsightsPage() {
  return (
    <>
      <PageHead page="Insights" title={<>Explore better ways to delegate and work with <mark>virtual assistants</mark>.</>} intro={insightsPage.lead} mediaId="insights.hero" mode="loop" />
      <FeaturedPost tag="P02" />
      <PostGrid tag="P03" />
      <Newsletter tag="P04" />
    </>
  );
}

export function ContactPage() {
  return (
    <>
      {/* C1 (3 December 2026): no page opening; the form comes first. */}
      <ContactPanel tag="P01" />
    </>
  );
}

export function NotFound() {
  return (
    <section className="phead">
      <div className="wrap">
        <p className="crumb mono">Error 404</p>
        <h1>
          Page <mark>not found</mark>
        </h1>
        <p className="ph phead__intro">Short helpful line, then a way back.</p>
        <Link to="/" className="btn btn--hot">
          Back to home
        </Link>
      </div>
    </section>
  );
}

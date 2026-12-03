import { useState, type FormEvent, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { Tag } from '../components/Tag';
import { Slot } from '../components/Slot';
import type { MediaId } from '../content/media';
import { Head } from './Home';
import { about, contact, latestArticles, managedDefinition, manages, novemberArticles, process, type Article } from '../content/placeholder';
import { aiPageDraft, familySites, servicesDraft } from '../content/draft';

/* Layout 2 inner-page sections. Placeholder content from the live Virtual Office Angels website where it
   has an equivalent (src/content/placeholder.ts); labelled placeholders ("ph") elsewhere. No entrance
   or self-running animation. */
const pad = (n: number) => String(n).padStart(2, '0');

/* Inner page opening: light, with a photo or video card on the right (or none). */
export function PageHead({
  page,
  title,
  intro,
  mediaId,
  mode,
  chips,
  placeholderIntro = false,
}: {
  page: string;
  title: ReactNode;
  intro: string;
  mediaId?: MediaId;
  mode?: 'still' | 'player' | 'loop';
  chips?: string[];
  placeholderIntro?: boolean;
}) {
  return (
    <section className={`phead bp${mediaId ? ' phead--media' : ''}`} aria-labelledby="page-title">
      <Tag id="P01" name="Page opening" note={mediaId ? 'Text | media card' : 'Text only'} />
      <div className="wrap phead__grid">
        <div>
          <p className="crumb mono">
            <Link to="/">Home</Link> / {page}
          </p>
          <h1 id="page-title">{title}</h1>
          <p className={`phead__intro${placeholderIntro ? ' ph' : ''}`}>{intro}</p>
          {chips ? (
            <ul className="chips chips--lg mono">
              {chips.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
          ) : null}
        </div>
        {mediaId ? <Slot id={mediaId} mode={mode ?? 'still'} ratio="5 / 4" className="phead__media" /> : null}
      </div>
    </section>
  );
}

/* About: the story as a row of dated cards. */
export function StoryCards({ tag }: { tag: string }) {
  const ids: MediaId[] = ['about.story-1', 'about.story-2', 'about.story-3', 'about.story-4'];
  return (
    <section className="storyrow-sec bp" aria-labelledby={`${tag}-title`}>
      <Tag id={tag} name="Story" note="Dated cards with a photo each" />
      <div className="wrap">
        <Head kicker="Our story" title={<>Built on <mark>HR expertise</mark>.</>} />
        {/* Placeholder content: the Virtual Office Angels About page story. */}
        <ol className="storyrow">
          {ids.map((id, i) => (
            <li key={id} className="storycard">
              <Slot id={id} ratio="4 / 3" className="storycard__media" />
              <span className="mono storycard__year">{about.story[i].meta}</span>
              <strong>{about.story[i].title}</strong>
              <span>{about.story[i].text}</span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* Values / principles grid. */
/* Placeholder content: the four Virtual Office Angels values. */
export function Values({ tag, title = <>The standards behind <mark>our support</mark>.</> }: { tag: string; title?: ReactNode }) {
  return (
    <section className="values-sec bp" aria-labelledby={`${tag}-title`}>
      <Tag id={tag} name="Values" note="Four cards" />
      <div className="wrap">
        <header className="head">
          <p className="kicker">The way we work</p>
          <h2 id={`${tag}-title`}>{title}</h2>
          <p className="head__intro">{about.valuesIntro}</p>
        </header>
        <ul className="values">
          {about.values.map((value, i) => (
            <li key={value.title} className={`value value--${i % 2 ? 'orange' : 'blue'}`}>
              <span className="value__icon" aria-hidden="true">
                {['◆', '◎', '✦', '▲'][i]}
              </span>
              <strong>{value.title}</strong>
              <span>{value.text}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* AI Integration: a cloud of tool chips grouped by purpose. */
/* AI & Tools page (3 December 2026): the tool stack from the draft (draft.ts), grouped by purpose. */
export function ToolsCloud({ tag }: { tag: string }) {
  const kinds = [...new Set(aiPageDraft.tools.map((t) => t.text))];
  const groups = kinds.map((kind) => ({ title: kind, systems: aiPageDraft.tools.filter((t) => t.text === kind).map((t) => t.title) }));
  return (
    <section className="tools-sec bp" aria-labelledby={`${tag}-title`}>
      <Tag id={tag} name="Tools" note="Tool chips grouped by purpose" />
      <div className="wrap tools">
        <Head kicker="Tool stack" title={<>The tools our team <mark>works with</mark>.</>} intro={aiPageDraft.toolsIntro} />
        <div className="tools__groups">
          {groups.map((group) => (
            <div key={group.title} className="tools__group">
              <p className="mono tools__label">{group.title}</p>
              <ul className="tools__chips">
                {group.systems.map((name) => (
                  <li key={name}>
                    <span className="tools__logo" aria-hidden="true" />
                    {name}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* AI Integration: the AI literacy programme as a course card list with a trailer. */
export function CourseList({ tag }: { tag: string }) {
  return (
    <section className="course-sec bp" aria-labelledby={`${tag}-title`}>
      <Tag id={tag} name="AI literacy programme" note="Trailer opens in the player; module list" />
      <div className="wrap course">
        <div>
          <Head kicker="Training" title={<>The <mark>AI literacy</mark> programme</>} intro="Two lines on what every virtual professional learns." />
          <Slot id="ai.trailer" mode="player" ratio="16 / 9" />
        </div>
        <ol className="modules">
          {Array.from({ length: 5 }, (_, i) => (
            <li key={i} className="module">
              <span className="module__num mono">M{pad(i + 1)}</span>
              <span>
                <strong>Module title {i + 1}</strong>
                <span className="mono module__meta">00 lessons · 00 min</span>
              </span>
              <span className="module__state mono">{i === 0 ? 'Start' : 'Locked'}</span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* A case example: wide film card + result figures. */
export function CaseCard({ tag, mediaId }: { tag: string; mediaId: MediaId }) {
  return (
    <section className="case-sec bp" aria-labelledby={`${tag}-title`}>
      <Tag id={tag} name="Case example" note="Film in the player; real results only" />
      <div className="wrap">
        <div className="casecard">
          <Slot id={mediaId} mode="player" className="casecard__media" />
          <div className="casecard__body">
            <p className="kicker">Case example</p>
            <h2 id={`${tag}-title`}>
              Client name, <mark>one result</mark>
            </h2>
            <p className="ph">Two lines of context: industry, team size, what changed. (No AI case study exists on the live websites yet.)</p>
            <dl className="casecard__figs">
              {['Result one', 'Result two', 'Result three'].map((r) => (
                <div key={r}>
                  <dd>00%</dd>
                  <dt className="mono">{r}</dt>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}

/* How It Works: a checklist in two columns. Placeholder content: what Virtual Office Angels manages
   (six items, from the managed virtual support page). */
export function Checklist({ tag }: { tag: string }) {
  const columns = [manages.slice(0, 3), manages.slice(3)];
  return (
    <section className="check-sec bp" aria-labelledby={`${tag}-title`}>
      <Tag id={tag} name="Checklist" note="Two columns of ticked items" />
      <div className="wrap">
        <Head kicker="Managed for you" title={<>What we <mark>manage</mark> for you</>} />
        <div className="checkcols">
          {columns.map((items, ci) => (
            <div key={ci} className="checkcol">
              <p className="mono checkcol__title">{ci === 0 ? '01 – 03' : '04 – 06'}</p>
              <ul>
                {items.map((item) => (
                  <li key={item}>
                    <span className="box is-on" aria-hidden="true" />
                    <span>
                      <strong>{item}</strong>
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* How It Works: support and management beside a team-leader clip. Placeholder content: the VOA
   "Ongoing Delivery & Support" stage and the managed-support definition. */
export function Support({ tag }: { tag: string }) {
  const stage = process.stages[3];
  return (
    <section className="support-sec bp" aria-labelledby={`${tag}-title`}>
      <Tag id={tag} name="Support and management" note="Text | clip with a status card" />
      <div className="wrap support">
        <div>
          <header className="head">
            <p className="kicker">Managed support</p>
            <h2 id={`${tag}-title`}>
              Ongoing Delivery &amp; <mark>Support</mark>
            </h2>
            <p className="head__intro">{managedDefinition}</p>
          </header>
          <ul className="support__points">
            {stage.checkpoints.map((p, i) => (
              <li key={p}>
                <span className="mono">{pad(i + 1)}</span>
                <span>
                  <strong>{p}</strong>
                </span>
              </li>
            ))}
          </ul>
        </div>
        <div className="support__media" data-hover>
          <Slot id="how.support" mode="hover" ratio="4 / 5" />
          <div className="task task--float">
            <span className="task__avatar" aria-hidden="true" />
            <span>
              <strong className="ph">Status card placeholder</strong>
              <span className="mono">Team leader · 00:00</span>
            </span>
            <span className="task__check" aria-hidden="true">✓</span>
          </div>
        </div>
      </div>
    </section>
  );
}

/* Insights: featured article card. Placeholder content: the November Virtual Office Angels article. */
export function FeaturedPost({ tag }: { tag: string }) {
  const post = novemberArticles[0];
  return (
    <section className="featured-sec bp" aria-label="Featured article">
      <Tag id={tag} name="Featured article" note="Image | text card" />
      <div className="wrap">
        <Link to="/insights" className="featured">
          <Slot id="insights.featured" className="featured__media" />
          <span className="featured__body">
            <span className="mono featured__kicker">Featured · {post.category}</span>
            <strong>{post.title}</strong>
            <span>{post.excerpt}</span>
            <span className="mono featured__meta">{post.date}</span>
          </span>
        </Link>
      </div>
    </section>
  );
}

/* Insights: filterable grid of article cards. Placeholder content: the next six articles (the other
   November articles, then the latest Virtual Office Angels articles), filtered by their categories. */
export function PostGrid({ tag }: { tag: string }) {
  const posts: Article[] = latestArticles.slice(1, 7);
  const kinds = ['All', ...new Set(posts.map((p) => p.category))];
  const [on, setOn] = useState('All');
  const shown = posts.filter((p) => on === 'All' || p.category === on);
  return (
    <section className="posts-sec bp" aria-labelledby={`${tag}-title`}>
      <Tag id={tag} name="Article grid" note="Filter chips, article cards" />
      <div className="wrap">
        <div className="posts__head">
          <Head kicker="All articles" title={<>Latest <mark>insights</mark></>} />
          <div className="filters filters--btn" role="group" aria-label="Filter articles">
            {kinds.map((k) => (
              <button key={k} type="button" aria-pressed={on === k} onClick={() => setOn(k)} className="mono">
                {k}
              </button>
            ))}
          </div>
        </div>
        <ul className="posts">
          {shown.map((p) => (
            <li key={p.title}>
              <Link to="/insights" className="post">
                <span className="post__img">
                  <img src={p.image} alt="" loading="lazy" />
                </span>
                <span className="mono post__kind">{p.category}</span>
                <strong>{p.title}</strong>
                <span className="mono post__date">{p.date}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* Insights: newsletter band (prototype form). */
export function Newsletter({ tag }: { tag: string }) {
  const [sent, setSent] = useState(false);
  return (
    <section className="news-sec bp" aria-labelledby={`${tag}-title`}>
      <Tag id={tag} name="Newsletter" note="Prototype form" />
      <div className="wrap news">
        <div>
          <p className="kicker">Newsletter</p>
          <h2 id={`${tag}-title`}>
            Newsletter <mark>headline</mark>
          </h2>
        </div>
        <form
          className="news__form"
          onSubmit={(e: FormEvent) => {
            e.preventDefault();
            setSent(true);
          }}
        >
          <label className="visually-hidden" htmlFor="nl">
            Email address
          </label>
          <input id="nl" type="email" placeholder="Email address" />
          <button type="submit" className="btn btn--hot">
            Subscribe
          </button>
          <p className="mono news__note" role="status">
            {sent ? 'Prototype only: nothing was sent.' : 'Consent line placeholder'}
          </p>
        </form>
      </div>
    </section>
  );
}

/* Contact: the form and the office card. 3 December 2026 (C1): no page opening, so the form heading is
   the page's h1; the Book a Call card and the map place were removed. */
export function ContactPanel({ tag }: { tag: string }) {
  const [sent, setSent] = useState(false);
  return (
    <section className="contact-sec bp" aria-label="Contact">
      <Tag id={tag} name="Enquiry, booking, office" note="Prototype form" />
      <div className="wrap contact">
        <form
          className="card contact__form"
          onSubmit={(e: FormEvent) => {
            e.preventDefault();
            setSent(true);
          }}
        >
          <p className="kicker">Contact</p>
          <h1 id="page-title" className="contact__title">
            Tell us about the <mark>work</mark>.
          </h1>
          <div className="quick__row">
            <label>
              <span>Name</span>
              <input type="text" autoComplete="name" />
            </label>
            <label>
              <span>Work email</span>
              <input type="email" autoComplete="email" />
            </label>
          </div>
          <div className="quick__row">
            <label>
              <span>Company</span>
              <input type="text" autoComplete="organization" />
            </label>
            <label>
              <span>Team size</span>
              <select defaultValue="">
                <option value="" disabled>
                  Choose one
                </option>
                {servicesDraft.map((sv) => (
                  <option key={sv.id}>{sv.title}</option>
                ))}
                <option>Something else</option>
              </select>
            </label>
          </div>
          <label>
            <span>What do you need help with?</span>
            <textarea rows={5} />
          </label>
          <button type="submit" className="btn btn--hot">
            Send enquiry
          </button>
          <p className="mono quick__note" role="status">
            {sent ? 'Prototype only: nothing was sent.' : 'Consent line placeholder'}
          </p>
        </form>
        <div className="contact__side">
          <div className="card">
            {/* Placeholder content: the Virtual Office Angels office and contact details. */}
            <p className="kicker">Office</p>
            <p>{contact.address[0]}</p>
            <p>{contact.address[1]}</p>
            <p>
              {contact.phone} · {contact.email}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── Revisions of 3 December 2026 ── */

/* AI & Tools: the modern VA's skills, in the values card style. Copy: draft (draft.ts). */
export function Skills({ tag }: { tag: string }) {
  return (
    <section className="values-sec bp" aria-labelledby={`${tag}-title`}>
      <Tag id={tag} name="Skills" note="Six cards" />
      <div className="wrap">
        <Head kicker="The modern VA" title={<>Skills that make virtual staff <mark>work smarter</mark>.</>} intro={aiPageDraft.skillsIntro} />
        <ul className="values values--six">
          {aiPageDraft.skills.map((skill, i) => (
            <li key={skill.title} className={`value value--${i % 2 ? 'orange' : 'blue'}`}>
              <span className="value__icon" aria-hidden="true">
                {['◆', '◎', '✦', '▲', '⬡', '◐'][i]}
              </span>
              <strong>{skill.title}</strong>
              <span>{skill.text}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* AI & Tools: how the company uses AI, as a ticked list beside a photo. Copy: draft (draft.ts). */
export function Principles({ tag }: { tag: string }) {
  return (
    <section className="support-sec bp" aria-labelledby={`${tag}-title`}>
      <Tag id={tag} name="How we use AI" note="Ticked list | photo" />
      <div className="wrap support">
        <div>
          <header className="head">
            <p className="kicker">How we use AI</p>
            <h2 id={`${tag}-title`}>
              AI speeds up the work. <mark>People own it</mark>.
            </h2>
            <p className="head__intro">{aiPageDraft.principlesIntro}</p>
          </header>
          <ul className="support__points">
            {aiPageDraft.principles.map((p, i) => (
              <li key={p}>
                <span className="mono">{pad(i + 1)}</span>
                <span>
                  <strong>{p}</strong>
                </span>
              </li>
            ))}
          </ul>
        </div>
        <div className="support__media">
          <Slot id="ai.trailer" ratio="4 / 5" label={false} />
        </div>
      </div>
    </section>
  );
}

/* AI & Tools: what's next, Now / Next / Later. Copy: draft (draft.ts); the company must confirm it. */
export function Roadmap({ tag }: { tag: string }) {
  return (
    <section className="roadmap-sec bp" aria-labelledby={`${tag}-title`}>
      <Tag id={tag} name="What's next" note="Three steps on a line" />
      <div className="wrap">
        <Head kicker="What’s next" title={<>How we are <mark>building with AI</mark>.</>} />
        <ol className="roadmap">
          {aiPageDraft.roadmap.map((item, i) => (
            <li key={item.title} className={`roadmap__item${i === 0 ? ' is-now' : ''}`}>
              <span className="roadmap__dot" aria-hidden="true" />
              <span className="mono roadmap__when">{item.title}</span>
              <p>{item.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* About (A2): the Virtual Office Angels family of websites, with their own header logos. */
export function FamilySites({ tag }: { tag: string }) {
  return (
    <section className="family-sec bp" aria-labelledby={`${tag}-title`}>
      <Tag id={tag} name="Family websites" note="Three cards, open in a new tab" />
      <div className="wrap">
        <Head kicker="Part of the Virtual Office Angels family" title={<>Our <mark>other websites</mark>.</>} />
        <ul className="family">
          {familySites.map((site) => (
            <li key={site.url}>
              <a className="family__card" href={site.url} target="_blank" rel="noopener noreferrer">
                <span className="family__logo">
                  <img src={site.logo} alt="" loading="lazy" />
                </span>
                <strong>{site.name}</strong>
                <span className="family__text">{site.description}</span>
                <span className="mono family__domain">
                  {site.domain} ↗<span className="visually-hidden"> (opens in a new tab)</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

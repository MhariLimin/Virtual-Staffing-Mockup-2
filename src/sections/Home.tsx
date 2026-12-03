import { useState, type FormEvent, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { Tag } from '../components/Tag';
import { Slot } from '../components/Slot';
import type { MediaId } from '../content/media';
import { clientLogos, faqs, figures, testimonials } from '../content/placeholder';
import { dayDraft, heroDraft, servicesDraft, servicesHead, stepsDraft, talentDraft } from '../content/draft';

/* Layout 2 homepage sections, H01 to H11 ("the workspace" direction, docs/research). Placeholder
   content (3 December 2026): copy from the live Virtual Office Angels website (src/content/placeholder.ts)
   where it has an equivalent; the rest keeps labelled placeholders (class "ph"). No entrance or
   self-running animation. */

const pad = (n: number) => String(n).padStart(2, '0');

export function Head({ kicker, title, intro, center }: { kicker: string; title: ReactNode; intro?: string; center?: boolean }) {
  return (
    <header className={`head${center ? ' head--center' : ''}`}>
      <p className="kicker">{kicker}</p>
      <h2>{title}</h2>
      {intro ? <p className="ph head__intro">{intro}</p> : null}
    </header>
  );
}

/* ── H01 Hero: headline + short enquiry form | video-call frame with "done" task cards ── */
export function Hero() {
  const [sent, setSent] = useState(false);
  const submit = (e: FormEvent) => {
    e.preventDefault();
    setSent(true);
  };
  return (
    <section className="hero bp" aria-labelledby="hero-title">
      <Tag id="H01" name="Hero" note="Headline + short form | video-call frame, task cards" />
      <div className="wrap hero__grid">
        <div className="hero__copy">
          <p className="pill">
            <span className="pill__dot" aria-hidden="true" /> {heroDraft.eyebrow}
          </p>
          <h1 id="hero-title">
            Virtual staff for the everyday work, <mark>fluent in AI</mark>.
          </h1>
          <p className="hero__lead">{heroDraft.lead}</p>

          <form className="quick" onSubmit={submit}>
            <p className="quick__title">Short enquiry form</p>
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
            <label>
              <span>What do you need help with?</span>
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
            <button type="submit" className="btn btn--hot">
              {heroDraft.button}
            </button>
            <p className="mono quick__note" role="status">
              {sent ? 'Prototype only: nothing was sent.' : 'Reassurance line placeholder'}
            </p>
          </form>
        </div>

        <div className="call">
          <div className="call__bar mono">
            <span className="call__dots" aria-hidden="true">
              <i />
              <i />
              <i />
            </span>
            Weekly check-in · 00:00
          </div>
          <div className="call__screen">
            <Slot id="home.call" className="call__video" />
            <span className="call__name">
              <strong>Name</strong> · Virtual professional
            </span>
            <Slot id="home.self" className="call__self" label={false} />
          </div>
          <div className="task task--a">
            <span className="task__avatar" aria-hidden="true" />
            <span>
              <strong>Task done placeholder</strong>
              <span className="mono">Done · 00:00</span>
            </span>
            <span className="task__check" aria-hidden="true">✓</span>
          </div>
          <div className="task task--b">
            <span className="task__ai mono">AI-assisted</span>
            <span>
              <strong>Second task placeholder</strong>
              <span className="mono">Checked by your VA · 00:00</span>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── H02 Proof bar ── */
export function ProofBar() {
  return (
    <section className="proof bp" aria-label="Proof">
      <Tag id="H02" name="Proof bar" note="Figures, rating, badges, client logos" />
      <div className="wrap">
        <div className="proof__top">
          <dl className="proof__figures">
            {figures.map(([value, label]) => (
              <div key={label}>
                <dd>{value}</dd>
                <dt className="mono">{label}</dt>
              </div>
            ))}
          </dl>
          <ul className="proof__badges">
            <li className="proof__rating">
              <strong>0.0</strong>
              <span aria-hidden="true">★★★★★</span>
              <span className="mono">Review rating</span>
            </li>
            {['Badge', 'Badge', 'Badge'].map((b, i) => (
              <li key={i} className="proof__badge mono">
                {b}
              </li>
            ))}
          </ul>
        </div>
        {/* Client names as text: the logo files are the live website's own images, not used in Layout 2. */}
        <ul className="proof__logos" aria-label="Clients">
          {clientLogos.slice(0, 6).map((client) => (
            <li key={client.name} className="proof__client">
              {client.name}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ── H03 A day with your virtual staff ── */
/* Draft copy (3 December 2026, draft.ts). */
const day = dayDraft.items;
const whoLabel = { va: 'By your VA', ai: 'Drafted with AI · checked by your VA', you: 'Needs you' };

export function DayTimeline({ tag = 'H03' }: { tag?: string }) {
  return (
    <section className="day bp" aria-labelledby={`${tag}-title`}>
      <Tag id={tag} name="A day with your virtual staff" note="Time-stamped task cards" />
      <div className="wrap day__grid">
        <div className="day__side">
          <p className="kicker">{dayDraft.eyebrow}</p>
          <h2 id={`${tag}-title`}>
            Your day, <mark>handled</mark>.
          </h2>
          <p>{dayDraft.intro}</p>
          <ul className="legend mono">
            <li className="legend__va">By your VA</li>
            <li className="legend__ai">Drafted with AI, checked by your VA</li>
            <li className="legend__you">Needs you</li>
          </ul>
        </div>
        <ol className="day__list">
          {day.map((item) => (
            <li key={item.time} className={`dayitem dayitem--${item.who}`}>
              <span className="dayitem__time mono">{item.time}</span>
              <div className="dayitem__card">
                <span className="dayitem__who mono">{whoLabel[item.who]}</span>
                <strong>{item.task}</strong>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ── H04 Services bento ── */
/* Six service tiles in a 4-column grid with no gaps: the 2x2 tile, two singles beside it, a wide tile
   under those, then two wide tiles across the last row. 3 December 2026 (H10, G6): the six
   generalised services (draft.ts), and every tile has its own clip. The large tile shows its first
   frame; on the others the clip fades in behind the text only on hover, so the grid stays quiet. */
export function ServicesBento({ tag = 'H04' }: { tag?: string }) {
  return (
    <section className="bento-sec bp" aria-labelledby={`${tag}-title`}>
      <Tag id={tag} name="Services" note="Bento grid; a clip per tile, on hover" />
      <div className="wrap">
        <header className="head">
          <p className="kicker">{servicesHead.eyebrow}</p>
          <h2 id={`${tag}-title`}>
            Support for the work <mark>every business has</mark>.
          </h2>
          <p className="head__intro">{servicesHead.intro}</p>
        </header>
        <ul className="bento">
          {servicesDraft.map((service, i) => (
            <li
              key={service.id}
              className={`bento__tile${i === 0 ? ' bento__tile--big' : ' bento__tile--clip'}${i >= 3 ? ' bento__tile--wide' : ''}`}
              data-hover
            >
              <Slot id={service.media} mode="hover" className="bento__media" label={false} />
              <span className="bento__body">
                {i > 0 ? (
                  <span className="bento__icon" aria-hidden="true">
                    {['◆', '◎', '✦', '▲', '⬡'][i - 1]}
                  </span>
                ) : null}
                <span className="mono bento__num">{pad(i + 1)}</span>
                <strong>{service.title}</strong>
                <span>{service.text}</span>
                <span className="chips mono">
                  {service.tools.map((tool) => (
                    <span key={tool}>{tool}</span>
                  ))}
                </span>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ── H05 Talent ── */
/* Talent cards. The stock portraits are not Virtual Staffing people, so names stay placeholders;
   `people` (About page leadership) gives real names to cards that have no photo. */
type Person = { name: string; role: string };
export function Talent({
  tag = 'H05',
  ids = ['home.talent-1', 'home.talent-2', 'home.talent-3', 'home.talent-4'] as MediaId[],
  title,
  people = [],
}: {
  tag?: string;
  ids?: MediaId[];
  title?: ReactNode;
  people?: Person[];
}) {
  return (
    <section className="talent bp" aria-labelledby={`${tag}-title`}>
      <Tag id={tag} name="Talent" note="Portrait cards, figure chip, skill chips; clips play on hover" />
      <div className="wrap">
        <div className="talent__head">
          <Head kicker="Section kicker" title={title ?? <>Meet the <mark>kind of people</mark> we place</>} />
          <ul className="filters mono" aria-label="Role filter (placeholder)">
            {['All roles', ...talentDraft.profiles.slice(0, 3).map((p) => p.role)].map((r, i) => (
              <li key={r} className={i === 0 ? 'is-on' : ''}>
                {r}
              </li>
            ))}
          </ul>
        </div>
        <ul className="talent__grid">
          {ids.map((id, i) => (
            <li key={id} className="person" data-hover tabIndex={0}>
              <div className="person__photo">
                <Slot id={id} mode="hover" className="person__media" />
                <span className="person__stat mono">00 yrs experience</span>
              </div>
              <strong className={people[i] ? undefined : 'ph'}>{people[i]?.name ?? 'Full name'}</strong>
              <span className="mono person__role">{people[i]?.role ?? 'Role title · Location'}</span>
              <span className="chips mono">
                <span>Skill</span>
                <span>Skill</span>
                <span className="chips__ai">AI tool</span>
              </span>
              <span className="person__num mono" aria-hidden="true">
                {pad(i + 1)}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ── H06 Human + AI lanes ── */
export function HumanAi({ tag = 'H06' }: { tag?: string }) {
  const lanes = [
    { key: 'you', name: 'You', note: 'Decide and approve' },
    { key: 'va', name: 'Your virtual staff', note: 'Do and check the work' },
    { key: 'ai', name: 'AI tools', note: 'Draft and speed up' },
  ];
  return (
    <section className="lanes-sec bp" aria-labelledby={`${tag}-title`}>
      <Tag id={tag} name="Human + AI" note="Who does what, per task, in three lanes" />
      <div className="wrap">
        <Head
          kicker="Section kicker"
          title={
            <>
              People first, <mark>AI built in</mark>
            </>
          }
          intro="One line on how the work is shared between the client, the virtual staff and AI tools."
          center
        />
        <div className="lanes" role="table" aria-label="Who does what (placeholder)">
          <div className="lanes__row lanes__row--head" role="row">
            <span role="columnheader" className="mono">
              Task
            </span>
            {lanes.map((l) => (
              <span key={l.key} role="columnheader" className={`lane lane--${l.key}`}>
                <strong>{l.name}</strong>
                <span className="mono">{l.note}</span>
              </span>
            ))}
          </div>
          {Array.from({ length: 4 }, (_, r) => (
            <div key={r} className="lanes__row" role="row">
              <span role="rowheader" className="lanes__task">
                Example task {r + 1}
              </span>
              {lanes.map((l) => (
                <span key={l.key} role="cell" className={`lanes__cell lanes__cell--${l.key}`}>
                  <span className="ph">Their part</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── H07 Steps ── */
/* Draft copy (3 December 2026, draft.ts): four short steps, replacing the Virtual Office Angels stages. */
export function Steps({ tag = 'H07' }: { tag?: string }) {
  return (
    <section className="steps-sec bp" aria-labelledby={`${tag}-title`}>
      <Tag id={tag} name="How it works" note="Numbered steps joined by a line" />
      <div className="wrap">
        <Head
          kicker={stepsDraft.eyebrow}
          title={
            <>
              From first call to <mark>first task</mark>.
            </>
          }
        />
        <ol className="steps">
          {stepsDraft.steps.map((stage, i) => (
            <li key={stage.title} className="step">
              <span className="step__num">{pad(i + 1)}</span>
              <strong>{stage.title}</strong>
              <span>{stage.text}</span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ── H08 Fit check ── */
export function FitCheck({ tag = 'H08' }: { tag?: string }) {
  return (
    <section className="fit-sec bp" aria-labelledby={`${tag}-title`}>
      <Tag id={tag} name="Fit check" note="Built for / not a fit" />
      <div className="wrap">
        <Head kicker="Section kicker" title={<>Is this <mark>right for you</mark>?</>} center />
        <div className="fit">
          <div className="fit__card fit__card--yes">
            <p className="fit__title">Built for teams that…</p>
            <ul>
              {Array.from({ length: 4 }, (_, i) => (
                <li key={i}>
                  <span aria-hidden="true">✓</span> <span className="ph">Fit statement {i + 1}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="fit__card fit__card--no">
            <p className="fit__title">Not a fit if…</p>
            <ul>
              {Array.from({ length: 3 }, (_, i) => (
                <li key={i}>
                  <span aria-hidden="true">✕</span> <span className="ph">Not-a-fit statement {i + 1}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── H09 Price guide ── */
export function PriceGuide({ tag = 'H09' }: { tag?: string }) {
  return (
    <section className="price-sec bp" aria-labelledby={`${tag}-title`}>
      <Tag id={tag} name="Price guide" note="Three plans; prices empty until supplied" />
      <div className="wrap">
        <Head kicker="Section kicker" title={<>Simple <mark>price guide</mark></>} intro="One line on how pricing works." />
        <ul className="plans">
          {['Plan one', 'Plan two', 'Plan three'].map((name, i) => (
            <li key={name} className={`plan${i === 1 ? ' plan--main' : ''}`}>
              {i === 1 ? <span className="plan__flag mono">Label</span> : null}
              <strong className="plan__name">{name}</strong>
              <span className="ph">Who it suits, one line.</span>
              <span className="plan__price">
                $00<span className="mono"> / week</span>
              </span>
              <ul className="plan__list">
                {Array.from({ length: 4 }, (_, j) => (
                  <li key={j}>
                    <span aria-hidden="true">✓</span> <span className="ph">Included item {j + 1}</span>
                  </li>
                ))}
              </ul>
              <Link to="/contact" className={`btn ${i === 1 ? 'btn--hot' : 'btn--line'}`}>
                Plan action
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ── H10 Client stories ── */
export function Stories({ tag = 'H10' }: { tag?: string }) {
  return (
    <section className="stories-sec bp" aria-labelledby={`${tag}-title`}>
      <Tag id={tag} name="Client stories" note="Video story + quote cards" />
      <div className="wrap">
        <Head kicker="Client feedback" title={<>What clients <mark>say</mark></>} />
        <div className="stories">
          {/* The film is a placeholder (stock still, no real client), so its caption stays a placeholder. */}
          <div className="story story--video">
            <Slot id="home.story" mode="player" className="story__media" />
            <span className="story__cap">
              <strong className="ph">Client name</strong>
              <span className="mono">Company · Role</span>
            </span>
          </div>
          {/* Placeholder content: Virtual Office Angels client testimonials (initials, never photos). */}
          {testimonials.slice(1, 4).map((person) => (
            <figure key={person.name} className="story">
              <span className="story__mark" aria-hidden="true">“</span>
              <blockquote>{person.quote}</blockquote>
              <figcaption>
                <span className="story__avatar" aria-hidden="true">
                  {person.name.slice(0, 1)}
                </span>
                <span>
                  <strong>{person.name}</strong>
                  <span className="mono">{person.role}</span>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── H11 FAQs + booking ── */
/* Placeholder content: Virtual Office Angels FAQs (pages pass their set); the booking card stays a
   placeholder. 3 December 2026 (S5, W2): the rows share a name, so opening one closes the other. */
type Faq = readonly (readonly [string, string])[];
export function FaqBooking({ tag = 'H11', count = 5, items = faqs.service }: { tag?: string; count?: number; items?: Faq }) {
  const days = Array.from({ length: 35 }, (_, i) => i);
  return (
    <section className="faqbook bp" aria-labelledby={`${tag}-title`}>
      <Tag id={tag} name="FAQs + booking" note="Questions beside a booking card" />
      <div className="wrap faqbook__grid">
        <div>
          <Head kicker="Frequently asked questions" title={<>Common <mark>questions</mark></>} />
          <div className="faqs">
            {items.slice(0, count).map(([question, answer], i) => (
              <details key={question} className="faq" open={i === 0} {...{ name: `${tag}-faq` }}>
                <summary>
                  <span>{question}</span>
                  <span className="faq__plus" aria-hidden="true">+</span>
                </summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
        </div>
        <aside className="book">
          <p className="kicker">Book a consultation</p>
          <strong className="book__title">Booking card title</strong>
          <div className="cal" aria-hidden="true">
            <div className="cal__head mono">
              <span>Month 0000</span>
              <span>‹ ›</span>
            </div>
            <div className="cal__grid mono">
              {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((d, i) => (
                <span key={i} className="cal__dow">
                  {d}
                </span>
              ))}
              {days.map((d) => (
                <span key={d} className={`cal__day${d === 17 ? ' is-picked' : ''}${d % 7 > 4 ? ' is-off' : ''}`}>
                  {pad((d % 31) + 1)}
                </span>
              ))}
            </div>
          </div>
          <ul className="slots mono" aria-hidden="true">
            {['00:00', '00:00', '00:00'].map((t, i) => (
              <li key={i} className={i === 1 ? 'is-picked' : ''}>
                {t}
              </li>
            ))}
          </ul>
          <Link to="/contact" className="btn btn--hot">
            Booking action
          </Link>
        </aside>
      </div>
    </section>
  );
}

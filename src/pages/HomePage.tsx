import { DayTimeline, FaqBooking, FitCheck, Hero, HumanAi, PriceGuide, ProofBar, ServicesBento, Steps, Stories, Talent } from '../sections/Home';

/* Layout 2 homepage, H01 to H11. Order and sources: docs/BLUEPRINT.md. */
export function HomePage() {
  return (
    <>
      <Hero />
      <ProofBar />
      <DayTimeline />
      <ServicesBento />
      <Talent />
      <HumanAi />
      <Steps />
      <FitCheck />
      <PriceGuide />
      <Stories />
      <FaqBooking />
    </>
  );
}

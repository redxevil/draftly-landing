const steps = [
  {
    number: "Step 01",
    title: "Paste your idea",
    description:
      "Drop in a messy bullet list, a late-night thought, or a half-finished sentence.",
  },
  {
    number: "Step 02",
    title: "Choose your format",
    description:
      "Tell Draftly whether you need an email, launch post, changelog, or landing page section.",
  },
  {
    number: "Step 03",
    title: "Copy and ship",
    description:
      "Review the draft, make a quick tweak if you want, and send it while the momentum is still there.",
  },
];

export default function HowItWorks() {
  return (
    <section className="section" id="how-it-works">
      <div className="container">
        <span className="section-label">How It Works</span>
        <h2 className="section-title">From rough thought to shipped message in three moves.</h2>
        <p className="section-copy">
          No complex workflow, no training docs, no writing spiral. Just a simple
          loop that keeps you moving.
        </p>

        <div className="grid-3">
          {steps.map((step) => (
            <article className="card step-card" key={step.title}>
              <span className="step-number">{step.number}</span>
              <div className="step-arrow" aria-hidden="true">
                →
              </div>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

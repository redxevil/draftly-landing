const painPoints = [
  "Staring at a blank screen for hours before a message finally clicks.",
  "Inconsistent brand voice across emails, product updates, and social posts.",
  "Spending writing time instead of shipping the thing that actually moves the business.",
];

export default function Problem() {
  return (
    <section className="section" id="problem">
      <div className="container">
        <span className="section-label">The Problem</span>
        <h2 className="section-title">Writing friction steals founder momentum.</h2>
        <p className="section-copy">
          Draftly removes the slowest part of communicating clearly, so you can
          move from rough note to polished draft without burning hours.
        </p>

        <div className="grid-3">
          {painPoints.map((point, index) => (
            <article className="card" key={point}>
              <div className="problem-card-number">0{index + 1}</div>
              <h3>{point.split(" before ")[0]}</h3>
              <p>{point}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

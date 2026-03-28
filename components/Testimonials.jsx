const testimonials = [
  {
    quote:
      "Draftly turns my voice notes into launch-ready updates faster than I can open a blank doc and panic.",
    name: "Maya Chen",
    company: "Founder, Pulseboard",
  },
  {
    quote:
      "I used to lose hours rewriting outreach emails. Now I paste a rough angle, edit one line, and hit send.",
    name: "Ethan Brooks",
    company: "Solo founder, Hightide CRM",
  },
  {
    quote:
      "The tone matching is the part that sold me. My product updates finally sound consistent without feeling templated.",
    name: "Leila Hart",
    company: "Founder, Northstar Studio",
  },
];

export default function Testimonials() {
  return (
    <section className="section" id="testimonials">
      <div className="container">
        <span className="section-label">Social Proof</span>
        <h2 className="section-title">Founders use Draftly to stay in motion.</h2>
        <p className="section-copy">
          These are the kinds of teams Draftly is built for: tiny, fast, and done
          waiting for the perfect first draft.
        </p>

        <div className="grid-3">
          {testimonials.map((testimonial) => (
            <article className="card testimonial-card" key={testimonial.name}>
              <p className="quote">“{testimonial.quote}”</p>
              <div className="author">
                <div className="avatar" aria-hidden="true">
                  {testimonial.name
                    .split(" ")
                    .map((part) => part[0])
                    .join("")}
                </div>
                <div>
                  <strong>{testimonial.name}</strong>
                  <span>{testimonial.company}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

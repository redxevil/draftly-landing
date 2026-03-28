"use client";

import { motion } from "framer-motion";

const features = [
  {
    icon: "⚡",
    title: "Instant Drafts",
    description:
      "Paste a rough idea, and Draftly turns it into a clear, ready-to-send draft in seconds.",
  },
  {
    icon: "🎯",
    title: "Voice Matching",
    description:
      "Draftly learns your tone over time so emails and launch copy still sound unmistakably like you.",
  },
  {
    icon: "📦",
    title: "Built for Founders",
    description:
      "From changelogs and landing pages to cold outreach, it’s tuned for the writing founders ship every week.",
  },
];

export default function Features() {
  return (
    <section className="section" id="features">
      <div className="container">
        <span className="section-label">Features</span>
        <h2 className="section-title">Designed for fast-moving founder workflows.</h2>
        <p className="section-copy">
          Everything about Draftly is built to help solo founders communicate
          sharply without switching out of builder mode.
        </p>

        <div className="grid-3">
          {features.map((feature, index) => (
            <motion.article
              className="card"
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.55, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="feature-icon" aria-hidden="true">
                {feature.icon}
              </div>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

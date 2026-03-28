"use client";

import { motion } from "framer-motion";
import WaitlistForm from "@/components/WaitlistForm";

const fadeInUp = {
  hidden: { opacity: 0, y: 28 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] },
  }),
};

export default function Hero() {
  return (
    <section className="hero section">
      <div className="container hero-grid">
        <motion.div
          className="hero-copy"
          initial="hidden"
          animate="visible"
          variants={fadeInUp}
          custom={0.05}
        >
          <motion.div className="hero-kicker" variants={fadeInUp} custom={0.1}>
            AI writing assistant for solo founders
          </motion.div>
          <motion.h1 className="hero-title" variants={fadeInUp} custom={0.16}>
            Write less.
            <br />
            <span className="accent">Ship more.</span>
          </motion.h1>
          <motion.p className="hero-subtitle" variants={fadeInUp} custom={0.22}>
            Draftly turns your rough ideas into polished emails, product updates,
            and launch copy in seconds, so you can get back to building.
          </motion.p>
          <motion.div variants={fadeInUp} custom={0.28}>
            <WaitlistForm buttonLabel="Get Early Access" source="hero" />
          </motion.div>
          <motion.div className="hero-badge" variants={fadeInUp} custom={0.34}>
            Join 1,200+ founders on the waitlist
          </motion.div>
        </motion.div>

        <motion.div
          className="hero-visual"
          initial={{ opacity: 0, scale: 0.96, y: 24 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="floating-chip chip-top">Tone matched to your last 12 emails</div>
          <div className="mockup-frame">
            <div className="mockup-toolbar">
              <div className="dots" aria-hidden="true">
                <span />
                <span />
                <span />
              </div>
              <span>Draftly composer</span>
            </div>

            <div className="mockup-window">
              <div className="mockup-label">Generating product update</div>
              <div className="mockup-lines" aria-hidden="true">
                <div className="mockup-line long" />
                <div className="mockup-line medium" />
                <div className="mockup-line long" />
                <div className="mockup-line short" />
              </div>
              <div className="cursor-row">
                Launch email ready in your voice
                <span className="cursor" aria-hidden="true" />
              </div>
            </div>
          </div>
          <div className="floating-chip chip-bottom">Ready-to-send in 8 seconds</div>
        </motion.div>
      </div>
    </section>
  );
}

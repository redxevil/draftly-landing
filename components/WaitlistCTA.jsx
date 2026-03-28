import WaitlistForm from "@/components/WaitlistForm";

export default function WaitlistCTA() {
  return (
    <section className="section" id="waitlist">
      <div className="container">
        <div className="cta-panel">
          <span className="section-label">Waitlist</span>
          <h2 className="section-title">Get in before the first wave fills up.</h2>
          <p className="section-copy">
            Draftly is opening early access in small batches to keep the
            onboarding tight and the product feedback sharp.
          </p>
          <p className="urgency-copy">
            Early access is limited. First 500 users get lifetime 40% off.
          </p>
          <div style={{ marginTop: "24px" }}>
            <WaitlistForm buttonLabel="Reserve My Spot" source="cta" stackedOnMobile />
          </div>
        </div>
      </div>
    </section>
  );
}

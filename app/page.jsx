import Footer from "@/components/Footer";
import Features from "@/components/Features";
import Hero from "@/components/Hero";
import HowItWorks from "@/components/HowItWorks";
import Navbar from "@/components/Navbar";
import Problem from "@/components/Problem";
import Testimonials from "@/components/Testimonials";
import WaitlistCTA from "@/components/WaitlistCTA";

export default function Home() {
  return (
    <main className="page-shell">
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />
      <Navbar />
      <Hero />
      <Problem />
      <Features />
      <HowItWorks />
      <Testimonials />
      <WaitlistCTA />
      <Footer />
    </main>
  );
}

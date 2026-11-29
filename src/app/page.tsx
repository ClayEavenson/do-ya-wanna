import Header from "@/components/Header";
import Hero from "@/components/Hero";
import ThreeWays from "@/components/ThreeWays";   // SimpleQuestions
import Problem from "@/components/Problem";         // WhyThis
import Plans from "@/components/Plans";
import HowItWorks from "@/components/HowItWorks"; // BetaProcess
import UseCases from "@/components/UseCases";       // ComingSoonMarquee
import Privacy from "@/components/Privacy";         // Trust
import PosterCTA from "@/components/PosterCTA";
import Footer from "@/components/Footer";

// Page structure:
// Header → Hero → SimpleQuestions → WhyThis → Plans → BetaProcess → ComingSoonMarquee → Trust → PosterCTA → Footer
export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <ThreeWays />
        <Problem />
        <Plans />
        <HowItWorks />
        <UseCases />
        <Privacy />
        <PosterCTA />
      </main>
      <Footer />
    </>
  );
}

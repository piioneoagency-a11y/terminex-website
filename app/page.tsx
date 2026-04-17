import Navbar from "@/app/components/Navbar";
import Hero from "@/app/components/Hero";
import SocialProof from "@/app/components/SocialProof";
import About from "@/app/components/About";
import Services from "@/app/components/Services";
import WhyChooseUs from "@/app/components/WhyChooseUs";
import Coverage from "@/app/components/Coverage";
import FinalCTA from "@/app/components/FinalCTA";
import Footer from "@/app/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <SocialProof />
        <About />
        <Services />
        <WhyChooseUs />
        <Coverage />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}

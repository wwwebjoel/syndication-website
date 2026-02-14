import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import TrustBar from "@/components/TrustBar";
import HowItWorks from "@/components/HowItWorks";
import TrackRecord from "@/components/TrackRecord";
import WhyUs from "@/components/WhyUs";
import Testimonials from "@/components/Testimonials";
import LeadMagnet from "@/components/LeadMagnet";
import ContactForm from "@/components/ContactForm";
import FAQ from "@/components/FAQ";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <TrustBar />
        <HowItWorks />
        <TrackRecord />
        <WhyUs />
        <Testimonials />
        <LeadMagnet />
        <ContactForm />
        <FAQ />
      </main>
      <Footer />
    </>
  );
}

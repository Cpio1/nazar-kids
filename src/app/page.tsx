import About from "@/components/About";
import Clubs from "@/components/Clubs";
import Contacts from "@/components/Contacts";
import Documents from "@/components/Documents";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import Footer from "@/components/Footer";
import Gallery from "@/components/Gallery";
import Groups from "@/components/Groups";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import MotionRoot from "@/components/MotionRoot";
import Nutrition from "@/components/Nutrition";
import SkipLink from "@/components/SkipLink";

export default function Home() {
  return (
    <MotionRoot>
      <SkipLink />
      <Header />
      <main id="main">
        <Hero />
        <About />
        <Groups />
        <Nutrition />
        <Clubs />
        <Gallery />
        <Documents />
        <Contacts />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </MotionRoot>
  );
}

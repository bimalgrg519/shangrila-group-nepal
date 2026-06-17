import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import UtilityBar from "@/components/layout/UtilityBar";
import About from "@/components/sections/About";
import Contact from "@/components/sections/Contact";
import Divisions from "@/components/sections/Divisions";
import GlanceBar from "@/components/sections/GlanceBar";
import Hero from "@/components/sections/Hero";
import News from "@/components/sections/News";
import Projects from "@/components/sections/Projects";
import WhyUs from "@/components/sections/WhyUs";

export default function Home() {
  return (
    <>
      <UtilityBar />
      <Header />
      <main>
        <Hero />
        <GlanceBar />
        <About />
        <Divisions />
        <WhyUs />
        <Projects />
        <News />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

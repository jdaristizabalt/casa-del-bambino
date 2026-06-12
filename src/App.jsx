import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Montessori from "./components/Montessori";
import Services from "./components/Services";
import Methodology from "./components/Methodology";
import Benefits from "./components/Benefits";
import Gallery from "./components/Gallery";
import FAQ from "./components/FAQ";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import FloatingWhatsApp from "./components/FloatingWhatsApp";

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Montessori />
        <Services />
        <Methodology />
        <Benefits />
        <Gallery />
        <FAQ />
        <Contact />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  );
}
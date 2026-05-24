import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import AboutMe from "./components/AboutMe";
import Skills from "./components/Skills";
import ProjectSection from "./components/ProjectSection";
import Education from "./components/Education";
import ContactInfo from "./components/ContactInfo";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="flex flex-col min-h-screen bg-[#040404] text-[#ccc]">
      <Navbar />
      <main className="flex-grow">
        <Hero />
        <AboutMe />
        <Skills />
        <Education />
        <ProjectSection />
        <ContactInfo />
      </main>
      <Footer />
    </div>
  );
}

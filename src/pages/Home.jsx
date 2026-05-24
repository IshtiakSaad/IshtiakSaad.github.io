import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import Hero from "../components/Hero";
import AboutMe from "../components/AboutMe";
import Skills from "../components/Skills";
import ProjectSection from "../components/ProjectSection";
import Education from "../components/Education";
import ContactInfo from "../components/ContactInfo";
import { scrollTo } from "../utils/scroll";

const Home = () => {
  const location = useLocation();

  useEffect(() => {
    const hash = location.hash;
    if (hash) {
      const id = hash.replace("#", "");
      // Small timeout to allow DOM elements to fully mount/render before scroll
      const timer = setTimeout(() => {
        scrollTo(id);
      }, 100);
      return () => clearTimeout(timer);
    }
  }, [location]);

  return (
    <div>
      <Hero />
      <AboutMe />
      <Skills />
      <ProjectSection />
      <Education />
      <ContactInfo />
    </div>
  );
};

export default Home;

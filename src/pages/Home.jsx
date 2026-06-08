import Contact from "../components/Contact";
import Certifications from "../components/Certifications";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import About from "../components/About";
import Skills from "../components/Skills";
import Project from "../components/Project";

const Home = () => {
  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Certifications />
      <Project />
      <Contact />
    </>
  );
};

export default Home;
import React from "react";
import Experience from "./components/Experience";
import Contact from "./components/Contact";
import About from "./components/About";
import Home from "./components/Home";
import NavBar from "./components/NavBar";
import Portfolio, { techProjects, studioProjects } from "./components/Portfolio";
import Reviews from "./components/Reviews";
import Book from "./components/Book";
import Collection from "./components/Collection";
import Channel from "./components/Channel";
import Studio from "./components/Studio";
import Notes from "./components/Notes";
import Library from "./components/Library";
import Archive from "./components/Archive";
import Press from "./components/Press";
import Partners from "./components/Partners";
import WhatsNew from "./components/WhatsNew";
import Newsletter from "./components/Newsletter";
import Footer from "./components/Footer";
import { scrollToSection } from "./lib/scrollToSection";

function App() {
  React.useEffect(() => {
    const target = window.location.hash.slice(1);
    if (!target) return;
    const id = window.setTimeout(() => scrollToSection(target), 60);
    return () => window.clearTimeout(id);
  }, []);

  return (
    <div>
      <div className="relative z-10">
        <NavBar />
        <Home />
        <WhatsNew />
        <About />
        <Book />
        <Collection />
        <Portfolio
          id="technology"
          title="The Lab"
          eyebrow="Products, apps and experiments"
          items={techProjects}
        />
        <Experience />
        <Portfolio
          id="studio"
          title="Selected Work"
          eyebrow="Play, stories and sound"
          items={studioProjects}
        />
        <Channel />
        <Studio />
        <Notes />
        <Library />
        <Archive />
        <Press />
        <Partners />
        <Reviews />
        <Newsletter />
        <Contact />
        <Footer />
      </div>
    </div>
  );
}

export default App;

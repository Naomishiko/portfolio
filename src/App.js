import Experience from "./components/Experience";
import Contact from "./components/Contact";
import About from "./components/About";
import Home from "./components/Home";
import NavBar from "./components/NavBar";
import Portfolio, { techProjects, studioProjects } from "./components/Portfolio";
import Reviews from "./components/Reviews";
import Book from "./components/Book";
import Channel from "./components/Channel";
import Studio from "./components/Studio";
import Newsletter from "./components/Newsletter";
import Footer from "./components/Footer";

function App() {
  return (
    <div>
      <div className="relative z-10">
        <NavBar />
        <Home />
        <About />
        <Book />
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
        <Reviews />
        <Newsletter />
        <Contact />
        <Footer />
      </div>
    </div>
  );
}

export default App;

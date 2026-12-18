import Experience from "./components/Experience";
import Contact from "./components/Contact";
import About from "./components/About";
import Home from "./components/Home";
import NavBar from "./components/NavBar";
import Portfolio from "./components/Portfolio";
import Reviews from "./components/Reviews";
import Book from "./components/Book";
import Channel from "./components/Channel";
import Footer from "./components/Footer";

function App() {
  return (
    <div>
      <div className="relative z-10">
        <NavBar />
        <Home />
        <About />
        <Book />
        <Channel />
        <Portfolio />
        <Experience />
        <Reviews />
        <Contact />
        <Footer />
      </div>
    </div>
  );
}

export default App;

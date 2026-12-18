import React, { useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";
import { scrollToSection } from "../lib/scrollToSection";

const NavBar = () => {
  const [nav, setNav] = useState(false);

  const links = [
    { id: 1, link: "home", label: "home" },
    { id: 2, link: "about", label: "the founder" },
    { id: 3, link: "books", label: "publishing" },
    { id: 4, link: "technology", label: "the lab" },
    { id: 5, link: "studio", label: "selected work" },
    { id: 6, link: "journal", label: "the journal" },
    { id: 7, link: "contact", label: "let's connect" },
  ];

  const goTo = (e, target) => {
    e.preventDefault();
    setNav(false);
    scrollToSection(target);
  };

  return (
    <div className="fixed left-0 top-0 z-50 w-full">
      <div className="flex h-16 w-full items-center justify-between border-b border-line bg-white px-6 text-ink md:px-10">
        <a
          href="#home"
          onClick={(e) => goTo(e, "home")}
          aria-label="Naomi Studio home"
        >
          <img
            src="naomistudio-logo.png"
            alt="Naomi Studio"
            className="h-11 w-auto shrink-0"
          />
        </a>

        <ul className="hidden items-center gap-7 lg:flex">
          {links.map(({ id, link, label }) => (
            <li key={id}>
              <a
                href={`#${link}`}
                onClick={(e) => goTo(e, link)}
                className="nav-gold-btn cursor-pointer font-sans text-[10px] font-bold uppercase tracking-[0.16em] xl:text-[11px] xl:tracking-[0.18em]"
              >
                {label}
              </a>
            </li>
          ))}
        </ul>

        <div
          onClick={() => setNav(!nav)}
          role="button"
          tabIndex={0}
          aria-label="Toggle menu"
          className="z-20 cursor-pointer text-ink lg:hidden"
        >
          {nav ? <FaTimes size={24} /> : <FaBars size={24} />}
        </div>

        {nav && (
          <ul className="absolute left-0 top-0 z-10 flex h-screen w-full flex-col items-center justify-center gap-4 bg-white">
            {links.map(({ id, link, label }) => (
              <li key={id}>
                <a
                  href={`#${link}`}
                  onClick={(e) => goTo(e, link)}
                  className="nav-gold-btn cursor-pointer font-sans text-3xl font-black uppercase tracking-[0.1em]"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};

export default NavBar;

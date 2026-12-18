import React, { useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";

const NAV_OFFSET = 64;

const NavBar = () => {
  const [nav, setNav] = useState(false);

  const links = [
    { id: 1, link: "home" },
    { id: 2, link: "about" },
    { id: 3, link: "book" },
    { id: 4, link: "channel" },
    { id: 5, link: "website" },
    { id: 6, link: "toolkit" },
    { id: 7, link: "reviews" },
    { id: 8, link: "contact" },
  ];

  const goTo = (e, target) => {
    e.preventDefault();
    setNav(false);
    const el =
      document.getElementById(target) ||
      document.getElementsByName(target)[0] ||
      document.getElementsByClassName(target)[0];
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY - NAV_OFFSET;
    window.scrollTo({ top, behavior: "smooth" });
    window.history.replaceState(null, "", `#${target}`);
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
          {links.map(({ id, link }) => (
            <li key={id}>
              <a
                href={`#${link}`}
                onClick={(e) => goTo(e, link)}
                className="nav-gold-btn cursor-pointer font-sans text-[11px] font-bold uppercase tracking-[0.2em]"
              >
                {link}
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
            {links.map(({ id, link }) => (
              <li key={id}>
                <a
                  href={`#${link}`}
                  onClick={(e) => goTo(e, link)}
                  className="nav-gold-btn cursor-pointer font-sans text-3xl font-black uppercase tracking-[0.1em]"
                >
                  {link}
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

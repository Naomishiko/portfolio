import React from "react";

const NAV_OFFSET = 64;

const columns = [
  {
    id: 1,
    heading: "Explore",
    links: ["home", "about", "book"],
  },
  {
    id: 2,
    heading: "Work",
    links: ["channel", "website", "toolkit", "reviews"],
  },
  {
    id: 3,
    heading: "Get in touch",
    links: ["contact"],
  },
];

const Footer = () => {
  const goTo = (e, target) => {
    e.preventDefault();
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
    <footer className="w-full border-t border-line bg-cream px-6 py-14 text-ink md:px-10 md:py-20">
      <div className="mx-auto flex max-w-screen-2xl flex-col">
        <div className="grid w-full grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-1">
            <p className="font-sans text-2xl font-black uppercase tracking-tight text-ink">
              Naomi Studio
            </p>
            <p className="mt-4 max-w-xs font-sans text-sm leading-relaxed text-muted">
              Design, code, and a little sparkle. Websites, brand marks, and
              interfaces built with care.
            </p>
          </div>

          {columns.map(({ id, heading, links }) => (
            <div key={id}>
              <p className="font-sans text-[11px] font-bold uppercase tracking-[0.2em] text-clay">
                {heading}
              </p>
              <ul className="mt-4 space-y-2">
                {links.map((l) => (
                  <li key={l}>
                    <a
                      href={`#${l}`}
                      onClick={(e) => goTo(e, l)}
                      className="cursor-pointer font-sans text-sm uppercase tracking-[0.12em] text-ink/80 transition-colors hover:text-clay"
                    >
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-sans text-[11px] uppercase tracking-[0.18em] text-muted">
            &copy; {new Date().getFullYear()} Naomi Studio. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

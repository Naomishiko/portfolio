import React from "react";
import { FaYoutube, FaBookOpen } from "react-icons/fa";
import { scrollToSection } from "../lib/scrollToSection";
import { BOOK_URL, CHANNEL_URL } from "./Portfolio";

const XIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

const elsewhere = [
  { id: 1, label: "X", href: "https://x.com/naomisshiko", Icon: XIcon },
  { id: 2, label: "YouTube", href: CHANNEL_URL, Icon: FaYoutube },
  { id: 3, label: "Lulu", href: BOOK_URL, Icon: FaBookOpen },
];

const columns = [
  {
    id: 1,
    heading: "Explore",
    links: ["home", "about", "books"],
  },
  {
    id: 2,
    heading: "Work",
    links: ["technology", "studio", "channel"],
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
    scrollToSection(target);
  };

  return (
    <footer className="w-full border-t border-line bg-cream px-6 py-14 text-ink md:px-10 md:py-20">
      <div className="mx-auto flex max-w-screen-2xl flex-col">
        <div className="grid w-full grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-1">
            <p className="font-serif text-3xl font-semibold tracking-tight text-ink">
              Naomi Studio
            </p>
            <p className="mt-4 max-w-xs font-sans text-sm leading-relaxed text-muted">
              Beauty, technology and innovation. Books, products and digital
              experiences built with care.
            </p>
            <ul className="mt-6 flex items-center gap-4">
              {elsewhere.map(({ id, label, href, Icon }) => (
                <li key={id}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={label}
                    className="flex h-9 w-9 items-center justify-center border border-line text-ink transition-colors hover:border-gold-400 hover:text-burgundy [&>svg]:h-4 [&>svg]:w-4"
                  >
                    <Icon aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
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

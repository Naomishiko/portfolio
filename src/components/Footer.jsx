import React from "react";
import { CONTACT_EMAIL, EMAIL, X_URL } from "../lib/site";
import { scrollToSection } from "../lib/scrollToSection";

const columns = [
  {
    id: 1,
    heading: "Explore",
    links: [
      { id: 1, label: "The Studio", target: "about" },
      { id: 2, label: "Publishing", target: "books" },
      { id: 3, label: "Innovation", target: "technology" },
      { id: 4, label: "The Journal", target: "notes" },
    ],
  },
  {
    id: 2,
    heading: "Connect",
    links: [
      { id: 1, label: "Business Inquiries", target: "contact" },
      { id: 2, label: "Partnerships", target: "partners" },
      { id: 3, label: "X / Twitter", href: X_URL, external: true },
    ],
  },
];

const legal = [
  { id: 1, label: "Privacy Policy", href: "privacy.html" },
  { id: 2, label: "Terms of Use", href: "terms.html" },
];

const Footer = () => (
  <footer className="w-full bg-espresso text-ivory">
    <div className="mx-auto flex max-w-screen-2xl flex-col px-6 pb-10 pt-16 md:px-10 md:pt-20">
      <div className="grid w-full grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-6">
          <p className="font-serif text-5xl font-medium leading-[0.95] tracking-tight sm:text-6xl md:text-7xl">
            Naomi Studio.
          </p>
          <p className="mt-6 max-w-lg font-sans text-[11px] font-semibold uppercase leading-relaxed tracking-[0.22em] text-gold-300">
            Independent by design. Limitless by vision.
          </p>

          <div className="mt-6 flex flex-col gap-1">
            {[EMAIL, CONTACT_EMAIL].map((address) => (
              <a
                key={address}
                href={`mailto:${address}`}
                className="w-fit font-sans text-sm text-ivory/80 underline-offset-4 transition-colors hover:text-gold-300 hover:underline"
              >
                {address}
              </a>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-10 lg:col-span-6">
          {columns.map(({ id, heading, links }) => (
            <div key={id}>
              <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.24em] text-gold-400">
                {heading}
              </p>
              <ul className="mt-5 flex flex-col gap-3">
                {links.map(({ id: linkId, label, target, href, external }) => (
                  <li key={linkId}>
                    {target ? (
                      <a
                        href={`#${target}`}
                        onClick={(e) => {
                          e.preventDefault();
                          scrollToSection(target);
                        }}
                        className="font-sans text-sm text-ivory/85 underline-offset-4 hover:text-gold-300 hover:underline"
                      >
                        {label}
                      </a>
                    ) : (
                      <a
                        href={href}
                        {...(external
                          ? { target: "_blank", rel: "noreferrer" }
                          : {})}
                        className="font-sans text-sm text-ivory/85 underline-offset-4 hover:text-gold-300 hover:underline"
                      >
                        {label}
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-16 flex flex-col gap-4 border-t border-ivory/15 pt-6 sm:flex-row sm:items-center sm:justify-between">
        <p className="font-sans text-[11px] uppercase tracking-[0.18em] text-ivory/60">
          &copy; 2026 Naomi Studio. All rights reserved.
        </p>
        <p className="flex items-center gap-2 font-sans text-[11px] uppercase tracking-[0.18em] text-ivory/60">
          {legal.map(({ id, label, href }, i) => (
            <React.Fragment key={id}>
              {i > 0 ? <span aria-hidden="true">&middot;</span> : null}
              <a href={href} className="underline-offset-4 hover:text-gold-300 hover:underline">
                {label}
              </a>
            </React.Fragment>
          ))}
        </p>
      </div>
    </div>
  </footer>
);

export default Footer;

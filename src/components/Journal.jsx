import React from "react";
import { BOOK_URL, CHANNEL_URL } from "./Portfolio";

const entries = [
  {
    id: 1,
    kind: "Book",
    title: "The Beauty Product Dictionary is out",
    body: "A 152-page paperback on skincare ingredients, product types, routines and the terminology that makes the beauty aisle feel like a foreign language.",
    href: BOOK_URL,
    cta: "Buy on Lulu",
  },
  {
    id: 2,
    kind: "Channel",
    title: "Kids Play Club is live on YouTube",
    body: "Sing-along songs for toddlers: counting, days of the week, routines, nursery rhymes and a few for the holidays.",
    href: CHANNEL_URL,
    cta: "Watch the channel",
  },
  {
    id: 3,
    kind: "Studio",
    title: "Naomi Studio has a new home",
    body: "The portfolio rebuilt from the ground up: faster pages, a clearer story, and every project in one place. You are reading it.",
    href: null,
    cta: null,
  },
];

const Journal = () => {
  return (
    <div name="journal" className="w-full bg-cream py-16 md:py-24">
      <div className="mx-auto flex max-w-screen-2xl flex-col px-6 md:px-10">
        <p className="font-sans text-[11px] font-bold uppercase tracking-[0.24em] text-clay">
          Notes &amp; announcements
        </p>
        <h2 className="mt-3 font-serif text-5xl font-semibold leading-[1.05] tracking-tight text-ink sm:text-5xl md:text-6xl">
          The Journal
        </h2>
        <div className="mt-6 h-px w-full bg-ink" />

        <div className="mt-10 grid w-full grid-cols-1 gap-6 md:grid-cols-3">
          {entries.map(({ id, kind, title, body, href, cta }) => (
            <article
              key={id}
              className="flex flex-col border border-line bg-white p-6"
            >
              <p className="font-sans text-[10px] font-bold uppercase tracking-[0.2em] text-clay">
                {kind}
              </p>
              <h3 className="mt-3 font-serif text-2xl font-semibold leading-tight tracking-tight text-ink">
                {title}
              </h3>
              <p className="mt-3 flex-1 font-sans text-sm leading-relaxed text-ink/80">
                {body}
              </p>
              {href && (
                <a
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-5 inline-flex items-center gap-1 font-sans text-[11px] font-bold uppercase tracking-[0.14em] text-clay transition-colors hover:text-ink"
                >
                  {cta}
                  <span aria-hidden="true">&rarr;</span>
                </a>
              )}
            </article>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Journal;

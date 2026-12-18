import React from "react";
import { CHANNEL_URL } from "./Portfolio";
import { BOOK_URL } from "./Portfolio";

const entries = [
  {
    id: 1,
    when: "Just launched",
    title: "The Beauty Essentials Collection",
    detail:
      "Planners, journals and trackers for understanding your skin and organising a routine. Instant download, $24.99.",
    href: "#collection",
    cta: "The collection",
  },
  {
    id: 2,
    when: "This season",
    title: "The Beauty Product Dictionary is in paperback",
    detail:
      "One hundred and fifty-two pages of plain-language definitions, built for people choosing and caring for products.",
    href: BOOK_URL,
    cta: "Buy on Lulu",
    external: true,
  },
  {
    id: 3,
    when: "Ongoing",
    title: "Kids Play Club publishes sing-along songs",
    detail:
      "Counting songs, routines and nursery rhymes for toddlers, written to be sung rather than endured.",
    href: CHANNEL_URL,
    cta: "Watch on YouTube",
    external: true,
  },
];

const WhatsNew = () => (
  <section name="whats-new" className="w-full bg-cream pb-14 pt-4 md:pb-16">
    <div className="mx-auto flex max-w-screen-2xl flex-col px-6 md:px-10">
      <div className="flex items-baseline justify-between gap-6 border-b border-line pb-4">
        <p className="font-sans text-[11px] font-bold uppercase tracking-[0.24em] text-clay">
          What&apos;s new
        </p>
        <p className="font-sans text-[10px] uppercase tracking-[0.2em] text-muted">
          Studio announcements
        </p>
      </div>
      <ul className="grid w-full grid-cols-1 divide-y divide-line md:grid-cols-3 md:divide-x md:divide-y-0">
        {entries.map(({ id, when, title, detail, href, cta, external }) => (
          <li key={id} className="py-6 md:px-6 md:py-7 md:first:pl-0 md:last:pr-0">
            <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.2em] text-muted">
              {when}
            </p>
            <h3 className="mt-3 font-serif text-xl font-medium leading-snug text-ink">
              {title}
            </h3>
            <p className="mt-2 font-sans text-sm leading-relaxed text-muted">
              {detail}
            </p>
            <a
              href={href}
              {...(external
                ? { target: "_blank", rel: "noreferrer" }
                : {})}
              className="mt-4 inline-flex items-center gap-2 font-sans text-[11px] font-bold uppercase tracking-[0.18em] text-burgundy underline-offset-4 hover:underline"
            >
              {cta}
              <span aria-hidden="true">&rarr;</span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  </section>
);

export default WhatsNew;

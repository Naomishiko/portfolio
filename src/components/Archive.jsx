import React from "react";
import SectionHeading from "./SectionHeading";
import { CHANNEL_URL } from "./Portfolio";

const projects = [
  {
    id: 1,
    name: "The Beauty Product Dictionary",
    discipline: "Publishing",
    detail: "Reference volume, written and independently published.",
    href: "#books",
    cta: "The book",
  },
  {
    id: 2,
    name: "Kids Play Club",
    discipline: "Content & education",
    detail: "Animated sing-along songs for toddlers, written and produced in the studio.",
    href: CHANNEL_URL,
    cta: "YouTube",
    external: true,
  },
  {
    id: 3,
    name: "LeBron Trivia",
    discipline: "Web application",
    detail: "A twenty-one question trivia game with scoring and share states.",
    href: "https://www.naomistudio.tech/lebron/",
    cta: "Play",
    external: true,
  },
  {
    id: 4,
    name: "Tic Tac Toe",
    discipline: "Web application",
    detail: "A two-player game built as a small, complete product rather than a demo.",
    href: "https://www.naomistudio.tech/tictac/",
    cta: "Play",
    external: true,
  },
  {
    id: 5,
    name: "Arc Lane",
    discipline: "Web application",
    detail: "An early build kept live as part of the archive.",
    href: "https://www.naomistudio.tech/arclane/",
    cta: "Visit",
    external: true,
  },
  {
    id: 6,
    name: "Due Spy",
    discipline: "Web application",
    detail: "An early build kept live as part of the archive.",
    href: "https://www.naomistudio.tech/duespy/",
    cta: "Visit",
    external: true,
  },
];

const Archive = () => (
  <section name="archive" className="w-full bg-cream py-16 md:py-24">
    <div className="mx-auto flex max-w-screen-2xl flex-col px-6 md:px-10">
      <SectionHeading
        eyebrow="Project archive"
        title="Work that has shipped."
        lead="Completed projects, kept in one place rather than scattered across the site."
      />

      <ul className="mt-10 grid w-full grid-cols-1 gap-x-14 border-t border-line md:grid-cols-2">
        {projects.map(({ id, name, discipline, detail, href, cta, external }) => (
          <li
            key={id}
            className="flex flex-col justify-between gap-4 border-b border-line py-6"
          >
            <div className="flex items-baseline justify-between gap-6">
              <h3 className="font-serif text-2xl font-medium leading-snug text-ink">
                {name}
              </h3>
              <span className="shrink-0 font-sans text-[10px] font-semibold uppercase tracking-[0.2em] text-clay">
                {discipline}
              </span>
            </div>
            <p className="font-sans text-sm leading-relaxed text-muted">
              {detail}
            </p>
            <a
              href={href}
              {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
              className="inline-flex w-fit items-center gap-2 font-sans text-[11px] font-bold uppercase tracking-[0.18em] text-ink underline-offset-4 hover:text-burgundy hover:underline"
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

export default Archive;

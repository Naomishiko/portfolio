import React from "react";
import SectionHeading from "./SectionHeading";

const tracks = [
  {
    id: 1,
    label: "Beauty education",
    stage: "In development",
    note: "Structured learning for people who sell, formulate and choose products. Curriculum first, format second.",
  },
  {
    id: 2,
    label: "Applied AI & Innovation",
    stage: "Research",
    note: "Small, useful tools rather than demos: language and retrieval work applied to product knowledge.",
  },
  {
    id: 3,
    label: "Independent Publishing",
    stage: "Next title",
    note: "A second reference volume, following the same plain-language method as the dictionary.",
  },
  {
    id: 4,
    label: "Routine design",
    stage: "Exploratory",
    note: "How people actually build a routine, and what a tool would have to do to respect that.",
  },
];

const Studio = () => (
  <section name="rnd" className="w-full bg-white py-16 md:py-24">
    <div className="mx-auto flex max-w-screen-2xl flex-col px-6 md:px-10">
      <SectionHeading
        eyebrow="Research & development"
        title="What the studio is working on next."
        lead="Emerging ideas, described honestly and kept deliberately incomplete."
      />

      <div className="mt-10 grid w-full grid-cols-1 gap-x-14 gap-y-10 lg:grid-cols-12">
        <ul className="flex flex-col border-t border-line lg:col-span-8">
          {tracks.map(({ id, label, stage, note }) => (
            <li
              key={id}
              className="flex flex-col gap-2 border-b border-line py-6 sm:flex-row sm:items-baseline sm:justify-between sm:gap-8"
            >
              <span className="flex flex-col gap-2">
                <span className="font-serif text-2xl font-medium text-ink">
                  {label}
                </span>
                <span className="max-w-xl font-sans text-sm leading-relaxed text-muted">
                  {note}
                </span>
              </span>
              <span className="shrink-0 font-sans text-[10px] font-semibold uppercase tracking-[0.2em] text-burgundy">
                {stage}
              </span>
            </li>
          ))}
        </ul>

        <aside className="lg:col-span-4">
          <div className="border border-line p-6">
            <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.2em] text-muted">
              A note on discretion
            </p>
            <p className="mt-3 font-sans text-sm leading-relaxed text-ink/80">
              These are directions, not commitments. Specific products, partners
              and timelines stay private until they are ready to be shown, which
              is usually the point at which they are worth showing.
            </p>
            <a
              href="#contact"
              className="mt-5 inline-flex items-center gap-2 font-sans text-[11px] font-bold uppercase tracking-[0.18em] text-burgundy underline-offset-4 hover:underline"
            >
              Discuss a direction
              <span aria-hidden="true">&rarr;</span>
            </a>
          </div>
        </aside>
      </div>
    </div>
  </section>
);

export default Studio;

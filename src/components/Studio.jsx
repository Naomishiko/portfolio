import React from "react";

const hints = [
  { id: 1, label: "Beauty education", stage: "In development" },
  { id: 2, label: "Applied AI & Innovation", stage: "Research" },
  { id: 3, label: "Independent Publishing", stage: "Next title" },
];

const Studio = () => (
  <section name="studio-notes" className="w-full bg-white py-14 md:py-16">
    <div className="mx-auto flex max-w-screen-2xl flex-col px-6 md:px-10">
      <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.32em] text-gold-600">
        In the studio
      </p>
      <p className="mt-3 max-w-2xl font-sans text-base leading-relaxed text-muted">
        Work that is still taking shape. Details stay private until it is ready,
        which is usually the point.
      </p>
      <ul className="mt-6 grid w-full grid-cols-1 gap-4 sm:grid-cols-3">
        {hints.map(({ id, label, stage }) => (
          <li
            key={id}
            className="flex items-baseline justify-between gap-4 border border-line px-5 py-4"
          >
            <span className="font-serif text-xl font-medium text-ink">
              {label}
            </span>
            <span className="font-sans text-[10px] font-semibold uppercase tracking-[0.18em] text-burgundy">
              {stage}
            </span>
          </li>
        ))}
      </ul>
    </div>
  </section>
);

export default Studio;

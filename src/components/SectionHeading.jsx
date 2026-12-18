import React from "react";
import { useReveal } from "../lib/useReveal";

const SectionHeading = ({ eyebrow, title, lead, children }) => {
  const [ref, shown] = useReveal();

  return (
    <div
      ref={ref}
      className={`flex w-full flex-col transition-all duration-700 ease-out ${
        shown ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"
      }`}
    >
      <p className="font-sans text-[11px] font-bold uppercase tracking-[0.24em] text-clay">
        {eyebrow}
      </p>
      <h2 className="mt-3 max-w-4xl font-serif text-5xl font-semibold leading-[1.05] tracking-tight text-ink sm:text-5xl md:text-6xl">
        {title}
      </h2>
      <div className="mt-6 h-px w-full bg-ink" />
      {lead ? (
        <p className="mt-6 max-w-2xl font-sans text-sm font-medium uppercase tracking-[0.18em] text-muted">
          {lead}
        </p>
      ) : null}
      {children}
    </div>
  );
};

export default SectionHeading;

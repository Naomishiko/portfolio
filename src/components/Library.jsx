import React from "react";
import SectionHeading from "./SectionHeading";
import { BOOK_URL } from "./Portfolio";

const resources = [
  {
    id: 1,
    title: "The Beauty Product Dictionary",
    format: "Paperback \u00b7 152 pages",
    status: "Available",
    href: BOOK_URL,
    cta: "Lulu",
  },
  {
    id: 2,
    title: "The Beauty Essentials Collection",
    format: "Digital bundle \u00b7 printable \u00b7 $24.00",
    status: "Available",
    href: "#collection",
    cta: "Details",
  },
  {
    id: 3,
    title: "Ingredient glossary",
    format: "Reference \u00b7 digital",
    status: "In production",
  },
  {
    id: 4,
    title: "Routine templates",
    format: "Worksheets \u00b7 printable",
    status: "In production",
  },
  {
    id: 5,
    title: "Kids Play Club song sheets",
    format: "Printables \u00b7 activity",
    status: "Planned",
  },
];

const Library = () => (
  <section name="library" className="w-full bg-white py-16 md:py-24">
    <div className="mx-auto flex max-w-screen-2xl flex-col px-6 md:px-10">
      <SectionHeading
        eyebrow="Digital library"
        title="Educational resources and publications."
        lead="A growing shelf of references, worksheets and printable material."
      />

      <ul className="mt-10 flex w-full flex-col border-t border-line">
        {resources.map(({ id, title, format, status, href, cta }) => (
          <li
            key={id}
            className="flex flex-col gap-3 border-b border-line py-5 sm:flex-row sm:items-center sm:justify-between sm:gap-8"
          >
            <span className="flex flex-col gap-1">
              <span className="font-serif text-xl font-medium text-ink">
                {title}
              </span>
              <span className="font-sans text-[11px] uppercase tracking-[0.18em] text-muted">
                {format}
              </span>
            </span>
            <span className="flex items-center gap-5">
              <span
                className={`font-sans text-[10px] font-semibold uppercase tracking-[0.2em] ${
                  status === "Available" ? "text-burgundy" : "text-muted"
                }`}
              >
                {status}
              </span>
              {href ? (
                <a
                  href={href}
                  {...(href.startsWith("#")
                    ? {}
                    : { target: "_blank", rel: "noreferrer" })}
                  className="font-sans text-[11px] font-bold uppercase tracking-[0.18em] text-ink underline-offset-4 hover:text-burgundy hover:underline"
                >
                  {cta}
                  <span aria-hidden="true"> &rarr;</span>
                </a>
              ) : null}
            </span>
          </li>
        ))}
      </ul>
    </div>
  </section>
);

export default Library;

import React from "react";
import SectionHeading from "./SectionHeading";
import { EMAIL } from "../lib/site";

const engagements = [
  {
    id: 1,
    title: "Brand identity & web",
    body: "Identity systems, art direction and the site that carries them. Built to look considered in year three, not just on launch day.",
    best: "Beauty brands, studios, founders",
  },
  {
    id: 2,
    title: "Product & content",
    body: "Small, complete digital products and the editorial or educational content that makes them worth using.",
    best: "Publishers, educators, product teams",
  },
  {
    id: 3,
    title: "Publishing collaborations",
    body: "Co-authored guides, forewords, reference material and licensed content, written to the studio's plain-language standard.",
    best: "Retailers, suppliers, media",
  },
];

const steps = [
  { id: 1, k: "01", v: "Send a short brief through the inquiry form." },
  { id: 2, k: "02", v: "Scope, timeline and a fixed quote within a week." },
  { id: 3, k: "03", v: "Work in the open, delivered in stages you can react to." },
];

const Partners = () => (
  <section name="partners" className="w-full bg-cream py-16 md:py-24">
    <div className="mx-auto flex max-w-screen-2xl flex-col px-6 md:px-10">
      <SectionHeading
        eyebrow="Brand partnerships"
        title="Professional collaboration, done properly."
        lead="A small number of engagements at a time, chosen for fit rather than volume."
      />

      <div className="mt-10 grid w-full grid-cols-1 gap-px border-t border-line md:grid-cols-3">
        {engagements.map(({ id, title, body, best }) => (
          <article
            key={id}
            className="flex flex-col justify-between gap-6 border-b border-line py-7 md:border-r md:pr-8 md:last:border-r-0"
          >
            <div>
              <h3 className="font-serif text-2xl font-medium leading-snug text-ink">
                {title}
              </h3>
              <p className="mt-3 font-sans text-sm leading-relaxed text-muted">
                {body}
              </p>
            </div>
            <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.18em] text-clay">
              {best}
            </p>
          </article>
        ))}
      </div>

      <div className="mt-10 flex flex-col gap-8 border-t border-line pt-8 lg:flex-row lg:items-end lg:justify-between">
        <dl className="grid w-full max-w-2xl grid-cols-1 gap-6 sm:grid-cols-3">
          {steps.map(({ id, k, v }) => (
            <div key={id} className="flex flex-col gap-2">
              <dt className="font-serif text-3xl font-medium text-gold-400">
                {k}
              </dt>
              <dd className="font-sans text-sm leading-relaxed text-ink/80">
                {v}
              </dd>
            </div>
          ))}
        </dl>

        <div className="flex flex-col gap-3">
          <a href="#contact" className="book-cta w-fit">
            Start an inquiry
            <span aria-hidden="true">&rarr;</span>
          </a>
          <a
            href={`mailto:${EMAIL}`}
            className="font-sans text-sm text-muted underline-offset-4 hover:text-burgundy hover:underline"
          >
            {EMAIL}
          </a>
        </div>
      </div>
    </div>
  </section>
);

export default Partners;

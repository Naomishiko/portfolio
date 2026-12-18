import React from "react";
import SectionHeading from "./SectionHeading";
import { EMAIL } from "../lib/site";

const bio = [
  "Naomi Shiko is an entrepreneur and the founder of Naomi Studio, an independent studio working across beauty, technology and innovation. She writes and publishes educational resources for people who choose, sell and formulate beauty products; builds small, complete digital products; and produces children's learning content through Kids Play Club.",
  "Her first book, The Beauty Product Dictionary, is a plain-language reference of more than one hundred and fifty pages, written to replace marketing vocabulary with definitions a reader can act on. She works independently by choice, which keeps the pace of the work and the price of the books within her own control.",
];

const boilerplate =
  "Naomi Studio is an independent studio founded by Naomi Shiko, working across beauty education, publishing and applied technology. Its work includes The Beauty Product Dictionary, the Kids Play Club children's channel, and a portfolio of web applications.";

const facts = [
  { id: 1, k: "Founded", v: "Naomi Studio, independent" },
  { id: 2, k: "Focus", v: "Beauty, technology, publishing" },
  { id: 3, k: "First title", v: "The Beauty Product Dictionary" },
  { id: 4, k: "Based", v: "Remote, working worldwide" },
];

const assets = [
  {
    id: 1,
    label: "Studio logo",
    meta: "PNG, transparent",
    href: "naomistudio-logo.png",
    download: true,
  },
  {
    id: 2,
    label: "Social card",
    meta: "JPG, 1200 \u00d7 630",
    href: "og-image.jpg",
    download: true,
  },
  {
    id: 3,
    label: "Monogram",
    meta: "SVG, scalable",
    href: "favicon.svg",
    download: true,
  },
  {
    id: 4,
    label: "Founder CV",
    meta: "PDF",
    href: "resume.pdf",
    download: true,
  },
];

const palette = [
  { id: 1, name: "Ivory", hex: "#F6EFE9" },
  { id: 2, name: "Burgundy", hex: "#72243D" },
  { id: 3, name: "Gold", hex: "#B69B72" },
  { id: 4, name: "Ink", hex: "#242424" },
];

const Press = () => (
  <section name="press" className="w-full bg-white py-16 md:py-24">
    <div className="mx-auto flex max-w-screen-2xl flex-col px-6 md:px-10">
      <SectionHeading
        eyebrow="Press & media"
        title="Biography, photographs and brand assets."
        lead="Everything needed to write about the studio accurately."
      />

      <div className="mt-10 grid w-full grid-cols-1 gap-x-14 gap-y-12 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <div className="space-y-4 font-sans text-base leading-relaxed text-ink/85 md:text-lg">
            {bio.map((paragraph) => (
              <p key={paragraph.slice(0, 24)}>{paragraph}</p>
            ))}
          </div>

          <div className="mt-8 border-l-2 border-gold-400 pl-5">
            <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.2em] text-muted">
              Boilerplate, use as written
            </p>
            <p className="mt-2 font-sans text-sm leading-relaxed text-ink/80">
              {boilerplate}
            </p>
          </div>

          <dl className="mt-8 grid grid-cols-1 gap-x-8 border-t border-line sm:grid-cols-2">
            {facts.map(({ id, k, v }) => (
              <div
                key={id}
                className="flex items-baseline justify-between gap-6 border-b border-line py-3"
              >
                <dt className="font-sans text-[10px] font-semibold uppercase tracking-[0.2em] text-muted">
                  {k}
                </dt>
                <dd className="font-sans text-sm font-medium text-ink">{v}</dd>
              </div>
            ))}
          </dl>
        </div>

        <aside className="flex flex-col gap-8 lg:col-span-5">
          <div>
            <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.2em] text-muted">
              Download
            </p>
            <ul className="mt-3 flex flex-col border-t border-line">
              {assets.map(({ id, label, meta, href, download }) => (
                <li key={id} className="border-b border-line">
                  <a
                    href={href}
                    {...(download ? { download: "" } : {})}
                    className="flex items-baseline justify-between gap-4 py-3 hover:text-burgundy"
                  >
                    <span className="font-sans text-sm font-medium text-ink">
                      {label}
                    </span>
                    <span className="font-sans text-[10px] uppercase tracking-[0.18em] text-muted">
                      {meta}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.2em] text-muted">
              Palette
            </p>
            <ul className="mt-3 grid grid-cols-2 gap-3">
              {palette.map(({ id, name, hex }) => (
                <li key={id} className="flex items-center gap-3">
                  <span
                    aria-hidden="true"
                    className="h-8 w-8 shrink-0 border border-line"
                    style={{ backgroundColor: hex }}
                  />
                  <span className="flex flex-col">
                    <span className="font-sans text-xs font-medium text-ink">
                      {name}
                    </span>
                    <span className="font-sans text-[10px] uppercase tracking-[0.14em] text-muted">
                      {hex}
                    </span>
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="border border-line p-5">
            <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.2em] text-muted">
              Portraits & interviews
            </p>
            <p className="mt-2 font-sans text-sm leading-relaxed text-ink/80">
              High-resolution photographs and comment are available on request.
            </p>
            <a
              href={`mailto:${EMAIL}?subject=Press%20request`}
              className="mt-3 inline-block font-sans text-sm font-medium text-burgundy underline-offset-4 hover:underline"
            >
              {EMAIL}
            </a>
          </div>
        </aside>
      </div>
    </div>
  </section>
);

export default Press;

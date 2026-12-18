import React from "react";
import { EMAIL, COLLECTION_URL } from "../lib/site";

const included = ["Planners", "Journals", "Trackers", "Educational resources"];

const terms = ["Instant digital download", "Print at home", "Personal use"];

const Collection = () => {
  const checkout =
    COLLECTION_URL ||
    `mailto:${EMAIL}?subject=${encodeURIComponent(
      "Order: The Beauty Essentials Collection"
    )}`;

  return (
    <section name="collection" className="w-full bg-espresso py-16 text-ivory md:py-24">
      <div className="mx-auto flex max-w-screen-2xl flex-col px-6 md:px-10">
        <div className="grid w-full grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <p className="font-sans text-[11px] font-bold uppercase tracking-[0.24em] text-gold-300">
              New from the studio
            </p>
            <h2 className="mt-4 font-serif text-5xl font-medium leading-[1.02] tracking-tight sm:text-5xl md:text-6xl">
              The Beauty Essentials Collection
            </h2>
            <p className="mt-4 font-sans text-[11px] font-semibold uppercase tracking-[0.24em] text-ivory/60">
              By Naomi Studio
            </p>
            <div className="mt-6 h-px w-full bg-ivory/20" />

            <p className="mt-6 max-w-xl font-sans text-base leading-relaxed text-ivory/85 md:text-lg">
              Elevate your skincare journey with a thoughtfully designed
              collection of planners, journals, trackers and educational
              resources.
            </p>
            <p className="mt-4 max-w-xl font-sans text-base leading-relaxed text-ivory/85 md:text-lg">
              Created to help you understand your skin, organize your routine,
              manage your beauty spending and make more informed skincare
              choices.
            </p>

            <p className="mt-8 font-serif text-3xl font-medium italic leading-snug text-gold-300 md:text-4xl">
              Understand. Organize. Glow.
            </p>

            <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2">
              {included.map((item) => (
                <li
                  key={item}
                  className="font-sans text-[10px] font-semibold uppercase tracking-[0.2em] text-ivory/55"
                >
                  {item}
                </li>
              ))}
            </ul>

            <div className="mt-10 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="font-serif text-4xl font-medium leading-none">
                  $24.99
                </p>
                <ul className="mt-3 flex flex-col gap-1">
                  {terms.map((term) => (
                    <li
                      key={term}
                      className="font-sans text-[11px] uppercase tracking-[0.16em] text-ivory/60"
                    >
                      {term}
                    </li>
                  ))}
                </ul>
              </div>

              <a
                href={checkout}
                {...(COLLECTION_URL
                  ? { target: "_blank", rel: "noreferrer" }
                  : {})}
                className="inline-flex w-fit items-center gap-3 bg-ivory px-7 py-4 font-sans text-[11px] font-bold uppercase tracking-[0.18em] text-espresso transition-colors duration-300 hover:bg-gold-300"
              >
                Buy now
                <span aria-hidden="true">&rarr;</span>
              </a>
              {COLLECTION_URL ? (
                <p className="mt-3 font-sans text-[10px] uppercase tracking-[0.18em] text-ivory/45">
                  Secure checkout and instant delivery by Payhip
                </p>
              ) : null}
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative flex aspect-[3/4] w-full flex-col justify-between overflow-hidden border border-gold-400/40 bg-burgundy p-8 md:p-10">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-3 border border-gold-300/25"
              />
              <div className="relative">
                <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.26em] text-gold-300">
                  Naomi Studio
                </p>
                <p className="mt-6 font-serif text-3xl font-medium leading-[1.1] tracking-tight text-ivory md:text-4xl">
                  The Beauty Essentials Collection
                </p>
              </div>

              <div className="relative flex flex-1 items-center justify-center">
                <p className="text-center font-sans text-[10px] font-semibold uppercase leading-loose tracking-[0.3em] text-ivory/45">
                  Planners
                  <span className="mx-3 text-gold-300/60">&middot;</span>
                  Journals
                  <span className="mx-3 text-gold-300/60">&middot;</span>
                  Trackers
                </p>
              </div>

              <div className="relative">
                <div className="mb-5 h-px w-12 bg-gold-300" />
                <p className="font-serif text-lg italic leading-snug text-ivory/85">
                  Understand. Organize. Glow.
                </p>
                <p className="mt-6 font-sans text-[10px] uppercase tracking-[0.22em] text-gold-300">
                  New files added
                </p>
                <p className="mt-1 font-sans text-[10px] font-semibold uppercase tracking-[0.22em] text-ivory/55">
                  Ultimate Skincare Bundle
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Collection;

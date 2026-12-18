import React from "react";
import { COLLECTION_URL } from "../lib/site";
import coverLarge from "../assets/collection/cover-1086.webp";
import coverSmall from "../assets/collection/cover-724.webp";

const terms = ["Instant digital download", "Print at home", "Personal use"];

const Collection = () => {
  const checkout = COLLECTION_URL || "#contact";

  return (
    <section name="collection" className="w-full bg-espresso py-16 text-ivory md:py-24">
      <div className="mx-auto flex max-w-screen-2xl flex-col px-6 md:px-10">
        <div className="grid w-full grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <p className="font-sans text-[11px] font-bold uppercase tracking-[0.24em] text-gold-300">
              New from the studio
            </p>
            <h2 className="mt-4 font-serif text-4xl font-medium leading-[1.04] tracking-tight md:text-5xl">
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
                {COLLECTION_URL ? "Buy now" : "Enquire to order"}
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
            <img
              src={coverLarge}
              srcSet={`${coverSmall} 724w, ${coverLarge} 1086w`}
              sizes="(min-width: 1024px) 40vw, 92vw"
              width={1086}
              height={1448}
              alt="Cover of The Beauty Essentials Collection by Naomi Studio, burgundy with gold lettering, listing planners, journals and trackers."
              loading="lazy"
              decoding="async"
              className="h-auto w-full shadow-[0_36px_70px_-40px_rgba(0,0,0,0.75)]"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Collection;

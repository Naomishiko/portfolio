import React from "react";
import naomishiko896 from "../assets/naomishiko-896.webp";
import naomishiko448 from "../assets/naomishiko-448.webp";
import { scrollToSection } from "../lib/scrollToSection";

const stats = [
  { id: 1, value: "6+", label: "Projects shipped" },
  { id: 2, value: "5.0", label: "Average review" },
  { id: 3, value: "1", label: "Book published" },
];

const Home = () => {
  return (
    <div
      name="home"
      className="relative w-full overflow-hidden bg-cream md:min-h-screen"
    >
      <div className="relative mx-auto flex w-full max-w-screen-2xl flex-col items-center justify-center gap-10 px-6 pb-16 pt-24 md:min-h-screen md:flex-row md:gap-20 md:px-10 md:py-0">
        <div className="flex flex-1 flex-col justify-center text-center md:text-left">
          <p className="font-sans text-[11px] font-medium uppercase tracking-[0.32em] text-gold-600">
            Beauty &middot; Technology &middot; Innovation
          </p>
          <h1 className="mt-5 font-serif text-6xl font-medium leading-[0.95] tracking-tight text-ink sm:text-7xl md:text-8xl">
            Naomi Studio.
          </h1>
          <p className="mt-6 max-w-xl font-serif text-2xl font-normal italic leading-snug text-burgundy sm:text-3xl">
            Turning ideas into possibilities.
          </p>
          <p className="mt-5 max-w-lg font-sans text-base leading-relaxed text-muted md:text-lg">
            I&apos;m Naomi Shiko, an entrepreneur exploring the intersection of
            beauty, technology, creativity and innovation. I create meaningful
            products, educational resources and digital experiences.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3 md:justify-start">
            <a
              href="#technology"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection("technology");
              }}
              className="book-cta"
            >
              Explore my work
              <span aria-hidden="true">&rarr;</span>
            </a>
            <a
              href="#about"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection("about");
              }}
              className="ghost-cta"
            >
              About me
            </a>
          </div>

          <dl className="mt-10 grid w-full max-w-md grid-cols-3 gap-4 border-t border-line pt-6">
            {stats.map(({ id, value, label }) => (
              <div key={id}>
                <dt className="sr-only">{label}</dt>
                <dd>
                  <span className="block font-sans text-2xl font-semibold tabular-nums text-ink md:text-3xl">
                    {value}
                  </span>
                  <span className="mt-1 block font-sans text-[10px] font-semibold uppercase tracking-[0.16em] text-muted">
                    {label}
                  </span>
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="flex flex-1 justify-center md:justify-end">
          <img
            src={naomishiko896}
            srcSet={`${naomishiko448} 448w, ${naomishiko896} 896w`}
            sizes="(min-width: 768px) 28rem, 100vw"
            alt="Naomi Shiko"
            width={896}
            height={770}
            decoding="async"
            className="aspect-square w-full max-w-md rounded-full object-cover object-top md:max-w-[28rem]"
          />
        </div>
      </div>
    </div>
  );
};

export default Home;

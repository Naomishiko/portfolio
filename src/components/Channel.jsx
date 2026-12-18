import React from "react";
import tile from "../assets/portfolio/kidsPlayClub.webp";
import { CHANNEL_URL } from "./Portfolio";

const contents = [
  "Counting and number songs",
  "Classic nursery rhymes",
  "Everyday routines, sung through",
  "Seasonal and holiday songs",
];

const Channel = () => {
  return (
    <div name="channel" className="w-full bg-cream py-16 md:py-24">
      <div className="mx-auto flex max-w-screen-2xl flex-col px-6 md:px-10">
        <p className="font-sans text-[11px] font-bold uppercase tracking-[0.24em] text-clay">
          YouTube
        </p>
        <h2 className="mt-3 font-serif text-5xl font-semibold leading-[1.05] tracking-tight text-ink sm:text-5xl md:text-6xl">
          Kids Play Club
        </h2>
        <div className="mt-6 h-px w-full bg-ink" />
        <p className="mt-6 font-sans text-sm font-medium uppercase tracking-[0.18em] text-muted">
          Screen time that earns its keep.
        </p>

        <div className="mt-12 grid w-full grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-14">
          <figure className="lg:col-span-5">
            <img
              src={tile}
              alt="Kids Play Club channel artwork"
              width={720}
              height={405}
              loading="lazy"
              decoding="async"
              className="w-full border border-line shadow-[0_18px_40px_-22px_rgba(95,69,15,0.75)]"
            />
          </figure>

          <div className="lg:col-span-7">
            <h3 className="font-serif text-3xl font-semibold tracking-tight text-ink sm:text-3xl">
              Nursery rhymes &amp; learning songs
            </h3>
            <p className="mt-3 font-sans text-sm font-bold uppercase tracking-[0.14em] text-clay">
              A channel of sing-along songs for toddlers
            </p>
            <p className="mt-6 font-sans text-base leading-relaxed text-ink/85 md:text-lg">
              Songs little ones learn from without noticing they are learning:
              counting, the days and routines, the nursery rhymes everyone
              already knows, and a few for the holidays. Animated, sung and kept
              short enough to hold attention.
            </p>

            <ul className="mt-6 grid grid-cols-1 gap-2 font-sans text-sm text-ink/85 sm:grid-cols-2">
              {contents.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <span aria-hidden="true" className="text-clay">
                    &#10003;
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3">
              <a
                href={CHANNEL_URL}
                target="_blank"
                rel="noreferrer"
                className="book-cta"
              >
                Watch on YouTube
                <span aria-hidden="true">&rarr;</span>
              </a>
              <p className="font-sans text-[11px] font-bold uppercase tracking-[0.18em] text-muted">
                Free to watch
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Channel;

import React, { useEffect, useRef, useState } from "react";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import lebronjamesTrivia from "../assets/portfolio/lebronjamesTrivia.jpg";
import tictac from "../assets/portfolio/tictac.jpg";
import duespy from "../assets/portfolio/duespy.jpg";
import arclane from "../assets/portfolio/arclane.jpg";
import beautyProductDictionary from "../assets/portfolio/beautyProductDictionary.jpg";
import kidsPlayClub from "../assets/portfolio/kidsPlayClub.jpg";

export const CHANNEL_URL =
  "https://www.youtube.com/@kidsplayclubb";

export const BOOK_URL =
  "https://www.lulu.com/shop/naomi-shiko/the-beauty-product-dictionary/paperback/product-rm7r9jn.html";

const Stars = ({ value }) => (
  <span className="stars stars--sm" aria-label={`${value} out of 5 stars`} role="img">
    {"★".repeat(value)}
    <span className="text-line">{"★".repeat(5 - value)}</span>
  </span>
);

const DRIFT_PX_PER_MS = 0.034;

const Portfolio = () => {
  const portfolios = [
    {
      id: 6,
      src: kidsPlayClub,
      title: "kids play club",
      desc: "Nursery rhymes & learning songs",
      url: CHANNEL_URL,
      cta: "Watch",
      tag: "YouTube",
    },
    {
      id: 3,
      src: duespy,
      title: "Duespy",
      desc: "Subscription tracker",
      url: "https://www.naomistudio.tech/duespy/",
      cta: "View",
      rating: 5,
      tag: "App",
    },
    {
      id: 4,
      src: arclane,
      title: "Arclane",
      desc: "Missed-customer recovery tool",
      url: "https://www.naomistudio.tech/arclane/",
      cta: "View",
      rating: 5,
      tag: "App",
    },
    {
      id: 1,
      src: lebronjamesTrivia,
      title: "LeBron James Trivia",
      desc: "21-question trivia game",
      url: "https://www.naomistudio.tech/lebron/",
      cta: "Play",
      rating: 5,
      tag: "Game",
    },
    {
      id: 2,
      src: tictac,
      title: "Tic Tac Toe",
      desc: "Two-player tic tac toe",
      url: "https://www.naomistudio.tech/tictac/",
      cta: "Play",
      rating: 4,
      tag: "Game",
    },
    {
      id: 5,
      src: beautyProductDictionary,
      title: "The Beauty Product Dictionary",
      desc: "Skincare reference guide",
      url: BOOK_URL,
      cta: "Buy",
      rating: 5,
      tag: "Book",
      fit: "contain",
    },
  ];

  const slides = portfolios;

  const trackRef = useRef(null);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const track = trackRef.current;
    if (!track || paused) return;
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;

    const first = track.children[0];
    const firstClone = track.children[slides.length];
    const loopWidth =
      first && firstClone
        ? firstClone.offsetLeft - first.offsetLeft
        : track.scrollWidth / 2;

    let frame;
    let previous = performance.now();

    const step = (now) => {
      const elapsed = now - previous;
      previous = now;
      track.scrollLeft += elapsed * DRIFT_PX_PER_MS;
      if (loopWidth > 0 && track.scrollLeft >= loopWidth) {
        track.scrollLeft -= loopWidth;
      }
      frame = requestAnimationFrame(step);
    };

    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [paused, slides.length]);

  const scrollBy = (dir) => {
    const track = trackRef.current;
    if (!track) return;
    const slide = track.querySelector(".work-slide");
    const step = slide ? slide.offsetWidth + 24 : track.clientWidth * 0.8;
    track.scrollBy({ left: dir * step, behavior: "smooth" });
  };

  return (
    <div name="website" className="w-full bg-white py-16 md:py-24">
      <div className="mx-auto flex max-w-screen-2xl flex-col px-6 md:px-10">
        <p className="font-sans text-4xl font-black uppercase tracking-tight text-clay sm:text-5xl md:text-6xl">
          Website
        </p>
        <div className="mt-6 h-px w-full bg-ink" />
        <p className="mt-6 font-sans text-sm font-bold uppercase tracking-[0.18em] text-clay">
          A few things I&apos;ve built
        </p>

        <div className="work-scene mt-10">
          <div
            className="work-track"
            ref={trackRef}
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            onFocus={() => setPaused(true)}
            onBlur={() => setPaused(false)}
            onTouchStart={() => setPaused(true)}
          >
            {[...slides, ...slides].map(({ id, src, title, desc, url, cta, rating, tag, fit }, i) => {
              const clone = i >= slides.length;
              return (
              <a
                key={`${id}-${i}`}
                href={url}
                target="_blank"
                rel="noreferrer"
                className="work-slide"
                aria-hidden={clone || undefined}
                tabIndex={clone ? -1 : undefined}
              >
                <div
                  className={`work-slide__media${
                    fit === "contain" ? " work-slide__media--contain" : ""
                  }`}
                >
                  <img src={src} alt={title} />
                  <span className="badge badge--accent absolute left-3 top-3">
                    {tag}
                  </span>
                </div>
                <div className="work-slide__body">
                  <div className="flex items-start justify-between gap-3">
                    <p className="font-sans text-lg font-bold uppercase tracking-tight text-ink">
                      {title}
                    </p>
                    {typeof rating === "number" && <Stars value={rating} />}
                  </div>
                  <p className="mt-1 font-sans text-sm font-normal text-muted">
                    {desc}
                  </p>
                  <span className="work-slide__cta">
                    {cta}
                    <span aria-hidden="true">&rarr;</span>
                  </span>
                </div>
              </a>
              );
            })}
          </div>
        </div>

        <div className="mt-6 flex items-center justify-between gap-4">
          <p className="font-sans text-[11px] font-bold uppercase tracking-[0.18em] text-muted">
            Drag or use the arrows &middot; it slides on its own
          </p>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => scrollBy(-1)}
              aria-label="Previous projects"
              className="work-nav"
            >
              <FaChevronLeft aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => scrollBy(1)}
              aria-label="Next projects"
              className="work-nav"
            >
              <FaChevronRight aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Portfolio;

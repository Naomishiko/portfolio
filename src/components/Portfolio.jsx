import React, { useEffect, useRef } from "react";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import lebronjamesTrivia from "../assets/portfolio/lebronjamesTrivia.webp";
import tictac from "../assets/portfolio/tictac.webp";
import duespy from "../assets/portfolio/duespy.webp";
import arclane from "../assets/portfolio/arclane.webp";
import beautyProductDictionary from "../assets/portfolio/beautyProductDictionary.webp";
import kidsPlayClub from "../assets/portfolio/kidsPlayClub.webp";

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

const techProjects = [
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
];

const studioProjects = [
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
];

const bookProjects = [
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

export const projects = [...techProjects, ...studioProjects, ...bookProjects];
export { techProjects, studioProjects };

const Slide = ({
  id,
  src,
  title,
  desc,
  url,
  cta,
  rating,
  tag,
  fit,
  clone,
  inGrid,
}) => (
  <a
    href={url}
    target="_blank"
    rel="noreferrer"
    className={`work-slide${inGrid ? " work-slide--grid" : ""}`}
    aria-hidden={clone || undefined}
    tabIndex={clone ? -1 : undefined}
  >
    <div
      className={`work-slide__media${
        fit === "contain" ? " work-slide__media--contain" : ""
      }`}
    >
      <img src={src} alt={title} loading="lazy" decoding="async" />
      <span className="badge badge--accent absolute left-3 top-3">{tag}</span>
    </div>
    <div className="work-slide__body">
      <div className="flex items-start justify-between gap-3">
        <h3 className="font-serif text-2xl font-semibold leading-tight tracking-tight text-ink">
          {title}
        </h3>
        {typeof rating === "number" && <Stars value={rating} />}
      </div>
      <p className="mt-1 font-sans text-sm font-normal text-muted">{desc}</p>
      <span className="work-slide__cta">
        {cta}
        <span aria-hidden="true">&rarr;</span>
      </span>
    </div>
  </a>
);

const Portfolio = ({
  id = "website",
  title = "Website",
  eyebrow = "A few things I've built",
  items = projects,
}) => {
  const slides = items;
  const drift = slides.length > 2;

  const trackRef = useRef(null);
  const pausedUntil = useRef(0);
  const hovering = useRef(false);
  const drag = useRef({ active: false, x: 0, left: 0, moved: 0 });

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const reduce = window.matchMedia?.(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const speed = reduce ? 0 : 0.034;

    const loopWidth = () => {
      const first = track.children[0];
      const firstClone = track.children[slides.length];
      return first && firstClone
        ? firstClone.offsetLeft - first.offsetLeft
        : track.scrollWidth / 2;
    };

    let frame;
    let previous = performance.now();

    const step = (now) => {
      const elapsed = Math.min(now - previous, 64);
      previous = now;

      if (speed && !hovering.current && !drag.current.active && now > pausedUntil.current) {
        track.scrollLeft += elapsed * speed;
      }

      const width = loopWidth();
      if (width > 0) {
        if (track.scrollLeft >= width) track.scrollLeft -= width;
        else if (track.scrollLeft < 0) track.scrollLeft += width;
      }

      frame = requestAnimationFrame(step);
    };

    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [slides.length]);

  const slideStep = () => {
    const track = trackRef.current;
    if (!track) return 0;
    const slide = track.querySelector(".work-slide");
    return slide ? slide.offsetWidth + 24 : track.clientWidth * 0.8;
  };

  const nudge = (dir) => {
    const track = trackRef.current;
    if (!track) return;
    pausedUntil.current = performance.now() + 4000;
    track.scrollBy({ left: dir * slideStep(), behavior: "smooth" });
  };

  const onPointerDown = (e) => {
    if (e.pointerType !== "mouse") return;
    const track = e.currentTarget;
    drag.current = { active: true, x: e.clientX, left: track.scrollLeft, moved: 0 };
  };

  const onPointerMove = (e) => {
    if (!drag.current.active) return;
    const track = e.currentTarget;
    const delta = e.clientX - drag.current.x;
    drag.current.moved = Math.max(drag.current.moved, Math.abs(delta));
    track.scrollLeft = drag.current.left - delta;
  };

  const endDrag = () => {
    if (!drag.current.active) return;
    drag.current.active = false;
    pausedUntil.current = performance.now() + 3000;
  };

  const onClickCapture = (e) => {
    if (drag.current.moved > 6) {
      e.preventDefault();
      e.stopPropagation();
      drag.current.moved = 0;
    }
  };

  return (
    <div name={id} className="w-full bg-white py-16 md:py-24">
      <div className="mx-auto flex max-w-screen-2xl flex-col px-6 md:px-10">
        <h2 className="font-serif text-5xl font-semibold leading-[1.05] tracking-tight text-ink sm:text-5xl md:text-6xl">
          {title}
        </h2>
        <div className="mt-6 h-px w-full bg-ink" />
        <p className="mt-6 font-sans text-sm font-bold uppercase tracking-[0.18em] text-clay">
          {eyebrow}
        </p>

        {drift ? (
          <>
            <div className="work-scene mt-10">
              <div
                className="work-track cursor-grab select-none active:cursor-grabbing"
                ref={trackRef}
                onMouseEnter={() => {
                  hovering.current = true;
                }}
                onMouseLeave={() => {
                  hovering.current = false;
                  endDrag();
                }}
                onPointerDown={onPointerDown}
                onPointerMove={onPointerMove}
                onPointerUp={endDrag}
                onPointerCancel={endDrag}
                onClickCapture={onClickCapture}
              >
                {[...slides, ...slides].map((item, i) => (
                  <Slide
                    key={`${item.id}-${i}`}
                    {...item}
                    clone={i >= slides.length}
                  />
                ))}
              </div>
            </div>

            <div className="mt-6 flex items-center justify-between gap-4">
              <p className="font-sans text-[11px] font-bold uppercase tracking-[0.18em] text-muted">
                Drag or use the arrows &middot; it slides on its own
              </p>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => nudge(-1)}
                  aria-label="Previous projects"
                  className="work-nav"
                >
                  <FaChevronLeft aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => nudge(1)}
                  aria-label="Next projects"
                  className="work-nav"
                >
                  <FaChevronRight aria-hidden="true" />
                </button>
              </div>
            </div>
          </>
        ) : (
          <div className="mt-10 grid w-full grid-cols-1 gap-6 sm:grid-cols-2">
            {slides.map((item) => (
              <Slide key={item.id} {...item} inGrid />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Portfolio;

import React from "react";
import cover from "../assets/portfolio/beautyProductDictionary.webp";
import { BOOK_URL } from "./Portfolio";

const contents = [
  "An extensive A–Z skincare dictionary",
  "Skincare ingredients and their benefits",
  "Product types and their purposes",
  "Morning and evening skincare routines",
  "Skincare for different skin types and concerns",
  "Beauty myths, misconceptions, and fun facts",
  "Ingredient labels and smart shopping tips",
  "Everyday skincare advice for beginners",
  "Interactive quizzes and beauty knowledge challenges",
  "Practical pages to track your skincare journey",
];

const Book = () => {
  return (
    <div name="books" className="w-full bg-white py-16 md:py-24">
      <div className="mx-auto flex max-w-screen-2xl flex-col px-6 md:px-10">
        <p className="font-sans text-[11px] font-bold uppercase tracking-[0.24em] text-clay">
          Books
        </p>
        <h2 className="mt-3 font-serif text-5xl font-semibold leading-[1.05] tracking-tight text-ink sm:text-5xl md:text-6xl">
          Publishing
        </h2>
        <div className="mt-6 h-px w-full bg-ink" />
        <p className="mt-6 font-sans text-sm font-medium uppercase tracking-[0.18em] text-muted">
          Beauty made clear. Skincare made simple.
        </p>

        <div className="mt-12 grid w-full grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-14">
          <figure className="lg:col-span-4">
            <img
              src={cover}
              alt="Cover of The Beauty Product Dictionary by Naomi Shiko"
              width={600}
              height={900}
              loading="lazy"
              decoding="async"
              className="w-full max-w-xs border border-line shadow-[0_18px_40px_-22px_rgba(95,69,15,0.75)]"
            />
          </figure>

          <div className="lg:col-span-8">
            <h3 className="font-serif text-3xl font-semibold tracking-tight text-ink sm:text-3xl">
              The Beauty Product Dictionary
            </h3>
            <p className="mt-2 font-sans text-[10px] font-bold uppercase tracking-[0.2em] text-muted">
              The Beauty Knowledge Collection &middot; Book one
            </p>
            <p className="mt-3 font-sans text-sm font-bold uppercase tracking-[0.14em] text-clay">
              The complete guide to skincare ingredients, products, routines &amp;
              beauty terminology
            </p>
            <p className="mt-6 font-sans text-base leading-relaxed text-ink/85 md:text-lg">
              The beauty aisle can feel overwhelming. From hyaluronic acid and retinol
              to cleansers, serums, and sunscreen, skincare comes with a language of its
              own.
            </p>
            <p className="mt-4 font-sans text-base leading-relaxed text-ink/85 md:text-lg">
              The Beauty Product Dictionary makes skincare easier to understand, whether
              you&apos;re a complete beginner or a passionate beauty enthusiast.
            </p>

            <p className="mt-8 font-sans text-sm font-bold uppercase tracking-[0.18em] text-clay">
              Inside, you&apos;ll discover:
            </p>
            <ul className="mt-4 font-sans text-sm text-ink/85 sm:columns-2 sm:gap-x-10">
              {contents.map((item) => (
                <li
                  key={item}
                  className="mb-2 flex break-inside-avoid items-start gap-2"
                >
                  <span aria-hidden="true" className="text-clay">
                    &#10003;
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <p className="mt-8 font-sans text-base leading-relaxed text-ink/85 md:text-lg">
              Build your beauty knowledge, shop with confidence, and make more informed
              skincare choices.
            </p>
            <p className="mt-6 font-sans text-lg font-black uppercase tracking-[0.2em] text-clay">
              Understand. Choose. Care.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3">
              <a
                href={BOOK_URL}
                target="_blank"
                rel="noreferrer"
                className="book-cta"
              >
                Buy on Lulu
                <span aria-hidden="true">&rarr;</span>
              </a>
              <a
                href={BOOK_URL}
                target="_blank"
                rel="noreferrer"
                className="ghost-cta"
              >
                Look inside
              </a>
              <p className="font-sans text-[11px] font-bold uppercase tracking-[0.18em] text-muted">
                152 pages &middot; Paperback &middot; $16.99
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Book;

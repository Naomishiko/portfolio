import React, { useState } from "react";
import SectionHeading from "./SectionHeading";

const notes = [
  {
    id: 1,
    date: "December",
    title: "Why I publish independently",
    standfirst:
      "Control over the pace of a book matters more than the prestige of a publisher.",
    body: [
      "A traditional publisher would have given the dictionary a season, a cover I did not choose and a schedule set by a catalogue. Independent publishing gave me the opposite: I could rewrite a definition the week I learned something better, and I could price the book so that a student could afford it.",
      "The trade-off is that nothing happens unless I make it happen. Editing, layout, proofing, the listing, the shipping questions from readers — all of it is mine. That is the honest version of independence, and it suits the way I work.",
    ],
  },
  {
    id: 2,
    date: "November",
    title: "What a product dictionary is for",
    standfirst:
      "Clarity is a feature. Marketing language is not a substitute for a definition.",
    body: [
      "Most beauty vocabulary arrives as advertising. A word is introduced to sell a feeling, then repeated until it means nothing precise. The dictionary exists to give those words back their edges: what an ingredient is, what it does, what it does not do, and who it was studied on.",
      "The test I apply to every entry is simple. Could someone read it once and make a better decision at a shelf or a checkout? If the answer is no, the entry is not finished.",
    ],
  },
  {
    id: 3,
    date: "October",
    title: "Designing for the first thirty seconds",
    standfirst:
      "Every product is judged before anyone has read a word. That is a design problem, not a copy problem.",
    body: [
      "A page has to answer three questions before a visitor decides to stay: whose is this, what is it for, and what should I do next. The hero carries the first two, the first screen of content carries the third.",
      "This is why the studio site leads with a name and a single line rather than a paragraph about me. The paragraph is here, one section down, for the reader who has already decided to care.",
    ],
  },
];

const Notes = () => {
  const [open, setOpen] = useState(notes[0].id);

  return (
    <section name="notes" className="w-full bg-cream py-16 md:py-24">
      <div className="mx-auto flex max-w-screen-2xl flex-col px-6 md:px-10">
        <SectionHeading
          eyebrow="Studio notes"
          title="Founder insights and original perspectives."
          lead="Written between projects, kept short on purpose."
        />

        <ul className="mt-10 flex w-full flex-col border-t border-line">
          {notes.map(({ id, date, title, standfirst, body }) => {
            const isOpen = open === id;
            return (
              <li key={id} className="border-b border-line">
                <h3>
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? null : id)}
                    aria-expanded={isOpen}
                    aria-controls={`note-${id}`}
                    className="flex w-full items-start justify-between gap-8 py-6 text-left"
                  >
                    <span className="flex flex-col gap-2">
                      <span className="font-sans text-[10px] font-semibold uppercase tracking-[0.2em] text-muted">
                        {date}
                      </span>
                      <span className="font-serif text-2xl font-medium leading-snug text-ink md:text-3xl">
                        {title}
                      </span>
                      <span className="max-w-xl font-sans text-sm leading-relaxed text-muted">
                        {standfirst}
                      </span>
                    </span>
                    <span
                      aria-hidden="true"
                      className="mt-1 shrink-0 font-serif text-2xl leading-none text-burgundy"
                    >
                      {isOpen ? "\u2212" : "+"}
                    </span>
                  </button>
                </h3>
                <div
                  id={`note-${id}`}
                  hidden={!isOpen}
                  className="max-w-2xl space-y-4 pb-8 font-sans text-base leading-relaxed text-ink/85"
                >
                  {body.map((paragraph) => (
                    <p key={paragraph.slice(0, 24)}>{paragraph}</p>
                  ))}
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
};

export default Notes;

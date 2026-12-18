import React from "react";
import SectionHeading from "./SectionHeading";

const bio = [
  "Naomi Shiko is an entrepreneur and the founder of Naomi Studio, an independent studio working across beauty, technology and innovation. She writes and publishes educational resources for people who choose, sell and formulate beauty products; builds small, complete digital products; and produces children's learning content through Kids Play Club.",
  "Her first book, The Beauty Product Dictionary, is a plain-language reference of more than one hundred and fifty pages, written to replace marketing vocabulary with definitions a reader can act on. She works independently by choice, which keeps the pace of the work and the price of the books within her own control.",
];

const Press = () => (
  <section name="press" className="w-full bg-white py-16 md:py-24">
    <div className="mx-auto flex max-w-screen-2xl flex-col px-6 md:px-10">
      <SectionHeading
        eyebrow="Press & media"
        title="Biography, background and press enquiries."
        lead="Everything needed to write about the studio accurately."
      />

      <div className="mt-10 max-w-3xl space-y-4 font-sans text-base leading-relaxed text-ink/85 md:text-lg">
        {bio.map((paragraph) => (
          <p key={paragraph.slice(0, 24)}>{paragraph}</p>
        ))}
      </div>
    </div>
  </section>
);

export default Press;

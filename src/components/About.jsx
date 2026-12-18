import React from "react";
import { scrollToSection } from "../lib/scrollToSection";

const facts = [
  { id: 1, k: "Based in", v: "Remote" },
  { id: 2, k: "Focus", v: "Beauty & Technology" },
  { id: 3, k: "Toolkit", v: "Canva, Notion" },
  { id: 4, k: "Availability", v: "Open" },
];

const About = () => {
  return (
    <div name="about" className="w-full bg-white py-16 md:py-24">
      <div className="mx-auto flex max-w-screen-2xl flex-col px-6 md:px-10">
        <h2 className="font-serif text-5xl font-semibold leading-[1.05] tracking-tight text-ink sm:text-5xl md:text-6xl">
          The Founder
        </h2>
        <div className="mt-6 h-px w-full bg-ink" />

        <div className="mt-10 grid w-full grid-cols-1 gap-12 lg:grid-cols-3">
          <div className="space-y-6 font-sans text-base leading-relaxed text-ink/85 md:text-lg lg:col-span-2">
            <p>
              I&apos;m Naomi Shiko, an entrepreneur exploring the intersection of
              beauty, technology, creativity and innovation. I create meaningful
              products, educational resources and digital experiences.
            </p>
            <p>
              The projects here began as sketches, and I&apos;ve learned enough along
              the way to make what I picture instead of handing it off. That&apos;s the
              part I love most: an idea becoming something real that other people can
              pick up and use.
            </p>
            <p>
              I&apos;m always learning something new &mdash; a tool, a better way to
              explain a thing, a cleaner layout. Have an idea of your own? I&apos;d
              love to help bring it to life.
            </p>
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection("contact");
              }}
              className="inline-flex items-center gap-2 font-sans text-[11px] font-semibold uppercase tracking-[0.22em] text-burgundy transition-colors hover:text-gold-600"
            >
              Start a conversation
              <span aria-hidden="true">&rarr;</span>
            </a>
          </div>

          <dl className="h-fit border border-line bg-cream p-6">
            {facts.map(({ id, k, v }, i) => (
              <div
                key={id}
                className={`flex items-center justify-between py-3 ${
                  i > 0 ? "border-t border-line" : ""
                }`}
              >
                <dt className="font-sans text-[10px] font-bold uppercase tracking-[0.18em] text-muted">
                  {k}
                </dt>
                <dd className="font-sans text-sm font-bold uppercase tracking-[0.1em] text-ink">
                  {v}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </div>
  );
};

export default About;

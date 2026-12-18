import React from "react";

const facts = [
  { id: 1, k: "Based in", v: "Remote" },
  { id: 2, k: "Focus", v: "Writing & Design" },
  { id: 3, k: "Toolkit", v: "Canva, Notion" },
  { id: 4, k: "Availability", v: "Open" },
];

const About = () => {
  return (
    <div name="about" className="w-full bg-white py-16 md:py-24">
      <div className="mx-auto flex max-w-screen-2xl flex-col px-6 md:px-10">
        <h2 className="font-sans text-4xl font-black uppercase tracking-tight text-clay sm:text-5xl md:text-6xl">
          The Founder
        </h2>
        <div className="mt-6 h-px w-full bg-ink" />

        <div className="mt-10 grid w-full grid-cols-1 gap-12 lg:grid-cols-3">
          <div className="space-y-6 font-sans text-base leading-relaxed text-ink/85 md:text-lg lg:col-span-2">
            <p>
              Hi, I&apos;m Naomi &mdash; an entrepreneur building across beauty,
              technology and creativity.
            </p>
            <p>
              I make things: a skincare reference book, sing-along songs for
              toddlers, subscription and customer-recovery tools, brand marks and
              the occasional website. Different mediums, same instinct &mdash; I want
              whatever I make to feel considered, warm, and easy to spend time with.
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

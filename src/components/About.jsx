import React from "react";

const facts = [
  { id: 1, k: "Based in", v: "Remote" },
  { id: 2, k: "Focus", v: "Web & Brand" },
  { id: 3, k: "Stack", v: "React, Node" },
  { id: 4, k: "Availability", v: "Open" },
];

const About = () => {
  return (
    <div name="about" className="w-full bg-white py-16 md:py-24">
      <div className="mx-auto flex max-w-screen-2xl flex-col px-6 md:px-10">
        <p className="font-sans text-4xl font-black uppercase tracking-tight text-clay sm:text-5xl md:text-6xl">
          About Me
        </p>
        <div className="mt-6 h-px w-full bg-ink" />

        <div className="mt-10 grid w-full grid-cols-1 gap-12 lg:grid-cols-3">
          <div className="space-y-6 font-sans text-base leading-relaxed text-ink/85 md:text-lg lg:col-span-2">
            <p>Hi, I&apos;m Naomi, a creative developer and designer.</p>
            <p>
              I build websites that feel as good as they look, from the first pixel
              to the final interaction. I care about the details: the spacing, the
              motion, the small moments that make a page feel alive. And I care
              about the people using what I make, so every decision starts with them.
            </p>
            <p>
              I love where design and code meet: where a sketch becomes a layout, a
              layout becomes an interface, and an interface becomes something people
              genuinely enjoy using. Whether it&apos;s a clean landing page, a playful
              game, or a brand&apos;s visual identity, I bring the same energy and care
              to every project.
            </p>
            <p>
              I&apos;m always learning something new: a framework, a tool, a better way
              to solve a problem. I&apos;m happiest when an idea turns into
              something real. Have an idea? I&apos;d love to help bring it to life.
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

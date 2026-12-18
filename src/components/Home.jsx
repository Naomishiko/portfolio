import React from "react";
import naomishiko from "../assets/naomishiko.png";

const stats = [
  { id: 1, value: "6+", label: "Projects shipped" },
  { id: 2, value: "5.0", label: "Average review" },
  { id: 3, value: "100%", label: "Client satisfaction" },
];

const Home = () => {
  return (
    <div
      name="home"
      className="relative w-full overflow-hidden bg-cream md:min-h-screen"
    >
      <div className="relative mx-auto flex w-full max-w-screen-2xl flex-col items-center justify-center gap-10 px-6 pb-16 pt-24 md:min-h-screen md:flex-row md:gap-20 md:px-10 md:py-0">
        <div className="flex flex-1 flex-col justify-center text-center md:text-left">
          <p className="font-sans text-[15.94px] font-bold uppercase tracking-[0.12em] text-clay sm:tracking-[0.24em]">
            Creative Developer &amp; Designer
          </p>
          <p className="mt-4 font-sans text-4xl font-black uppercase leading-[1.02] tracking-tight text-ink sm:text-5xl md:text-6xl">
            Hello, I&apos;m Naomi
          </p>
          <p className="mt-6 max-w-xl font-sans text-xl font-bold uppercase leading-[1.1] tracking-tight text-ink sm:text-2xl md:text-3xl">
            Design, code, and a little sparkle.
          </p>
          <p className="mt-5 max-w-lg font-sans text-base leading-relaxed text-muted md:text-lg">
            I build websites and brand marks that feel considered from the first
            pixel to the final interaction.
          </p>

          <dl className="mt-10 grid w-full max-w-md grid-cols-3 gap-4 border-t border-line pt-6">
            {stats.map(({ id, value, label }) => (
              <div key={id}>
                <dt className="sr-only">{label}</dt>
                <dd>
                  <span className="block font-sans text-2xl font-black text-ink md:text-3xl">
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
            src={naomishiko}
            alt="Naomi"
            className="aspect-square w-full max-w-md rounded-full object-cover object-top md:max-w-[28rem]"
          />
        </div>
      </div>
    </div>
  );
};

export default Home;

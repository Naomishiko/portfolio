import React from "react";
import {
  SiCanva,
  SiCss3,
  SiDjango,
  SiExpress,
  SiGithub,
  SiHtml5,
  SiJavascript,
  SiMongodb,
  SiNodedotjs,
  SiNotion,
  SiPython,
  SiReact,
  SiVisualstudiocode,
} from "react-icons/si";

const Experience = () => {
  const techs = [
    { id: 1, Icon: SiGithub, title: "GitHub", color: "#181717" },
    { id: 2, Icon: SiHtml5, title: "HTML", color: "#E34F26" },
    { id: 3, Icon: SiCss3, title: "CSS", color: "#1572B6" },
    { id: 4, Icon: SiJavascript, title: "JavaScript", color: "#F7DF1E" },
    { id: 5, Icon: SiMongodb, title: "MongoDB", color: "#47A248" },
    { id: 6, Icon: SiNodedotjs, title: "Node", color: "#5FA04E" },
    { id: 7, Icon: SiVisualstudiocode, title: "VSCode", color: "#007ACC" },
    { id: 8, Icon: SiCanva, title: "Canva", color: "#00C4CC" },
    { id: 9, Icon: SiReact, title: "React", color: "#61DAFB" },
    { id: 10, Icon: SiPython, title: "Python", color: "#3776AB" },
    { id: 11, Icon: SiDjango, title: "Django", color: "#092E20" },
    { id: 12, Icon: SiExpress, title: "Express", color: "#000000" },
    { id: 13, Icon: SiNotion, title: "Notion", color: "#000000" },
  ];

  const skills = [
    "Responsive design",
    "Design systems",
    "Accessibility",
    "Motion & interaction",
    "Brand identity",
    "Performance",
  ];

  return (
    <div name="toolkit" className="w-full bg-cream py-16 md:py-24">
      <div className="mx-auto flex max-w-screen-2xl flex-col px-6 md:px-10">
        <p className="gold-text font-sans text-[11px] font-bold uppercase tracking-[0.24em]">
          Tech stack
        </p>
        <h2 className="mt-3 font-serif text-5xl font-semibold leading-[1.05] tracking-tight text-ink sm:text-5xl md:text-6xl">
          Toolkit
        </h2>
        <div className="mt-6 h-px w-full bg-ink" />
        <p className="gold-text mt-6 font-sans text-sm font-bold uppercase tracking-[0.18em]">
          Tools and technologies I work with
        </p>

        <div className="tech-scene mt-10">
          <div className="tech-ring" style={{ "--n": techs.length }}>
            {techs.map(({ id, Icon, title, color }, i) => (
              <div key={id} className="tech-card" style={{ "--i": i }}>
                <Icon
                  size={72}
                  aria-label={title}
                  style={{ color }}
                  className="h-14 w-14 sm:h-16 sm:w-16 md:h-20 md:w-20"
                />
                <span className="tech-card-label">{title}</span>
              </div>
            ))}
          </div>
        </div>

        <ul className="mt-14 flex flex-wrap gap-3">
          {skills.map((s) => (
            <li
              key={s}
              className="border border-line bg-white px-4 py-2 font-sans text-[11px] font-bold uppercase tracking-[0.16em] text-ink"
            >
              {s}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default Experience;

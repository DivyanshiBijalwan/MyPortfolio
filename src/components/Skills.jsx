import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaGitAlt,
  FaGithub,
  FaFigma,
} from "react-icons/fa";

import { SiCanva } from "react-icons/si";

const Skills = () => {
  const skills = [
    { name: "HTML5", icon: <FaHtml5 size={45} /> },
    { name: "CSS3", icon: <FaCss3Alt size={45} /> },
    { name: "JavaScript", icon: <FaJs size={45} /> },
    { name: "React.js", icon: <FaReact size={45} /> },
    { name: "Git", icon: <FaGitAlt size={45} /> },
    { name: "GitHub", icon: <FaGithub size={45} /> },
    { name: "VS Code", icon: "💻" },
    { name: "Canva", icon: <SiCanva size={45} /> },
    { name: "Figma", icon: <FaFigma size={45} /> },
  ];

  return (
    <section
      id="skills"
      className="py-24 px-6 bg-[#FAF7FF]"
    >
      <div className="max-w-6xl mx-auto">

        <p className="text-[#8B5CF6] text-3xl italic text-center mb-3">
          My Expertise
        </p>

        <h2 className="text-5xl font-extrabold text-center text-slate-900 mb-4">
          Technical Skills
        </h2>

        <p className="text-center text-slate-500 max-w-2xl mx-auto mb-12">
          Technologies, tools, and platforms I use to build
          responsive websites and modern web applications.
        </p>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
          {skills.map((skill) => (
            <div
              key={skill.name}
              className="bg-white p-8 rounded-3xl border border-purple-100 shadow-md hover:shadow-xl hover:-translate-y-2 transition-all duration-300"
            >
              <div className="flex flex-col items-center gap-4">

                <div className="text-[#8B5CF6] text-4xl">
  {skill.icon}
</div>

                <h3 className="text-lg font-semibold text-slate-800">
                  {skill.name}
                </h3>

              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Skills;
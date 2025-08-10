import React from "react";
import "./SkillSection.css";
import {
  FaReact,
  FaHtml5,
  FaCss3Alt,
  FaNodeJs,
  FaGitAlt,
  FaGithub,
  FaBootstrap,
  FaCode, // ✅ Replacement for VS Code
} from "react-icons/fa";

import {
  SiRedux,
  SiJavascript,
  SiTailwindcss,
  SiMysql,
  SiMongodb,
  SiFirebase,
  SiMaterialdesign, // ✅ Closest alternative to Material UI
  SiExpress,
  SiNetlify,
  SiPostman,
  SiFigma,
} from "react-icons/si";

import SkillCard from "./SkillCard";

const SkillSection = () => {
  const frontendSkills = [
    { icon: <FaReact />, label: "React Js" },
    { icon: <SiRedux />, label: "Redux" },
    { icon: <FaHtml5 />, label: "HTML" },
    { icon: <FaCss3Alt />, label: "CSS" },
    { icon: <SiJavascript />, label: "JavaScript" },
    { icon: <FaBootstrap />, label: "Bootstrap" },
    { icon: <SiMaterialdesign />, label: "Material UI" },
    { icon: <SiTailwindcss />, label: "Tailwind CSS" },
  ];

  const backendSkills = [
    { icon: <FaNodeJs />, label: "Node Js" },
    { icon: <SiExpress />, label: "Express Js" },
    { icon: <SiMysql />, label: "MySQL" },
    { icon: <SiMongodb />, label: "MongoDB" },
    { icon: <SiFirebase />, label: "Firebase" },
  ];

  const otherSkills = [
    { icon: <FaGitAlt />, label: "Git" },
    { icon: <FaGithub />, label: "GitHub" },
    { icon: <SiNetlify />, label: "Netlify" },
    { icon: <FaCode />, label: "VS Code" }, // ✅ replaced
    { icon: <SiPostman />, label: "Postman" },
    { icon: <SiFigma />, label: "Figma" },
  ];

  return (
    <section
      id="skills"
      className="bg-[#0f0f1a] py-12 px-4 min-h-screen text-white"
    >
      <h2 className="text-4xl font-bold text-center mb-10">My Skills</h2>
      <div className="flex flex-col lg:flex-row justify-center items-center gap-10 flex-wrap">
        <SkillCard title="Frontend" skills={frontendSkills} />
        <SkillCard title="Backend" skills={backendSkills} />
        <SkillCard title="Others" skills={otherSkills} /> 
      </div>
    </section>
  );
};
export default SkillSection;

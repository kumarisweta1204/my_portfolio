import React from "react";
import "./SkillSection.css";

const SkillCard = ({ title, skills = [] }) => {
  return (
    <div className="skill-card">
      <h3 className="skill-title">{title}</h3>
      <div className="skill-list">
        {skills.map((skill, index) => (
          <div key={index} className="skill-item">
            <span className="skill-icon">{skill.icon}</span>
            <span>{skill.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SkillCard;

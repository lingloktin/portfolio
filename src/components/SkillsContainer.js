import React from "react";
import { TechConst } from "../constants/TechConst";
import { Col } from "react-bootstrap";

const SkillsCard = ({ text, iconUrl }) => {
  return (
    <div className="skills-item">
      <img className="skills-icon" src={iconUrl} alt={text} />
      <div className="skills-label">{text}</div>
    </div>
  );
};


export const SkillsContainer = ({ title, techKeys, animationSeq }) => {
  const techs = techKeys.map((key) => TechConst[key]).filter(Boolean);

  return (
    <Col className="skills-box" size={12} md={12} lg={6} style={{ "--animation-seq": animationSeq }}>
      <div className="skills-title">
        <p>{title}</p>
      </div>
      <div className="skills-content">
        {techs.map((tech) => (
          <SkillsCard key={tech.text} text={tech.text} iconUrl={tech.iconUrl} />
        ))}
      </div>
      <span className="animate"></span>
    </Col>
  );
};

import React from "react";
import { TechConst } from "../constants/TechConst";
import { Col } from "react-bootstrap";

const SkillsCard = ({ text, lines, iconUrl }) => {
  const labelLines = lines && lines.length ? lines : [text];

  return (
    <div className="skills-item">
      <div className="skills-icon-wrap">
        <img className="skills-icon" src={iconUrl} alt="" />
      </div>
      <div className="skills-label">
        {labelLines.map((line) => (
          <span key={line} className="skills-label-line">{line}</span>
        ))}
      </div>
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
          <SkillsCard key={tech.text} text={tech.text} lines={tech.lines} iconUrl={tech.iconUrl} />
        ))}
      </div>
      <span className="animate"></span>
    </Col>
  );
};

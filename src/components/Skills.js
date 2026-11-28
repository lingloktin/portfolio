import { Container, Row } from "react-bootstrap";
import { SkillsContainer } from "./SkillsContainer";

export const Skills = () => {
  const skillsAreaMap = [
    {
      title: "Programming Language",
      keys: ["TYPESCRIPT", "PYTHON", "JAVASCRIPT", "CSHARP"],
    },
    {
      title: "AI",
      keys: ["LLM", "RAG", "AGENTS", "MEMORY", "CURSOR", "CLAUDE_CODE"],
    },
    {
      title: "Frontend & Mobile",
      keys: ["REACTJS", "NEXTJS", "REACT_NATIVE"],
    },
    {
      title: "Backend Development",
      keys: ["NESTJS", "NODEJS", "DOTNETCORE"],
    },
    {
      title: "Database Management",
      keys: ["SQL", "MYSQL", "POSTGRES", "REDIS"],
    },
    {
      title: "Cloud & DevOps",
      keys: ["DOCKER", "GITHUB_ACTIONS", "AWS", "CLOUDFLARE"],
    },
  ];

  return (
    <section className="skills" id="skills">
      <Container>
        <div className="section-header-div">
          <h2 className="section-header">
            My <span>Skills</span>
            <span className="animate"></span>
          </h2>
        </div>
        <div className="skills-content-container">
          <Row className="skills-row">
          {skillsAreaMap.slice(0, 2).map((skill, index) => (
              <SkillsContainer
                key={skill.title}
                title={skill.title}
                techKeys={skill.keys}
                animationSeq={index + 2}
              />
            ))}
          </Row>
          <Row className="skills-row">
          {skillsAreaMap.slice(2, 4).map((skill, index) => (
              <SkillsContainer
                key={skill.title}
                title={skill.title}
                techKeys={skill.keys}
                animationSeq={index + 4}
              />
            ))}
          </Row>
          <Row className="skills-row">
          {skillsAreaMap.slice(4).map((skill, index) => (
              <SkillsContainer
                key={skill.title}
                title={skill.title}
                techKeys={skill.keys}
                animationSeq={index + 6}
              />
            ))}
          </Row>
        </div>
      </Container>
    </section>
  );
};

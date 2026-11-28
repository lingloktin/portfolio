import { Container, Row } from "react-bootstrap";
import { SkillsContainer } from "./SkillsContainer";

export const Skills = () => {
  const topRow = [
    {
      title: "Full-Stack Development",
      keys: ["REACTJS", "NEXTJS", "NESTJS", "SQL_DATABASES", "REDIS"],
    },
    {
      title: "AI",
      keys: ["AUTOMATION", "DATA_PIPELINES", "RAG", "AGENTS", "CURSOR", "CLAUDE_CODE", "GROK_BOT"],
    },
  ];
  const cloud = {
    title: "Cloud & DevOps",
    keys: ["DOCKER", "GITHUB_ACTIONS", "AWS", "CLOUDFLARE"],
  };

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
            {topRow.map((skill, index) => (
              <SkillsContainer
                key={skill.title}
                title={skill.title}
                techKeys={skill.keys}
                animationSeq={index + 2}
              />
            ))}
          </Row>
          <Row className="skills-row skills-row-center">
            <SkillsContainer
              title={cloud.title}
              techKeys={cloud.keys}
              animationSeq={4}
            />
          </Row>
        </div>
      </Container>
    </section>
  );
};

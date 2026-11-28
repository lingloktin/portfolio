import { Container, Row } from "react-bootstrap";
import { SkillsContainer } from "./SkillsContainer";

export const Skills = () => {
  const rows = [
    [
      {
        title: "Full-Stack Development",
        keys: ["REACTJS", "NEXTJS", "NESTJS", "SQL_DATABASES", "REDIS"],
      },
      {
        title: "AI",
        keys: ["AUTOMATION", "DATA_PIPELINES", "RAG", "AGENTS"],
      },
    ],
    [
      {
        title: "AI Tools",
        keys: ["CURSOR", "CLAUDE_CODE", "GROK_BOT"],
      },
      {
        title: "Cloud & DevOps",
        keys: ["DOCKER", "GITHUB_ACTIONS", "AWS", "CLOUDFLARE"],
      },
    ],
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
          {rows.map((row, rowIndex) => (
            <Row className="skills-row" key={row[0].title}>
              {row.map((skill, index) => (
                <SkillsContainer
                  key={skill.title}
                  title={skill.title}
                  techKeys={skill.keys}
                  animationSeq={rowIndex * 2 + index + 2}
                />
              ))}
            </Row>
          ))}
        </div>
      </Container>
    </section>
  );
};

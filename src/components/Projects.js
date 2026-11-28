import { Container, Row, Tab, Nav } from "react-bootstrap";
import { ProjectTabPane } from "./ProjectTabPane";
import { ProjectTypes, ProjectsData } from "../constants/ProjectsConst";

export const Projects = () => {
  const projectTabs = [
    { type: ProjectTypes.SIDE_PROJECT, label: "Featured" },
    { type: ProjectTypes.ACADEMIC_PROJECT, label: "Academic Projects" },
  ].filter((tab) => ProjectsData.some((project) => project.type === tab.type));

  const getFilteredProjects = (type) =>
    ProjectsData.filter((project) => project.type === type);

  return (
    <section className="projects" id="projects">
      <Container>
        <div className="section-header-div">
          <h2 className="section-header">
            My <span>Projects</span>
            <span className="animate"></span>
          </h2>
        </div>
        <Row className="section-content">
          <Tab.Container
            id="projects-tabs"
            defaultActiveKey={projectTabs[0].type}
          >
            {projectTabs.length > 1 ? (
              <div className="nav-pills-div">
                <div className="nav-pills-container">
                  <Nav className="nav-pills">
                    {projectTabs.map((tab) => (
                      <Nav.Item key={tab.type}>
                        <Nav.Link eventKey={tab.type}>{tab.label}</Nav.Link>
                      </Nav.Item>
                    ))}
                  </Nav>
                  <span className="animate"></span>
                </div>
              </div>
            ) : null}
            <Tab.Content>
              {projectTabs.map((tab) => (
                <ProjectTabPane
                  key={tab.type}
                  projects={getFilteredProjects(tab.type)}
                  eventKey={tab.type}
                />
              ))}
              <span className="animate"></span>
            </Tab.Content>
          </Tab.Container>
        </Row>
      </Container>
    </section>
  );
};

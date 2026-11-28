import { Container, Row, Col } from "react-bootstrap";
import { ExperienceConst, EducationConst } from "../constants/ExperienceConst";
import { ExperienceCard } from "./ExperienceCard";

export const Experience = () => {
  return (
    <section className="experience" id="experience">
      <Container>
        <div className="section-header-div">
          <h2 className="section-header">
            Journey
            <span className="animate"></span>
          </h2>
        </div>
        <Row className="align-items-start">
          <Col className="experience-slot-edu" sm={12} md={6}>
            <div className="experience-col experience-col-1">
              <div className="title-div">
                <h3 className="title">
                  Education<span className="animate"></span>
                </h3>
              </div>
              <ExperienceCard data={EducationConst} />
            </div>
          </Col>
          <Col className="experience-slot-work" sm={12} md={6}>
            <div className="experience-col experience-col-2">
              <div className="title-div">
                <h3 className="title">
                  Experience<span className="animate"></span>
                </h3>
              </div>
              <ExperienceCard data={ExperienceConst} />
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  );
};

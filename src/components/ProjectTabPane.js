import { Tab, Row, Col } from "react-bootstrap";
import React, { useState } from "react";

const ProjectCard = ({
  wide,
  title,
  description,
  summary,
  imgUrl,
  tech,
  hasGitLink,
  githubUrl,
  hasExternalLink,
  externalUrl,
}) => {
  const [isCoverVisible, setIsCoverVisible] = useState(false);

  const toggleCover = () => {
    setIsCoverVisible((open) => !open);
  };

  return (
    <Col
      className="proj-card-container"
      xs={12}
      sm={12}
      md={wide ? 8 : 6}
      lg={wide ? 6 : 4}
    >
      <div className={`proj-card${isCoverVisible ? " is-open" : ""}`}>
          <div
            className="proj-card-face"
            inert={isCoverVisible ? "" : undefined}
          >
            <div
              className={`proj-imgbx ${isCoverVisible ? "" : "clickable"}`}
              onClick={isCoverVisible ? undefined : toggleCover}
            >
              <img src={imgUrl} alt="" />
            </div>
            <div className="proj-txtx">
              <h4
                className={isCoverVisible ? "" : "clickable"}
                onClick={isCoverVisible ? undefined : toggleCover}
              >
                {title}
              </h4>
              <p className="proj-tagline">{description}</p>
              <div className="proj-face-links">
                {hasExternalLink ? (
                  <a
                    className="proj-face-link"
                    href={externalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Live site
                  </a>
                ) : null}
                {hasGitLink ? (
                  <a
                    className="proj-face-link"
                    href={githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    GitHub
                  </a>
                ) : null}
              </div>
            </div>
          </div>
          <div
            className="proj-card-cover"
            inert={isCoverVisible ? undefined : ""}
          >
            <button
              className="close-btn"
              type="button"
              onClick={toggleCover}
              aria-label="Close project details"
            >
              <i className="bx bx-x"></i>
            </button>
            <div className={`proj-tech ${summary ? "has-summary" : ""}`}>
              <h4>{title}</h4>
              {summary ? <p className="proj-summary">{summary}</p> : null}
              {Object.entries(tech).map(([key, values], index) => (
                <p key={index}>
                  <span>{key}: </span>
                  {values.join(", ")}
                </p>
              ))}
            </div>
            <div className="proj-link">
              {hasGitLink ? (
                <a
                  href={githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${title} on GitHub`}
                >
                  <i className="bx bxl-github"></i>
                </a>
              ) : null}
              {hasExternalLink ? (
                <a
                  href={externalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${title} live site`}
                >
                  <i className="bx bx-link-external"></i>
                </a>
              ) : null}
            </div>
          </div>
      </div>
    </Col>
  );
};

export const ProjectTabPane = ({ projects, eventKey }) => {
  const single = projects.length === 1;

  return (
    <Tab.Pane eventKey={eventKey}>
      <Row className={single ? "justify-content-center" : undefined}>
        {projects.map((project, index) => (
          <ProjectCard key={index} wide={single} {...project} />
        ))}
      </Row>
    </Tab.Pane>
  );
};

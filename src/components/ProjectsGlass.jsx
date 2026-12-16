import LiquidGlass from "./liquidGlass.jsx";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faDownload } from "@fortawesome/free-solid-svg-icons";

const projects = [
  {
    title: "Solvigo — Sales Insights",
    description: "AI-powered sales analytics with natural-language filters, an interactive Sweden map, and English/Swedish chat. Built with React, FastAPI, and PostgreSQL.",
  },
  {
    title: "Rebootly",
    description: "AI-guided phone troubleshooting, repair referrals, and appointment booking to help people repair and reuse their devices. Built with React, TypeScript, and PostgreSQL.",
    github: "https://github.com/BogdanSorinescu/Rebootly",
  },
  {
    title: "Clarus",
    description: "An AI assistant for Swedish visa and migration questions, powered by a retrieval-augmented generation system. Featured by SVT.",
    github: "https://github.com/LNU-AI-Society/Clarus",
  },
  {
    title: "To-Do App",
    description: "A task management application with a React frontend and a Java Spring backend.",
    github: "https://github.com/BogdanSorinescu/TO-DO-App",
  },
  {
    title: "Fitness Tracker",
    description: "Strength and diet logging with an AI fitness assistant.",
    github: "https://github.com/BogdanSorinescu/FitnessTracker",
  },
  {
    title: "Self-Service Kiosk",
    description: "A self-service kiosk built in Java as part of a university project course.",
    github: "https://github.com/BogdanSorinescu/Kiosk-Project",
  },
];

export default function ProjectsGlass() {
  return (
    <div className="portfolio-actions">
      <LiquidGlass className="projects-glass">
        <details className="projects-disclosure">
          <summary>My projects</summary>
          <div className="projects-document-list">
            {projects.map((project) => (
              <section className="project-document-item" key={project.title}>
                <div className="project-document-header">
                  <h3>{project.title}</h3>
                  {project.github ? (
                    <a href={project.github} target="_blank" rel="noreferrer" aria-label={`${project.title} on GitHub`}>GitHub</a>
                  ) : (
                    <span className="private-label">Private repository</span>
                  )}
                </div>
                <p>{project.description}</p>
              </section>
            ))}
          </div>
        </details>
      </LiquidGlass>
      <LiquidGlass className="resume-glass" padding="0" cornerRadius={999}>
        <a className="resume-button" href={`${import.meta.env.BASE_URL}NewResume2027.pdf`} download="BogdanSorinescu-Resume2027.pdf">
          Download résumé <FontAwesomeIcon icon={faDownload} />
        </a>
      </LiquidGlass>
    </div>
  );
}

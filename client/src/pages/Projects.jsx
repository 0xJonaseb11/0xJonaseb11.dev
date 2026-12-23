import { Link } from "react-router-dom";
import { FiArrowLeft } from "react-icons/fi";
import ProjectGrid from "../components/ProjectGrid";
import { projects } from "../data/projects";

export default function Projects() {
  return (
    <section className="inner-page">
      <Link className="text-link" to="/#work"><FiArrowLeft /> Home</Link>
      <h1>All projects</h1>
      <ProjectGrid items={projects} />
    </section>
  );
}

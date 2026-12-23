import { Link, Navigate, useParams } from "react-router-dom";
import { FiArrowLeft, FiArrowRight, FiArrowUpRight } from "react-icons/fi";
import { projects } from "../data/projects";
import ErrorPage from "./ErrorPage";

export default function ProjectSingle() {
  const { id, slug } = useParams();
  const index = projects.findIndex(item => id ? item.id != null && String(item.id) === id : item.slug === slug);
  const project = projects[index];
  if (!project) return <ErrorPage />;
  if (id) return <Navigate replace to={`/projects/${project.slug}`} />;
  const next = projects[(index + 1) % projects.length];

  return (
    <article className="inner-page">
      <Link to="/projects" className="text-link"><FiArrowLeft /> All projects</Link>
      <h1>{project.name}</h1>
      <div className="case-copy grid md:grid-cols-[2fr_1fr] gap-8">
        <div>
          {project.story.map(text => <p key={text}>{text}</p>)}
          {project.url && <a className="text-link" href={project.url} target="_blank" rel="noreferrer">
            {project.link || "Visit website"} <FiArrowUpRight />
          </a>}
        </div>
        <dl>
          <dt>Role{project.year && ` · ${project.year}`}</dt><dd>{project.role}</dd>
          {project.stack && <><dt>Tools</dt><dd>{project.stack}</dd></>}
        </dl>
      </div>
      <div className="gallery">
        {project.images.map((caption, i) => (
          <figure key={caption}>
            <img src={new URL(`../media/work/${slug}-${i}.webp`, import.meta.url).href} alt={caption} loading={i ? "lazy" : "eager"} />
            <figcaption>{caption}</figcaption>
          </figure>
        ))}
      </div>
      <div className="flex justify-between items-center gap-3">
        <span>Next project</span>
        <Link className="text-link" to={`/projects/${next.slug}`}>{next.name} <FiArrowRight /></Link>
      </div>
    </article>
  );
}

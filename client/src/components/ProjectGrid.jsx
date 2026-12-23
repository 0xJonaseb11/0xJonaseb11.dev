import { Link } from "react-router-dom";
import { FiArrowUpRight } from "react-icons/fi";

export default function ProjectGrid({ items }) {
  return (
    <ul className="project-grid grid sm:grid-cols-2 lg:grid-cols-3">
      {items.map(({ slug, name, summary, cover }) => (
        <li key={slug}>
          <Link className="project block" to={`/projects/${slug}`}>
            <div className="preview">
              <img src={cover || new URL(`../media/work/${slug}-thumb.webp`, import.meta.url).href} loading="lazy" alt="" />
            </div>
            <h3 className="flex items-center justify-between">
              {name}<FiArrowUpRight aria-hidden="true" />
            </h3>
            <p>{summary}</p>
          </Link>
        </li>
      ))}
    </ul>
  );
}

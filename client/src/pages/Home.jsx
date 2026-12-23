import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FiArrowRight, FiMail, FiMapPin, FiPlus } from "react-icons/fi";
import { SocialLinks, email } from "../components/shared/AppFooter";
import ProjectGrid from "../components/ProjectGrid";
import { projects } from "../data/projects";
import { experience } from "../data/experience";
import kigali from "../media/kigali.webp";

const clock = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Africa/Kigali", hour: "2-digit", minute: "2-digit",
});

function Kigali() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 10000);
    return () => clearInterval(timer);
  }, []);

  return (
    <figure className="kigali">
      <img src={kigali} width="1350" height="729" alt="An ink illustration of Kigali among the hills" />
      <figcaption className="flex items-center justify-center gap-2">
        <FiMapPin aria-hidden="true" /> Kigali, Rwanda
        <span aria-hidden="true">·</span>
        <time dateTime={now.toISOString()}>{clock.format(now)} CAT</time>
      </figcaption>
    </figure>
  );
}

export default function Home() {
  return (
    <>
      <section className="hero grid items-center">
        <div>
          <h1>Fullstack <br />Software <em>Engineer</em></h1>
          <p className="intro">I build Web2 and Web3 products, from the interfaces people use to the machine learning pipelines and smart contracts behind them.</p>
          <div className="hero-links flex flex-wrap items-center">
            <a className="button" href={`mailto:${email}`}><FiMail aria-hidden="true" />Get in touch</a>
            <SocialLinks compact />
          </div>
        </div>
        <Kigali />
      </section>
      <section id="work" className="section">
        <div className="section-title flex items-center justify-between gap-2">
          <h2>Selected work</h2>
          <Link className="text-link" to="/projects">All projects <FiArrowRight /></Link>
        </div>
        <ProjectGrid items={projects.slice(0, 3)} />
      </section>
      <section id="experience" className="section">
        <div className="section-title flex items-center justify-between">
          <h2>Experience</h2>
          <Link className="text-link" to="#resume" state={{ fromExperience: true }}>View résumé <FiArrowRight /></Link>
        </div>
        {experience.map(({company, role, dates, detail}) => (
          <details key={company} className="job">
            <summary>
              <strong>{company}</strong><span>{role}</span><small>{dates}</small><FiPlus aria-hidden="true" />
            </summary>
            <p>{detail}</p>
          </details>
        ))}
        <p className="credential">Atrium Academy · Uniswap Hook Incubator (UHI11) graduate</p>
      </section>
    </>
  );
}

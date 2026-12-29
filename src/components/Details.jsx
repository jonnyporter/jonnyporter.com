import React from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { Cover } from "./Work.jsx";
import { projects, services } from "../content.mjs";

export function Back({ work = false }) {
  return (
    <a href={work ? "/#work" : "/#services"} className="go-back eyebrow">
      <ArrowLeft size={16} /> All {work ? "projects" : "services"}
    </a>
  );
}

export default function Details({ page, Extra }) {
  const project = page.kind === "project";
  const service = project ? services.find(s => s.slug === page.service) : page;
  const related = project ? service : projects.find(p => p.slug === page.related);
  return (
    <article>
      <div className="wrap">
        <Back work={project} />
        <div className={project ? "project-heading" : "service-heading"}>
          <div>
            <div className="eyebrow">{project ? `Oovra / ${page.status}` : "Porter Solutions / Meridian, Idaho"}</div>
            <h1>{page.name}<span className="period" /></h1>
            <p className="lead">{page.lead}</p>
            <div className="actions">
              {project && <a href={page.external} className="btn dark">{page.action} <ArrowUpRight size={18} /></a>}
              <a href="#contact" className={`btn ${project ? "outline" : "hot"}`}>Work with me <ArrowRight size={18} /></a>
              {page.slug === "qa-automation" && <a href="#engineer" className="btn outline">Try the test bench <ArrowRight size={18} /></a>}
              {page.slug === "ai-automation" && <a href="/ai-lab/" className="btn outline">Try the AI Lab <ArrowRight size={18} /></a>}
            </div>
          </div>
          {project && <Cover slug={page.slug} />}
        </div>
        <div className="slice reading">
          <aside>
            <h2>{project ? "The build" : "My approach"}<span className="period" /></h2>
            <a href={related.path} className="text-cta">{project ? related.name : `See the work on ${related.name}`} <ArrowRight size={18} /></a>
            {!project && <a className="related" href={related.path} aria-label={related.name + " project"}><Cover slug={related.slug} /></a>}
            {page.slug === "ai-automation" && <a href="/tools/automation-time-calculator/" className="text-cta">Calculate your time savings <ArrowRight size={18} /></a>}
            {page.slug === "hypergravity" && <figure className="detail-phones">
              <img src="/images/work/changes.webp" alt="A code change ready to review in Hypergravity on iPhone" loading="lazy" />
            </figure>}
            {page.slug === "hawk-aerie" && <figure className="detail-phones">
              <img src="/images/work/note.webp" alt="A recorded note summarized in Hawk Aerie" loading="lazy" />
              <img src="/images/work/note-tasks.webp" alt="The follow-up checklist with a potential duplicate for review" loading="lazy" />
            </figure>}
          </aside>
          <div className="prose">
            {page.sections.map(([title, text]) => (
              <React.Fragment key={title}><h3>{title}</h3><p>{text}</p></React.Fragment>
            ))}
            <p className="takeaway">{page.takeaway}</p>
            <a href="#contact" className="text-cta">Tell me about your project <ArrowRight size={18} /></a>
          </div>
        </div>
      </div>
      {Extra && <Extra />}
    </article>
  );
}

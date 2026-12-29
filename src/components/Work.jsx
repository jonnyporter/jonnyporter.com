import React, { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { projects } from "../content.mjs";
import "./Work.css";

function Phone({ image, alt }) {
  return (
    <div className="phone">
      <img loading="lazy" src={`/images/work/${image}.webp`} alt={alt} width="660" height="1435" />
    </div>
  );
}

function Branches() {
  return (
    <svg className="branches" viewBox="0 0 600 360" fill="none" aria-hidden="true">
      {[0, 1].map(i => (
        <g key={i} transform={i ? "translate(600 360) rotate(180)" : undefined}>
          <g stroke="currentColor" strokeWidth="2">
            <path d="M-2 180h310M-2 82h132c66 0 28 98 108 98M-2 280h123c92 0 75-100 159-100" />
            <path strokeDasharray="5 6" d="M-2 31h161c85 0 44 146 145 149M-2 337h142c100 0 95-155 161-157" />
            {[[67, 82], [80, 280], [116, 180], [185, 242], [151, 31], [110, 337]].map(([x, y]) => (
              <circle key={x} cx={x} cy={y} r="7" fill="#123335" />
            ))}
          </g>
        </g>
      ))}
    </svg>
  );
}

export function Cover({ slug }) {
  return (
    <div className={`cover ${slug}`}>
      {slug === "hawk-aerie" && (
        <div className="phones">
          <Phone image="day" alt="The day’s visits on a route map" />
          <Phone image="capture" alt="Hawk Aerie camera filing a cabin photo by property" />
          <Phone image="note-tasks" alt="A voice note with tasks ready for review" />
        </div>
      )}
      {slug === "hypergravity" && <img className="full-art" loading="lazy" src="/images/work/orbit.webp" alt="Hypergravity’s black hole rendered in gold by the app’s shader" />}
      {slug === "deckel" && <>
        <Branches />
        <img className="deckel-icon" loading="lazy" src="/images/work/deckel.webp" alt="Deckel app icon surrounded by diverging and merging branches" />
      </>}
      {slug === "ruinsong" && <img className="full-art" loading="lazy" src="/images/work/ruinsong.webp" alt="A hero and a spectral stag face off in the mist among the standing stones" />}
    </div>
  );
}

export default function Work() {
  const [filter, setFilter] = useState("All");
  const items = projects.filter(p => filter === "All" || p.filter === filter);
  return (
    <section className="wrap slice" id="work" aria-labelledby="work-title">
      <div className="work-head">
        <h2 id="work-title">Selected work<span className="period" /></h2>
        <div className="filters js-control" role="group" aria-label="Filter projects">
          {["All", "AI tools", "Games"].map(name => (
            <button key={name} aria-pressed={filter === name} onClick={() => setFilter(name)}>{name}</button>
          ))}
        </div>
      </div>
      <div className="project-grid" id="oovra" aria-live="polite">
        {items.map(p => (
          <article key={p.slug}>
            <a href={p.path} className="project-card">
              <Cover slug={p.slug} />
              <div className="project-text">
                <div className="eyebrow">{p.category} <span>/</span> {p.status}</div>
                <h3>{p.name}</h3>
                <p>{p.brief}</p>
                <span className="round-link"><ArrowUpRight size={23} /></span>
              </div>
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}

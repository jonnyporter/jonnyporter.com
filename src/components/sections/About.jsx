import React from "react";
import { ArrowRight, ArrowUpRight, Camera } from "lucide-react";
import { Bug } from "../BugHunt.jsx";
import { services, photography } from "../../content.mjs";

export function Services() {
  return (
    <section className="wrap slice services" id="services">
      <h2>What I do<span className="period" /></h2>
      {[...services, photography].map((s, index) => (
        <a className="service-row" key={s.path} href={s.path}>
          <span className="eyebrow">0{index + 1}</span>
          <h3>{s.name}</h3><p>{s.brief}</p>
          <span className="round-link"><ArrowUpRight /></span>
        </a>
      ))}
    </section>
  );
}

export default function About() {
  return (
    <section className="wrap slice about" id="about">
      <figure>
        <img src="/images/profile-800.webp"
          srcSet="/images/profile-480.webp 480w, /images/profile-800.webp 800w, /images/profile-1200.webp 1200w"
          sizes="(max-width: 760px) 90vw, 38vw"
          width="800" height="800" alt="Jonny Porter on a beach, with a sea stack behind him" loading="lazy" />
        <figcaption className="eyebrow"><Camera size={17} /> Off the clock<Bug id="kpi" className="photo-bug" /></figcaption>
      </figure>
      <div>
        <span className="eyebrow">About me / Meridian, Idaho</span>
        <h2>Hi, I’m Jonny<span className="period" /></h2>
        <p>I used to check the wires on tiny satellite boards under a microscope. Now I’m a QA engineer at Bonterra. Five years into software testing, I still catch myself asking what tiny detail could make the whole thing fail.</p>
        <p>I took that habit into AI. When a voice note becomes a work order, I want to know what happens if the crew already fixed the problem. That’s why I build in a chance to check the draft.</p>
        <p>I founded <a className="link" href="https://oovra.net/">Oovra</a> to make apps and games. I take on custom software projects through <a className="link" href="https://www.porteridaho.com/">Porter Solutions</a>. Away from the screen, you’ll find me behind a camera.</p>
        <div className="other-links" id="engineer">
          <a href="/services/qa-automation/#experience" className="text-cta">My QA background <ArrowRight size={18} /></a>
          <a id="photography" href="/photography/" className="text-cta">Try my camera <ArrowRight size={18} /></a>
        </div>
      </div>
    </section>
  );
}

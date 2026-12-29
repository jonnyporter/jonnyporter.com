import React from "react";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { Back } from "./Details.jsx";
import { Print, prints } from "./sections/Hero.jsx";
import { Bug } from "./BugHunt.jsx";
import { photoEmail } from "../content.mjs";
import Viewfinder from "./sections/Viewfinder.jsx";

const shoots = [
  ["Portraits", "One hour in the studio or on location, with 30+ retouched, print-ready images.", "From $250"],
  ["Couples & families", "A relaxed 90-minute session with 60+ photos in an online gallery.", "From $350"],
  ["Events", "Parties, engagements and small weddings. Up to six hours of coverage, a full edit and a preview gallery within 48 hours.", "By quote"],
  ["Brand & editorial", "A half or full day for products, founder portraits and lifestyle images. Includes usage rights and a set for the web.", "By quote"],
];

export default function Photography() {
  return <>
    <div className="wrap"><Back /></div>
    <section className="photo-intro">
      <div className="wrap">
        <div className="eyebrow">Meridian, Idaho / Available to travel</div>
        <h1>Photography<span className="period" /></h1>
        <p className="lead">I shoot portraits, families, events and brands around Idaho. Come as you are. I’ll help with the light, the location and what to do with your hands.</p>
        <div className="actions">
          <a href="#services" className="btn hot">See sessions <ArrowDown size={18} /></a>
          <a href="#camera" className="btn outline">Try the camera</a>
        </div>
      </div>
      <Print name="camera" alt={prints[2][2]} />
    </section>
    <section className="wrap slice services sessions" id="services">
      <h2>Sessions<span className="period" /></h2>
      <Bug id="staging" className="session-bug" />
      {shoots.map(([title, body, price]) => (
        <a className="service-row" href={`mailto:${photoEmail}?subject=${encodeURIComponent(title + " session inquiry")}`} key={title}>
          <h3>{title}</h3><p>{body}</p><strong>{price}</strong>
          <span className="round-link"><ArrowUpRight /></span>
        </a>
      ))}
    </section>
    <Viewfinder />
  </>;
}

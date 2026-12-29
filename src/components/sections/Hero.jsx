import React, { useState } from "react";
import { ArrowDown, ArrowLeft, ArrowRight, FlaskConical, MapPin } from "lucide-react";
import "./Hero.css";

export const prints = [
  ["robot", "The builder", "A mechanical explorer above a pine forest in the mountains."],
  ["dragon", "The storyteller", "A dragon watches a lone traveler on a steep mountain ridge."],
  ["camera", "The photographer", "An astronaut photographs the peaks at sunset."],
];

export function Print({ name, alt, onLoad }) {
  return (
    <img className="print" key={name} onLoad={onLoad} width="1536" height="1024" alt={alt}
      src={`/images/art/${name}.webp`}
      srcSet={`/images/art/${name}-900.webp 900w, /images/art/${name}.webp 1536w`}
      sizes="(max-width: 700px) 137vw, 78vw" fetchPriority="high" />
  );
}

export default function Hero() {
  const [index, setIndex] = useState(0);
  const [shown, setShown] = useState(0);
  const [name, title] = prints[index];
  function move(delta) {
    setIndex(i => (i + delta + prints.length) % prints.length);
  }
  return (
    <section className="hero" aria-labelledby="name">
      <div className="wrap hero-inner">
        <div className="intro">
          <div className="eyebrow available">Available for projects</div>
          <h1 id="name">Jonny<br /> Porter<span className="period" /></h1>
          <p>I build <strong>AI tools</strong>, <strong>custom software</strong>, and <strong>games</strong>. Bring me a messy workflow or a rough idea for an app.</p>
          <div className="actions">
            <a className="btn hot" href="#work">View my work <ArrowDown size={18} /></a>
            <a className="btn outline" href="/ai-lab/"><FlaskConical size={18} /> Try the AI Lab</a>
          </div>
        </div>
        <div className="eyebrow hometown"><MapPin size={16} /> Meridian, Idaho</div>
      </div>
      <div className="art">
        <Print name={prints[shown][0]} alt={prints[shown][2]} />
        {index !== shown && <Print name={name} alt="" onLoad={() => setShown(index)} />}
      </div>
      <div className="editions js-control" role="group" aria-label="AI illustrations">
        <button onClick={() => move(-1)} aria-label="Previous illustration"><ArrowLeft size={19} /></button>
        <span aria-live="polite" aria-atomic="true">
          <span className="sr-only">{title}, illustration </span>
          0{index + 1} <i>/</i> 0{prints.length}
        </span>
        <button onClick={() => move(1)} aria-label="Next illustration"><ArrowRight size={19} /></button>
      </div>
    </section>
  );
}

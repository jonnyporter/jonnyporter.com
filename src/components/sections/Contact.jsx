import React, { useState, useEffect } from "react";
import { ArrowUpRight, Check, Copy, Mail } from "lucide-react";
import { businessEmail, photoEmail, services, photography } from "../../content.mjs";

function defaultTopic(page) {
  if (page.kind === "photography") return photography;
  return services.find(s => s.slug === (page.service || page.slug)) || services[0];
}

export default function Contact({ page }) {
  const [topic, setTopic] = useState(() => defaultTopic(page));
  const [status, setStatus] = useState("");
  const isPhoto = topic === photography;
  const isQA = topic.slug === "qa-automation";
  const email = isPhoto ? photoEmail : businessEmail;
  const subject = `${topic.name} inquiry via Jonny Porter${page.kind === "project" ? " / " + page.name : ""}`;
  const mail = `mailto:${email}?subject=${encodeURIComponent(subject)}`;
  const source = page.slug || page.kind;
  const form = `https://www.porteridaho.com/contact?topic=${topic.topic}&utm_source=jonnyporter.com&utm_medium=referral&utm_content=${source}`;
  useEffect(() => {
    if (!status) return;
    const timeout = setTimeout(() => setStatus(""), 3500);
    return () => clearTimeout(timeout);
  }, [status]);
  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setStatus("Email copied");
    } catch {
      setStatus("Select the email address to copy it.");
    }
  }
  return (
    <section className="contact" id="contact">
      <div className="wrap slice contact-inner">
        <div>
          <span className="eyebrow">Get in touch</span>
          <h2>Let’s talk<span className="period" /></h2>
          <p>{isPhoto ? "Tell me what you’d like to shoot, when, and where. I’m based in Meridian and available to travel." :
            "What would you like to build? Tell me who it’s for, what’s getting in the way and any dates you’re working toward."}</p>
        </div>
        <div className="contact-details">
          <div className="topics js-control" role="group" aria-label="What is your project about?">
            {[...services, photography].map(t => (
              <button key={t.path} aria-pressed={topic === t} onClick={() => { setTopic(t); setStatus(""); }}>
                {t.name}
              </button>
            ))}
          </div>
          <div className="actions">
            {isPhoto || isQA ?
              <a className="btn dark" href={mail}>{isPhoto ? "Email me about a shoot" : "Email me about QA"} <Mail size={18} /></a> :
              <a className="btn dark" href={form}>Start a project <ArrowUpRight size={18} /></a>}
          </div>
          <div className="email-row">
            <a className="link" href={mail}>{email}</a>
            <button onClick={copy} className="js-control" aria-label="Copy email address">
              {status === "Email copied" ? <Check size={18} /> : <Copy size={18} />}
            </button>
          </div>
          <div className="contact-note" role="status">{status || (isQA ? <a className="link" href={form}>Prefer a web form? Contact Porter Solutions.</a> : !isPhoto && "Project form opens at Porter Solutions.")}</div>
        </div>
      </div>
    </section>
  );
}

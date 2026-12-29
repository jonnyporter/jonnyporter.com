import React, { useMemo, useState } from "react";
import { ArrowRight, ArrowUpRight, RotateCcw, FlaskConical } from "lucide-react";
import { examples, labels, train } from "../lib/classifier.mjs";
import "./Lab.css";

const samples = [
  ["Double charge", "Our card was charged twice this month. Can you help?"],
  ["App crash", "The app crashes when I try to save a file."],
  ["Mystery", "The spinning beachball appeared again."],
];

function Classifier() {
  const [text, setText] = useState(samples[0][1]);
  const [taught, setTaught] = useState([]);
  const [label, setLabel] = useState("Bugs");
  const [notice, setNotice] = useState("");
  const classify = useMemo(() => train(taught), [taught]);
  const { ranked, review, canTeach } = classify(text);
  const best = ranked[0];

  function update(value) {
    setText(value);
    setNotice("");
  }
  function teach() {
    const remaining = taught.filter(row => row.text.toLowerCase() !== text.trim().toLowerCase());
    setTaught([...remaining, { text: text.trim(), label }].slice(-50));
    setNotice(`Learned as ${label} for this visit. Try changing a few words.`);
  }
  function reset() {
    setTaught([]);
    setText(samples[0][1]);
    setLabel("Bugs");
    setNotice("Training reset to the original examples.");
  }

  return (
    <div className="classifier">
      <div className="demo-head">
        <span className="eyebrow"><FlaskConical size={17} /> Inbox classifier</span>
        <button className="js-control" onClick={reset}><RotateCcw size={14} /> Reset</button>
      </div>
      <div className="demo-body">
        <label htmlFor="message" className="eyebrow">Incoming message</label>
        <textarea id="message" rows="3" maxLength={400} spellCheck="false" autoComplete="off"
          placeholder="Type a short support request…" value={text} onChange={e => update(e.target.value)} />
        <div className="examples js-control" role="group" aria-label="Try an example">
          {samples.map(([name, value]) => <button key={name} aria-pressed={value === text}
            onClick={() => update(value)}>{name}</button>)}
        </div>
        <div className="prediction">
          <div className="result" aria-live="polite" aria-atomic="true">
            <div className="eyebrow">Suggested queue</div>
            <strong>{!text.trim() ? "Waiting for input" : review ? "Human review" : best.label}</strong>
            <p>{best.match ? <>Closest example<br />“{best.match}”</> : "No matching terms in the training set."}</p>
          </div>
          <div className="scores">
            <span className="eyebrow">Text similarity</span>
            {ranked.map(({ label, score }) =>
              <div key={label} className="score">
                {label}
                <div aria-hidden="true"><i style={{width: score * 100 + "%"}} /></div>
                <span>{score.toFixed(2)}</span>
              </div>)}
          </div>
        </div>
        <div className="teach js-control">
          <label htmlFor="teach">Teach this message as</label>
          <select value={label} id="teach" onChange={e => setLabel(e.target.value)}>
            {labels.map(name => <option key={name}>{name}</option>)}
          </select>
          <button className="btn dark" disabled={!canTeach} onClick={teach}>Teach <ArrowRight size={16} /></button>
        </div>
        <p className="notice" role="status">{notice || "Text stays in this tab. Reload to clear your examples."}</p>
        <noscript>Enable JavaScript to run the classifier. This is a sample prediction.</noscript>
      </div>
    </div>
  );
}

export default function Lab({ standalone = false }) {
  const Heading = standalone ? "h1" : "h2";
  return (
    <>
      <section className="lab slice" id="lab">
        <div className="wrap lab-grid">
          <div className="lab-intro">
            <span className="eyebrow">AI Lab / Live experiment</span>
            <Heading>Teach my AI<span className="period" /></Heading>
            <p>Can a small model sort your support inbox? Type a message to see where it would go and which example shaped the decision.</p>
            <p>Try <strong>Mystery</strong>. Teach it that a spinning beachball is a bug. Then try “Another spinning beachball” and watch the scores change.</p>
            <a className="text-cta" href={standalone ? "#method" : "/ai-lab/"}>
              How it works <ArrowUpRight size={19} />
            </a>
          </div>
          <Classifier />
        </div>
      </section>
      {standalone && (
        <section className="slice wrap reading" id="method">
          <h2>Under the hood<span className="period" /></h2>
          <div className="prose">
            <h3>Learning from examples</h3>
            <p>I started with {examples.length} fictional messages in four queues. This is a nearest-neighbor classifier. When you teach it, your message joins the training set in this tab, and the model recalculates how much each word matters. You can relabel the same message or add up to 50 recent examples.</p>
            <h3>Why “charged” matters more than “the”</h3>
            <p>The classifier removes common words and groups a few related endings. It weights the remaining terms by how often they appear in a message and how rarely they appear across the inbox. That technique is called TF-IDF. A specific word like “refund” can carry a lot of weight.</p>
            <h3>When to ask a person</h3>
            <p>Each score shows the cosine similarity to the closest example in that queue. Zero means no shared terms, and one means the word patterns match. A score of 0.80 doesn’t mean an 80% chance of being right. I send weak matches below 0.22 and close calls with less than 0.08 between the top two scores to human review.</p>
            <h3>A test that fools it</h3>
            <p>Try “I already got my refund. Thanks!” The model sees “refund” but misses that the problem is solved. Before routing real messages, I’d check examples like this with the people who handle support, test on messages the model hasn’t seen, and measure misroutes for each queue. These demo thresholds are starting points.</p>
            <p>Considering a workflow like this? <a className="link" href="/tools/automation-time-calculator/">Estimate the time you could save</a>, including the time spent reviewing the suggestions.</p>
            <a className="text-cta" href="/services/ai-automation/">Explore AI automation <ArrowRight size={18} /></a>
          </div>
        </section>
      )}
    </>
  );
}

import React, { useState } from "react";
import { ArrowRight, Download, RotateCcw } from "lucide-react";
import { brief, duration, estimate, example, fields } from "../lib/estimate.mjs";
import "./Calculator.css";

export default function Calculator() {
  const [values, set] = useState(example);
  const result = estimate(values);
  const max = result ? Math.max(result.before, result.after, 1) : 1;
  return <>
    <section className="wrap slice calculator">
      <span className="eyebrow">Free tool / Jonny Porter</span>
      <h1>Automation time calculator<span className="period" /></h1>
      <p className="lead">How much time would automating one task actually save? Try your own numbers, including the time someone will spend checking the work.</p>
      <div className="calc-grid">
        <div className="calc-fields">
          {fields.map(([id, label, limit]) => (
            <label key={id}>{label}
              <input type="number" min="0" max={limit} step="1" inputMode="numeric" required
                value={values[id]} onChange={e => set({ ...values, [id]: e.target.value })} />
            </label>
          ))}
          <button className="js-control" onClick={() => set(example)}><RotateCcw size={16} /> Reset example</button>
        </div>
        <div className="estimate">
          <div role="status" aria-atomic="true">
            {result ? <>
              <div className="eyebrow">Estimated time {result.monthly >= 0 ? "saved" : "added"} per month</div>
              <strong>{duration(result.monthly)}</strong>
              {["before", "after"].map(id => (
                <React.Fragment key={id}>
                  <div className="calc-legend">{id === "before" ? "Current week" : "With automation"}<span>{duration(result[id])}</span></div>
                  <div className="bar"><i style={{ width: (100 * result[id] / max) + "%" }} /></div>
                </React.Fragment>
              ))}
            </> : <p>Enter whole numbers from 0 to 10,080 minutes and up to 100,000 repetitions per week.</p>}
          </div>
          {result && <a className="btn hot" download="automation-brief.txt"
            href={`data:text/plain;charset=utf-8,${encodeURIComponent(brief(values, result))}`}>
            Download project brief <Download size={18} />
          </a>}
        </div>
      </div>
      <noscript>Enable JavaScript to edit the example. The calculation below also works by hand.</noscript>
    </section>
    <section className="wrap slice reading">
      <h2>What to count<span className="period" /></h2>
      <div className="prose">
        <h3>Time one complete task</h3>
        <p>Take a field report. Start the timer when someone opens their notes and stop when the report is filed. Include the time spent finding photos and copying names. Try a few routine jobs and a few awkward ones, then use the average.</p>
        <h3>Keep review in the estimate</h3>
        <p>For example, 30 reports at 12 minutes each take six hours a week. If an AI draft takes four minutes to check and file, that’s two hours of review. Add 30 minutes a week to fix exceptions and maintain the connection. The difference is three and a half hours a week.</p>
        <h3>Check the math against a pilot</h3>
        <p>Multiply weekly repetitions by the minutes saved per task, then subtract weekly upkeep. I multiply that result by 52 and divide by 12 for an average month. Initial setup and training are separate. For seasonal work, use the weekly comparison during your busy season.</p>
        <a href="/services/ai-automation/" className="text-cta">How I build AI workflows <ArrowRight size={18} /></a>
      </div>
    </section>
  </>;
}

import React from "react";
import Nav from "./components/Nav.jsx";
import Hero from "./components/sections/Hero.jsx";
import Work from "./components/Work.jsx";
import Lab from "./components/Lab.jsx";
import About, { Services } from "./components/sections/About.jsx";
import Contact from "./components/sections/Contact.jsx";
import Footer from "./components/Footer.jsx";
import Details from "./components/Details.jsx";
import { BugHuntProvider, BugTracker } from "./components/BugHunt.jsx";
import "./styles/pages.css";

// Only load the camera and the QA playground on pages that use them.
export async function extraFor(page) {
  if (page.kind === "calculator") return (await import("./components/Calculator.jsx")).default;
  if (page.kind === "photography") return (await import("./components/Photography.jsx")).default;
  if (page.slug === "qa-automation") return (await import("./components/sections/Engineer.jsx")).default;
  return null;
}

function Content({ page, Extra }) {
  switch (page.kind) {
    case "home": return <><Hero /><Work /><Lab /><Services /><About /></>;
    case "lab": return <Lab standalone />;
    case "calculator":
    case "photography": return <Extra />;
    case "project":
    case "service": return <Details page={page} Extra={Extra} />;
    default: return <section className="wrap slice">
      <h1>Page not found<span className="period" /></h1>
      <a href="/" className="text-cta">Back to Jonny’s portfolio</a>
    </section>;
  }
}

export default function App({ page, Extra }) {
  return (
    <BugHuntProvider>
      <a href="#main" className="skip-link">Skip to content</a>
      <Nav page={page} />
      <main id="main">
        <Content page={page} Extra={Extra} />
        <Contact page={page} />
      </main>
      <Footer />
      <BugTracker />
    </BugHuntProvider>
  );
}

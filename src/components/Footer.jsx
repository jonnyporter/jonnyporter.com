import React from "react";
import { ArrowUp } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./icons/SocialIcons.jsx";
import { Monogram } from "./Nav.jsx";
import { Bug } from "./BugHunt.jsx";
import { github, linkedin } from "../content.mjs";

export default function Footer() {
  return (
    <footer className="wrap footer">
      <Monogram />
      <span className="copyright" suppressHydrationWarning>© {new Date().getFullYear()} Jonathan Porter</span>
      <nav aria-label="More links">
        <a href="/tools/automation-time-calculator/">Automation calculator</a>
        <a href={github}><GithubIcon /> GitHub</a>
        <a href={linkedin}><LinkedinIcon /> LinkedIn</a>
        <a href="#top">Back to top <ArrowUp size={16} /></a>
      </nav>
      <Bug id="backlog" className="footer-bug" />
    </footer>
  );
}

import React, { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";

const links = [
  ["/#work", "Work"],
  ["/ai-lab/", "AI Lab"],
  ["/#services", "Services"],
  ["/#about", "About"],
];

export function Monogram() {
  return (
    <a className="monogram" href="/" aria-label="Jonny Porter home">
      <svg viewBox="0 0 60 40" fill="currentColor" aria-hidden="true">
        <path d="M12 3h16l-4 22c-1.5 8-6 12-15 12H0l2-10h6c3 0 4.4-1 5-4l2-10h-5zM31 3h16c10 0 13 5 11 14-1.5 7-6 11-15 11h-5l-2 9H25zm10 9-1.4 7h4c2.3 0 3.8-1.4 4.2-3.8.4-2.1-.5-3.2-3-3.2z" fillRule="evenodd" />
        <circle cx="53" cy="33" r="5" fill="var(--orange)" />
      </svg>
    </a>
  );
}

export default function Nav({ page }) {
  const [open, setOpen] = useState(false);
  const toggle = useRef(null);
  useEffect(() => {
    if (!open) return;
    const close = (event) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggle.current.focus();
      }
    };
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, [open]);
  return (
    <header className="mast" id="top" onBlur={event => {
      if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
    }}>
      <div className="wrap mast-inner">
        <Monogram />
        <button className="nav-toggle js-control" ref={toggle} aria-controls="nav"
          aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open}
          onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>
        <nav id="nav" aria-label="Main" className={open ? "expanded" : ""}>
          {links.map(([href, label]) => (
            <a key={href} href={href} aria-current={page.path === href ? "page" : undefined}
              onClick={() => setOpen(false)}>{label}</a>
          ))}
        </nav>
        <a className="btn dark nav-contact" href="#contact" onClick={() => setOpen(false)}>
          Let’s talk <ArrowUpRight size={18} />
        </a>
      </div>
    </header>
  );
}

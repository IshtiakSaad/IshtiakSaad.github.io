import { useState } from "react";
import { Link } from "react-router-dom";
import Fade from "./Fade";
import { PROJECTS } from "../data/portfolioData";

const S = {
  sectionLabel: {
    fontFamily: "monospace",
    fontSize: 10,
    color: "#333",
    letterSpacing: 3,
    textTransform: "uppercase",
  },
  sectionHeading: {
    fontSize: "clamp(28px, 4vw, 46px)",
    fontWeight: 800,
    fontFamily: "'Georgia', 'Times New Roman', serif",
    color: "#f0ede8",
    letterSpacing: -1.5,
    lineHeight: 1.1,
  },
  quietLink: {
    fontFamily: "monospace",
    fontSize: 11,
    color: "#444",
    textDecoration: "none",
    letterSpacing: 1,
    transition: "color 0.2s",
  },
};

function ProjectCard({ p, index }) {
  const [open, setOpen] = useState(false);

  return (
    <Fade delay={index * 90}>
      <div 
        style={{
          border: "1px solid #111",
          borderTop: `2px solid ${p.accentColor}`,
          background: "#070707",
          transition: "border-color 0.2s",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          height: "100%",
        }}
        onMouseEnter={e => e.currentTarget.style.borderColor = "#1a1a1a"}
        onMouseLeave={e => e.currentTarget.style.borderColor = "#111"}
      >
        <div>
          {/* Card header */}
          <div style={{ padding: "28px 28px 20px" }}>
            <div style={{ fontFamily: "monospace", fontSize: 10, color: p.accentColor, letterSpacing: 2, marginBottom: 10 }}>
              {p.domain}
            </div>
            <h3 style={{ fontSize: 20, fontWeight: 700, fontFamily: "'Georgia', serif", letterSpacing: -0.5, marginBottom: 8 }}>
              <Link 
                to={`/projects/${p.id}`} 
                style={{ 
                  color: "#e8e5e0", 
                  textDecoration: "none", 
                  transition: "color 0.2s" 
                }}
                onMouseEnter={e => e.currentTarget.style.color = p.accentColor}
                onMouseLeave={e => e.currentTarget.style.color = "#e8e5e0"}
              >
                {p.name} <span style={{ fontSize: 12, opacity: 0.5 }}>↗</span>
              </Link>
            </h3>
            <p style={{ fontSize: 12, color: "#555", fontFamily: "monospace", marginBottom: 16 }}>
              {p.tagline}
            </p>
            <p style={{ fontSize: 13, color: "#666", lineHeight: 1.8 }}>
              {p.description}
            </p>
          </div>

          {/* Engineering note — the key differentiator */}
          <div style={{ margin: "0 28px", border: "1px solid #111", background: "#050505" }}>
            <button
              onClick={() => setOpen(o => !o)}
              style={{
                width: "100%",
                padding: "12px 16px",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                background: "none",
                border: "none",
                cursor: "pointer",
                borderBottom: open ? "1px solid #111" : "none",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <span style={{ fontFamily: "monospace", fontSize: 10, color: "#4ade80", letterSpacing: 2 }}>
                  ENGINEERING DECISION
                </span>
                <span style={{ fontFamily: "monospace", fontSize: 11, color: "#333" }}>
                  {p.engineeringNote.decision}
                </span>
              </div>
              <span style={{ fontFamily: "monospace", fontSize: 13, color: "#333" }}>
                {open ? "−" : "+"}
              </span>
            </button>
            {open && (
              <div style={{ padding: "16px" }}>
                <p style={{ fontSize: 12, color: "#666", lineHeight: 1.85, fontFamily: "monospace" }}>
                  {p.engineeringNote.why}
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Stack + links */}
        <div style={{ padding: "20px 28px 24px", display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: 12 }}>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
            {p.stack.map(t => (
              <span key={t} style={{ fontFamily: "monospace", fontSize: 10, background: "#0f0f0f", border: "1px solid #1a1a1a", color: "#444", padding: "3px 10px" }}>
                {t}
              </span>
            ))}
          </div>
          <div style={{ display: "flex", gap: 20 }}>
            <a 
              href={p.github} 
              target="_blank" 
              rel="noopener noreferrer" 
              style={S.quietLink}
              onMouseEnter={e => e.currentTarget.style.color = "#4ade80"}
              onMouseLeave={e => e.currentTarget.style.color = "#444"}
            >
              frontend ↗
            </a>
            {p.backend && (
              <a 
                href={p.backend} 
                target="_blank" 
                rel="noopener noreferrer" 
                style={S.quietLink}
                onMouseEnter={e => e.currentTarget.style.color = "#a78bfa"}
                onMouseLeave={e => e.currentTarget.style.color = "#444"}
              >
                backend ↗
              </a>
            )}
          </div>
        </div>
      </div>
    </Fade>
  );
}

export default function ProjectSection() {
  return (
    <section id="projects" style={{ padding: "140px clamp(20px, 5vw, 64px)", background: "#040404" }}>
      <div style={{ maxWidth: 1080, margin: "0 auto" }}>
        <Fade>
          <span style={S.sectionLabel}>03 / projects</span>
        </Fade>
        <Fade delay={60}>
          <h2 style={{ ...S.sectionHeading, marginTop: 16, marginBottom: 12 }}>
            Built for the part<br />
            <span style={{ color: "#555" }}>after the demo ends.</span>
          </h2>
          <p style={{ fontSize: 13, color: "#333", fontFamily: "monospace", marginBottom: 52 }}>
            Each card includes a real engineering decision. Expand to see the trade-off. Click title for full details.
          </p>
        </Fade>
        
        {/* Project grid with responsive Tailwind overrides */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {PROJECTS.map((p, i) => (
            <ProjectCard key={p.id} p={p} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

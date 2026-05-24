import { useState } from "react";
import Fade from "./Fade";
import { CORE_STACK, DEPTH_META } from "../data/portfolioData";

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
};

function DepthBar({ level }) {
  const meta = DEPTH_META[level];
  return (
    <div style={{ display: "flex", gap: 3, alignItems: "center" }}>
      {[1, 2, 3, 4].map(i => (
        <div key={i} style={{
          width: 16,
          height: 3,
          background: i <= meta.bar ? meta.color : "#1a1a1a",
          transition: "background 0.2s",
        }} />
      ))}
      <span style={{ fontFamily: "monospace", fontSize: 9, color: meta.color, marginLeft: 6, letterSpacing: 1 }}>
        {meta.label}
      </span>
    </div>
  );
}

export default function Skills() {
  const [tooltip, setTooltip] = useState(null);

  return (
    <section id="stack" style={{ padding: "140px clamp(20px, 5vw, 64px)", background: "#030303" }}>
      <div style={{ maxWidth: 1080, margin: "0 auto" }}>
        <Fade>
          <span style={S.sectionLabel}>02 / stack</span>
        </Fade>
        <Fade delay={60}>
          <h2 style={{ ...S.sectionHeading, marginTop: 16, marginBottom: 12 }}>
            What I'd be comfortable<br />
            <span style={{ color: "#555" }}>whiteboarding tomorrow.</span>
          </h2>
          <p style={{ fontSize: 13, color: "#333", fontFamily: "monospace", marginBottom: 52 }}>
            Depth is honest. Hover any tool for context.
          </p>
        </Fade>

        {/* Stack grid with responsive Tailwind overrides */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {CORE_STACK.map((domain, di) => (
            <Fade key={domain.domain} delay={di * 70}>
              <div style={{ border: "1px solid #111", background: "#080808", height: "100%" }}>
                <div style={{
                  padding: "16px 20px",
                  borderBottom: "1px solid #111",
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                }}>
                  <span style={{ width: 6, height: 6, borderRadius: "50%", background: domain.color, flexShrink: 0 }} />
                  <span style={{ fontFamily: "monospace", fontSize: 11, color: domain.color, letterSpacing: 2 }}>
                    {domain.domain.toUpperCase()}
                  </span>
                </div>
                <div style={{ padding: "8px 0" }}>
                  {domain.tools.map(tool => (
                    <div
                      key={tool.name}
                      onMouseEnter={() => setTooltip(tool.name)}
                      onMouseLeave={() => setTooltip(null)}
                      style={{
                        padding: "10px 20px",
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        background: tooltip === tool.name ? "#0f0f0f" : "transparent",
                        cursor: "default",
                        transition: "background 0.15s",
                      }}
                    >
                      <div style={{ flex: 1, minWidth: 0, marginRight: 8 }}>
                        <div style={{ fontFamily: "monospace", fontSize: 12, color: tooltip === tool.name ? "#f0f0f0" : "#666" }}>
                          {tool.name}
                        </div>
                        {tooltip === tool.name && (
                          <div style={{ fontSize: 11, color: "#444", marginTop: 3, maxWidth: 220, lineHeight: 1.5 }}>
                            {tool.note}
                          </div>
                        )}
                      </div>
                      <DepthBar level={tool.depth} />
                    </div>
                  ))}
                </div>
              </div>
            </Fade>
          ))}
        </div>

        <Fade delay={280}>
          <div style={{ marginTop: 24, padding: "14px 20px", border: "1px solid #111", background: "#080808", display: "flex", gap: 32, flexWrap: "wrap" }}>
            {Object.entries(DEPTH_META).map(([key, meta]) => (
              <div key={key} style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <DepthBar level={key} />
                <span style={{ fontFamily: "monospace", fontSize: 10, color: "#333" }}>
                  {key === "primary" ? "daily driver, could teach it" : key === "strong" ? "built with it in production" : "used it, know the limits"}
                </span>
              </div>
            ))}
          </div>
        </Fade>
      </div>
    </section>
  );
}

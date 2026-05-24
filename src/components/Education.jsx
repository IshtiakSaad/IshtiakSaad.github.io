import Fade from "./Fade";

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

export default function Education() {
  return (
    <section id="education" style={{ padding: "140px clamp(20px, 5vw, 64px)", background: "#030303" }}>
      <div style={{ maxWidth: 1080, margin: "0 auto" }}>
        <Fade>
          <span style={S.sectionLabel}>04 / education</span>
        </Fade>
        <Fade delay={60}>
          <h2 style={{ ...S.sectionHeading, marginTop: 16, marginBottom: 16 }}>
            Non-CS degree.<br />
            <span style={{ color: "#4ade80" }}>Production systems.</span>
          </h2>
          <p style={{ fontSize: 13, color: "#444", lineHeight: 1.8, maxWidth: 600, marginBottom: 60 }}>
            Materials Science & Engineering at RUET taught rigorous systems thinking — failure analysis, load modeling, tolerances. Turns out distributed systems and structural engineering share the same core question: what breaks first, and why?
          </p>
        </Fade>

        <div>
          {[
            {
              period: "2020 – 2025",
              degree: "B.Sc. Materials Science & Engineering",
              school: "Rajshahi University of Engineering & Technology (RUET)",
              note: "Self-directed CS: distributed systems, databases, applied ML — built in parallel with the degree.",
              tags: ["TEDxRUET Organizer", "Formula Student — Mechanical Design", "Cybersecurity Club", "CAD Community"],
              primary: true,
            },
            {
              period: "2018 – 2020",
              degree: "Higher Secondary Certificate",
              school: "Gurudayal Govt. College",
              note: null,
              tags: [],
              primary: false,
            },
            {
              period: "– 2018",
              degree: "Secondary School Certificate",
              school: "Kishoreganj Govt. Boys' High School",
              note: null,
              tags: [],
              primary: false,
            },
          ].map((e, i) => (
            <Fade key={i} delay={i * 100}>
              <div 
                className="grid grid-cols-1 sm:grid-cols-[140px_1fr] gap-y-2 sm:gap-x-12"
                style={{
                  padding: "32px 0",
                  borderBottom: "1px solid #0f0f0f",
                  opacity: e.primary ? 1 : 0.5,
                }}
              >
                <div>
                  <div style={{ fontFamily: "monospace", fontSize: 11, color: "#333", lineHeight: 1.6 }}>
                    {e.period}
                  </div>
                </div>
                <div>
                  <h3 style={{ fontSize: 17, fontWeight: 700, color: "#e0ddd8", fontFamily: "'Georgia', serif", letterSpacing: -0.3, marginBottom: 5 }}>
                    {e.degree}
                  </h3>
                  <p style={{ fontFamily: "monospace", fontSize: 11, color: e.primary ? "#4ade80" : "#333", marginBottom: e.note ? 12 : 0 }}>
                    {e.school}
                  </p>
                  {e.note && (
                    <p style={{ fontSize: 13, color: "#555", lineHeight: 1.7, marginBottom: 14 }}>
                      {e.note}
                    </p>
                  )}
                  {e.tags.length > 0 && (
                    <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                      {e.tags.map(t => (
                        <span key={t} style={{ fontFamily: "monospace", fontSize: 10, border: "1px solid #1a1a1a", color: "#444", padding: "3px 10px" }}>
                          {t}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </Fade>
          ))}
        </div>
      </div>
    </section>
  );
}
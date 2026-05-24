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

export default function AboutMe() {
  return (
    <section id="about" style={{ 
      padding: "140px clamp(20px, 5vw, 64px)", 
      maxWidth: 1080, 
      margin: "0 auto",
      background: "#040404"
    }}>
      <Fade>
        <span style={S.sectionLabel}>01 / about</span>
      </Fade>

      <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: "40px", marginTop: 48, alignItems: "start" }}>
        {/* Responsive grid setup for about page */}
        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }} className="grid grid-cols-1 md:grid-cols-2 gap-x-20">
          <div>
            <Fade delay={60}>
              <h2 style={{ ...S.sectionHeading, marginBottom: 32 }}>
                I optimize for<br />
                <span style={{ color: "#4ade80" }}>boring operations.</span>
              </h2>
            </Fade>
            {[
              "I work at the intersection of systems engineering and applied AI. Not demos — systems that stay upright when traffic spikes, data gets messy, and assumptions turn out to be wrong.",
              "I design APIs assuming they'll be abused by clients, edge cases, and future developers who didn't read the docs. I design systems assuming they'll fail — because they will. The goal is survivability under pressure, not elegance in isolation.",
              "I care about transactional integrity, idempotency, and consistency because once users trust a system with their data, you don't get to hand-wave mistakes away. Background jobs matter. Caching isn't optional. Observability stops being a 'later' problem the moment something breaks in production.",
            ].map((p, i) => (
              <Fade key={i} delay={100 + i * 80}>
                <p style={{ fontSize: 15, color: i === 0 ? "#888" : "#555", lineHeight: 1.9, marginBottom: 22 }}>
                  {p}
                </p>
              </Fade>
            ))}
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "16px", marginTop: "24px" }} className="md:mt-0">
            <Fade delay={150}>
              {/* Engineering philosophy card */}
              <div style={{ border: "1px solid #161616", background: "#0a0a0a", marginBottom: 16 }}>
                <div style={{ padding: "14px 20px", borderBottom: "1px solid #111", fontFamily: "monospace", fontSize: 10, color: "#333", letterSpacing: 2 }}>
                  ENGINEERING PRINCIPLES
                </div>
                <div style={{ padding: "20px" }}>
                  {[
                    ["Data modeling", "before endpoints"],
                    ["Failure modes", "before happy paths"],
                    ["Migrations", "before features"],
                    ["Idempotency", "not an afterthought"],
                  ].map(([k, v]) => (
                    <div key={k} style={{ display: "flex", justifyContent: "space-between", padding: "9px 0", borderBottom: "1px solid #0f0f0f" }}>
                      <span style={{ fontFamily: "monospace", fontSize: 11, color: "#4ade80" }}>{k}</span>
                      <span style={{ fontFamily: "monospace", fontSize: 11, color: "#444" }}>{v}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Beyond code */}
              <div style={{ border: "1px solid #161616", background: "#0a0a0a" }}>
                <div style={{ padding: "14px 20px", borderBottom: "1px solid #111", fontFamily: "monospace", fontSize: 10, color: "#333", letterSpacing: 2 }}>
                  BEYOND CODE
                </div>
                <div style={{ padding: "20px" }}>
                  {[
                    "Formula Student — mechanical design, Team Crack Platoon - RUET",
                    "TEDxRUET — Lead, Event Organizing & Tech Operations",
                    "Cybersecurity & CAD communities",
                    "Occasional debater, consistent learner",
                  ].map((item, i) => (
                    <div key={i} style={{ fontSize: 12, color: "#444", lineHeight: 1.7, paddingBottom: 6 }}>
                      — {item}
                    </div>
                  ))}
                </div>
              </div>
            </Fade>
          </div>
        </div>
      </div>
    </section>
  );
}

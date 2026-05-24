import { useState, useCallback } from "react";
import Fade from "./Fade";

const S = {
  sectionLabel: {
    fontFamily: "monospace",
    fontSize: 10,
    color: "#333",
    letterSpacing: 3,
    textTransform: "uppercase",
  },
};

export default function ContactInfo() {
  const [copied, setCopied] = useState(false);
  const copy = useCallback(() => {
    navigator.clipboard.writeText("ishtiak.m.saad@gmail.com");
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  }, []);

  return (
    <section id="contact" style={{ padding: "140px clamp(20px, 5vw, 64px) 100px", background: "#040404" }}>
      <div style={{ maxWidth: 1080, margin: "0 auto" }}>
        <Fade>
          <span style={S.sectionLabel}>05 / contact</span>
        </Fade>

        {/* Responsive layout wrapper */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20 mt-12 items-start">
          <Fade delay={60}>
            <div>
              <h2 style={{ 
                fontSize: "clamp(40px, 5.5vw, 66px)", 
                fontWeight: 800, 
                letterSpacing: -2.5, 
                lineHeight: 1, 
                fontFamily: "'Georgia', serif", 
                color: "#f0ede8", 
                marginBottom: 32 
              }}>
                Let's build<br />
                something that<br />
                <span style={{ color: "#4ade80" }}>stays alive.</span>
              </h2>
              <p style={{ fontSize: 14, color: "#555", lineHeight: 1.8, maxWidth: 360 }}>
                I'm looking for engineering roles where backend systems and applied AI overlap — teams that value resilience over velocity and think past the demo.
              </p>
            </div>
          </Fade>

          <Fade delay={120}>
            <div>
              {/* Contact details */}
              <div style={{ borderTop: "1px solid #111" }}>
                {[
                  { label: "email", value: "ishtiak.m.saad@gmail.com", href: "mailto:ishtiak.m.saad@gmail.com", action: copy, actionLabel: copied ? "✓ copied" : "copy" },
                  { label: "whatsapp", value: "+880 1876-961930", href: "https://wa.me/8801876961930" },
                  { label: "linkedin", value: "/in/ishtiaksaad", href: "https://linkedin.com/in/ishtiaksaad" },
                  { label: "github", value: "IshtiakSaad", href: "https://github.com/IshtiakSaad" },
                ].map(c => (
                  <div key={c.label} style={{
                    display: "flex", 
                    justifyContent: "space-between", 
                    alignItems: "center",
                    padding: "16px 0", 
                    borderBottom: "1px solid #0d0d0d",
                  }}>
                    <span style={{ fontFamily: "monospace", fontSize: 10, color: "#333", letterSpacing: 2, textTransform: "uppercase" }}>
                      {c.label}
                    </span>
                    <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                      <a href={c.href} target="_blank" rel="noopener noreferrer"
                        style={{ fontFamily: "monospace", fontSize: 12, color: "#666", textDecoration: "none", transition: "color 0.2s" }}
                        onMouseEnter={e => e.currentTarget.style.color = "#f0f0f0"}
                        onMouseLeave={e => e.currentTarget.style.color = "#666"}
                      >
                        {c.value}
                      </a>
                      {c.action && (
                        <button onClick={c.action} style={{
                          fontFamily: "monospace", 
                          fontSize: 9, 
                          color: copied ? "#4ade80" : "#2a2a2a",
                          background: "none", 
                          border: `1px solid ${copied ? "#4ade8033" : "#1a1a1a"}`,
                          padding: "3px 8px", 
                          cursor: "pointer", 
                          transition: "all 0.2s", 
                          letterSpacing: 1,
                        }}>
                          {c.actionLabel}
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* What I'm looking for */}
              <div style={{ marginTop: 24, padding: "24px", border: "1px solid #111", background: "#060606" }}>
                <div style={{ fontFamily: "monospace", fontSize: 10, color: "#4ade80", letterSpacing: 2, marginBottom: 16 }}>
                  SPECIFICALLY INTERESTED IN
                </div>
                {[
                  "Backend-heavy roles in distributed / cloud-native systems",
                  "ML engineering or applied AI infrastructure",
                  "Teams where reliability is a first-class concern",
                  "Remote — open to async-first environments",
                ].map((item, i) => (
                  <div key={i} style={{ display: "flex", gap: 10, marginBottom: 10, fontSize: 12, color: "#555", lineHeight: 1.6, alignItems: "flex-start" }}>
                    <span style={{ color: "#4ade80", fontFamily: "monospace", flexShrink: 0, marginTop: 2 }}>→</span>
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </Fade>
        </div>
      </div>
    </section>
  );
}

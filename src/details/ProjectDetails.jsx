import { useParams, Link, useNavigate } from "react-router-dom";
import { useEffect } from "react";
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
  backLink: {
    fontFamily: "monospace",
    fontSize: 11,
    color: "#666",
    textDecoration: "none",
    letterSpacing: 1,
    transition: "color 0.2s",
    display: "inline-flex",
    alignItems: "center",
    gap: 8,
    marginBottom: 40,
    background: "none",
    border: "none",
    cursor: "pointer",
  },
  quietLink: {
    fontFamily: "monospace",
    fontSize: 11,
    color: "#444",
    textDecoration: "none",
    letterSpacing: 1,
    transition: "color 0.2s",
    display: "inline-flex",
    alignItems: "center",
    gap: 6,
  },
};

export default function ProjectDetails() {
  const { projectId } = useParams();
  const navigate = useNavigate();
  const project = PROJECTS.find((p) => p.id === projectId);

  // Scroll to top on route mount
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [projectId]);

  if (!project) {
    return (
      <div style={{
        minHeight: "80vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        background: "#040404",
        color: "#ccc",
        fontFamily: "monospace"
      }}>
        <p style={{ color: "#ef4444", marginBottom: 20 }}>Project not found.</p>
        <Link to="/#projects" style={{ color: "#4ade80", textDecoration: "underline" }}>
          Back to home
        </Link>
      </div>
    );
  }

  const handleBack = () => {
    // If there is history, navigate back, otherwise go to homepage projects section
    if (window.history.length > 1) {
      navigate(-1);
    } else {
      navigate("/#projects");
    }
  };

  return (
    <div style={{ 
      minHeight: "85vh", 
      background: "#040404", 
      color: "#ccc",
      padding: "100px clamp(20px, 5vw, 64px) 140px"
    }}>
      <div style={{ maxWidth: 900, margin: "0 auto" }}>
        
        {/* Back Link */}
        <button 
          onClick={handleBack} 
          style={S.backLink}
          onMouseEnter={e => e.currentTarget.style.color = "#4ade80"}
          onMouseLeave={e => e.currentTarget.style.color = "#666"}
        >
          ← back to work
        </button>

        {/* Header Section */}
        <header style={{ borderBottom: "1px solid #141414", paddingBottom: 40, marginBottom: 48 }}>
          <div style={{ 
            fontFamily: "monospace", 
            fontSize: 11, 
            color: project.accentColor, 
            letterSpacing: 2, 
            textTransform: "uppercase",
            marginBottom: 16
          }}>
            {project.domain}
          </div>
          <h1 style={{ 
            fontSize: "clamp(36px, 5vw, 60px)", 
            fontWeight: 800, 
            fontFamily: "'Georgia', serif", 
            color: "#f0ede8", 
            letterSpacing: -1.5,
            lineHeight: 1.1,
            marginBottom: 16
          }}>
            {project.name}
          </h1>
          <p style={{ 
            fontSize: 14, 
            color: "#666", 
            fontFamily: "monospace", 
            lineHeight: 1.6 
          }}>
            {project.tagline}
          </p>
        </header>

        {/* Project details content grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          
          {/* Main Details (Col-span-2) */}
          <div className="md:col-span-2" style={{ display: "flex", flexDirection: "column", gap: 32 }}>
            <div>
              <div style={{ fontFamily: "monospace", fontSize: 10, color: "#333", letterSpacing: 2, textTransform: "uppercase", marginBottom: 16 }}>
                PROJECT OVERVIEW
              </div>
              <p style={{ fontSize: 15, color: "#888", lineHeight: 1.9 }}>
                {project.description}
              </p>
            </div>

            {/* Engineering Note Card */}
            <div style={{ border: "1px solid #161616", background: "#0a0a0a" }}>
              <div style={{ 
                padding: "14px 20px", 
                borderBottom: "1px solid #111", 
                fontFamily: "monospace", 
                fontSize: 10, 
                color: "#4ade80", 
                letterSpacing: 2 
              }}>
                ENGINEERING DECISION
              </div>
              <div style={{ padding: "20px" }}>
                <h4 style={{ 
                  fontFamily: "monospace", 
                  fontSize: 13, 
                  color: "#f0f0f0", 
                  marginBottom: 12 
                }}>
                  {project.engineeringNote.decision}
                </h4>
                <p style={{ 
                  fontSize: 13, 
                  color: "#555", 
                  lineHeight: 1.8, 
                  fontFamily: "monospace" 
                }}>
                  {project.engineeringNote.why}
                </p>
              </div>
            </div>
          </div>

          {/* Sidebar Metrics/Details (Col-span-1) */}
          <div style={{ display: "flex", flexDirection: "column", gap: 32 }}>
            {/* Tech stack list */}
            <div>
              <div style={{ fontFamily: "monospace", fontSize: 10, color: "#333", letterSpacing: 2, textTransform: "uppercase", marginBottom: 16 }}>
                TECHNOLOGY STACK
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                {project.stack.map(t => (
                  <span key={t} style={{ 
                    fontFamily: "monospace", 
                    fontSize: 11, 
                    background: "#080808", 
                    border: "1px solid #111", 
                    color: "#666", 
                    padding: "4px 12px" 
                  }}>
                    {t}
                  </span>
                ))}
              </div>
            </div>

            {/* Repository links */}
            <div>
              <div style={{ fontFamily: "monospace", fontSize: 10, color: "#333", letterSpacing: 2, textTransform: "uppercase", marginBottom: 16 }}>
                REPOSITORIES
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                <a 
                  href={project.github} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  style={S.quietLink}
                  onMouseEnter={e => e.currentTarget.style.color = "#4ade80"}
                  onMouseLeave={e => e.currentTarget.style.color = "#444"}
                >
                  frontend code ↗
                </a>
                {project.backend && (
                  <a 
                    href={project.backend} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    style={S.quietLink}
                    onMouseEnter={e => e.currentTarget.style.color = "#a78bfa"}
                    onMouseLeave={e => e.currentTarget.style.color = "#444"}
                  >
                    backend code ↗
                  </a>
                )}
              </div>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}

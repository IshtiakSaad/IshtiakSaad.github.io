import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import useActiveSection from "../hooks/useActiveSection";
import { scrollTo } from "../utils/scroll";

const NAV = [
  { id: "about",     label: "about"      },
  { id: "stack",     label: "stack"      },
  { id: "projects",  label: "projects"   },
  { id: "education", label: "education"  },
  { id: "contact",   label: "contact"    },
];

const S = {
  logoBtn: {
    background: "none",
    border: "none",
    cursor: "pointer",
    fontFamily: "monospace",
    fontSize: 13,
    letterSpacing: 1,
    display: "flex",
    alignItems: "center",
  },
  navBtn: {
    background: "none",
    border: "none",
    cursor: "pointer",
    fontFamily: "monospace",
    fontSize: 11,
    letterSpacing: 1.5,
    textTransform: "lowercase",
    transition: "color 0.2s",
    padding: "2px 0",
  },
  resumeLink: {
    fontFamily: "monospace",
    fontSize: 11,
    border: "1px solid rgba(74, 222, 128, 0.2)",
    color: "#4ade80",
    padding: "6px 14px",
    textDecoration: "none",
    letterSpacing: 1,
    transition: "all 0.2s",
  },
};

export default function Navbar() {
  const active = useActiveSection();
  const [scrolled, setScrolled] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  const handleNav = (id) => {
    if (location.pathname !== "/") {
      navigate(`/#${id}`);
    } else {
      scrollTo(id);
    }
  };

  const handleLogoClick = () => {
    if (location.pathname !== "/") {
      navigate("/#hero");
    } else {
      scrollTo("hero");
    }
  };

  return (
    <header style={{
      position: "fixed",
      top: 0,
      left: 0,
      right: 0,
      zIndex: 200,
      height: 56,
      background: scrolled ? "rgba(4,4,4,0.94)" : "transparent",
      backdropFilter: scrolled ? "blur(20px)" : "none",
      borderBottom: scrolled ? "1px solid #141414" : "1px solid transparent",
      transition: "all 0.35s ease",
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      padding: "0 clamp(20px, 5vw, 64px)",
    }}>
      <button onClick={handleLogoClick} style={S.logoBtn}>
        <span style={{ color: "#4ade80" }}>IS</span>
        <span style={{ color: "#333", margin: "0 4px" }}>/</span>
        <span style={{ color: "#666" }}>backend · ai</span>
      </button>

      <nav style={{ display: "flex", alignItems: "center", gap: 28 }}>
        {NAV.map(n => (
          <button key={n.id} onClick={() => handleNav(n.id)} style={{
            ...S.navBtn,
            color: active === n.id ? "#f0f0f0" : "#3a3a3a",
            borderBottom: active === n.id ? "1px solid #4ade80" : "1px solid transparent",
            paddingBottom: 2,
          }}>
            {n.label}
          </button>
        ))}
        <a
          href="https://drive.google.com/file/d/16lk6FfJ2pBPmDxcxzsUoRuHYJ6Gz9xFG/view?usp=sharing"
          style={S.resumeLink}
          target="_blank"
          onMouseEnter={e => { e.currentTarget.style.background = "#4ade80"; e.currentTarget.style.color = "#000"; }}
          onMouseLeave={e => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = "#4ade80"; }}
        >
          résumé ↗
        </a>
      </nav>
    </header>
  );
}

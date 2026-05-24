import { useNavigate, useLocation } from "react-router-dom";
import { scrollTo } from "../utils/scroll";

export default function Footer() {
  const navigate = useNavigate();
  const location = useLocation();

  const handleBackToTop = () => {
    if (location.pathname !== "/") {
      navigate("/#hero");
    } else {
      scrollTo("hero");
    }
  };

  return (
    <footer style={{
      borderTop: "1px solid #0d0d0d",
      padding: "28px clamp(20px, 5vw, 64px)",
      display: "flex", 
      justifyContent: "space-between", 
      alignItems: "center", 
      flexWrap: "wrap", 
      gap: 12,
      background: "#040404"
    }}>
      <span style={{ fontFamily: "monospace", fontSize: 10, color: "#222" }}>
        © {new Date().getFullYear()} Ishtiak Saad
      </span>
      <button 
        onClick={handleBackToTop} 
        style={{ 
          background: "none", 
          border: "none", 
          cursor: "pointer", 
          fontFamily: "monospace", 
          fontSize: 10, 
          color: "#222", 
          transition: "color 0.2s" 
        }}
        onMouseEnter={e => e.currentTarget.style.color = "#4ade80"}
        onMouseLeave={e => e.currentTarget.style.color = "#222"}
      >
        back to top ↑
      </button>
    </footer>
  );
}

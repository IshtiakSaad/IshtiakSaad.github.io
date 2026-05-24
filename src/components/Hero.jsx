import { useRef, useEffect } from "react";
import { scrollTo } from "../utils/scroll";

const S = {
  ctaPrimary: {
    background: "#4ade80",
    color: "#000",
    border: "none",
    padding: "12px 28px",
    fontSize: 12,
    fontFamily: "monospace",
    letterSpacing: 1.5,
    cursor: "pointer",
    transition: "background 0.2s",
    textTransform: "lowercase",
  },
  ctaGhost: {
    background: "transparent",
    color: "#555",
    border: "1px solid #222",
    padding: "12px 28px",
    fontSize: 12,
    fontFamily: "monospace",
    letterSpacing: 1.5,
    cursor: "pointer",
    transition: "all 0.2s",
    textTransform: "lowercase",
  },
  quietLink: {
    fontFamily: "monospace",
    fontSize: 10,
    color: "#2e2e2e",
    textDecoration: "none",
    letterSpacing: 1,
    transition: "color 0.2s",
  },
};

// ─── NETWORK CANVAS ───────────────────────────────────────────────────────────
// Animated distributed-system topology: nodes + edges + data packets
// Mouse repels nearby nodes. Reflects the backend/AI identity directly.

function NetworkCanvas() {
  const canvasRef = useRef(null);
  const mouse = useRef({ x: -9999, y: -9999 });
  const rafRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");

    // ── sizing ──────────────────────────────────────────────────────────────
    let W, H;
    const resize = () => {
      W = canvas.width  = canvas.offsetWidth;
      H = canvas.height = canvas.offsetHeight;
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    // ── node definitions ────────────────────────────────────────────────────
    const NODE_DEFS = [
      { label: "API Gateway",     role: "gateway", cx: 0.50, cy: 0.22, color: "#4ade80",  r: 7  },
      { label: "Auth Service",    role: "service", cx: 0.22, cy: 0.42, color: "#60a5fa",  r: 5  },
      { label: "RAG Pipeline",    role: "ai",      cx: 0.78, cy: 0.42, color: "#a78bfa",  r: 6  },
      { label: "PostgreSQL",      role: "db",      cx: 0.20, cy: 0.68, color: "#fb923c",  r: 5  },
      { label: "Vector Store",    role: "db",      cx: 0.50, cy: 0.72, color: "#a78bfa",  r: 5  },
      { label: "Redis Cache",     role: "cache",   cx: 0.35, cy: 0.55, color: "#fbbf24",  r: 4  },
      { label: "LLM API",         role: "ai",      cx: 0.80, cy: 0.68, color: "#a78bfa",  r: 5  },
      { label: "Worker Queue",    role: "queue",   cx: 0.65, cy: 0.55, color: "#4ade80",  r: 4  },
      { label: "Client App",      role: "client",  cx: 0.50, cy: 0.06, color: "#60a5fa",  r: 4  },
    ];

    // ── edges ───────────────────────────────────────────────────────────────
    const EDGES = [
      [8, 0], [0, 1], [0, 2], [0, 7], [1, 3], [1, 5],
      [2, 6], [2, 4], [7, 4], [5, 3], [6, 4],
    ];

    // ── build live nodes ────────────────────────────────────────────────────
    let nodes = NODE_DEFS.map(d => ({
      ...d,
      x: 0, y: 0,
      dx: (Math.random() - 0.5) * 0.18,
      dy: (Math.random() - 0.5) * 0.18,
      ox: 0, oy: 0,
      pulse: Math.random() * Math.PI * 2,
      alpha: 0,
    }));

    // ── packets ─────────────────────────────────────────────────────────────
    let packets = [];
    const spawnPacket = () => {
      const edgeIdx = Math.floor(Math.random() * EDGES.length);
      const [from, to] = EDGES[edgeIdx];
      const isAI = nodes[from].role === "ai" || nodes[to].role === "ai";
      packets.push({
        from, to,
        t: 0,
        speed: 0.004 + Math.random() * 0.004,
        color: isAI ? "#a78bfa" : "#4ade80",
        size: 2 + Math.random() * 1.5,
      });
    };
    for (let i = 0; i < 6; i++) spawnPacket();

    // ── mouse ────────────────────────────────────────────────────────────────
    const onMove = e => {
      const rect = canvas.getBoundingClientRect();
      mouse.current = { x: e.clientX - rect.left, y: e.clientY - rect.top };
    };
    canvas.addEventListener("mousemove", onMove);

    // ── draw ────────────────────────────────────────────────────────────────
    let last = 0;
    const draw = ts => {
      const dt = Math.min(ts - last, 32);
      last = ts;

      ctx.clearRect(0, 0, W, H);

      // update node positions
      nodes.forEach(n => {
        n.ox += n.dx * dt * 0.06;
        n.oy += n.dy * dt * 0.06;
        if (Math.abs(n.ox) > 22) n.dx *= -1;
        if (Math.abs(n.oy) > 22) n.dy *= -1;

        n.x = n.cx * W + n.ox;
        n.y = n.cy * H + n.oy;

        const mdx = n.x - mouse.current.x;
        const mdy = n.y - mouse.current.y;
        const md  = Math.sqrt(mdx * mdx + mdy * mdy);
        if (md < 90 && md > 0) {
          const force = (90 - md) / 90 * 1.6;
          n.x += (mdx / md) * force * 12;
          n.y += (mdy / md) * force * 12;
        }

        n.pulse += dt * 0.0018;
        n.alpha  = Math.min(n.alpha + dt * 0.003, 1);
      });

      // draw edges
      EDGES.forEach(([fi, ti]) => {
        const f = nodes[fi], t = nodes[ti];
        const grad = ctx.createLinearGradient(f.x, f.y, t.x, t.y);
        grad.addColorStop(0, f.color + "22");
        grad.addColorStop(1, t.color + "22");
        ctx.beginPath();
        ctx.moveTo(f.x, f.y);
        ctx.lineTo(t.x, t.y);
        ctx.strokeStyle = grad;
        ctx.lineWidth   = 1;
        ctx.stroke();
      });

      // draw packets
      packets.forEach(p => {
        p.t += p.speed;
        const f  = nodes[p.from], t = nodes[p.to];
        const px = f.x + (t.x - f.x) * p.t;
        const py = f.y + (t.y - f.y) * p.t;
        ctx.beginPath();
        ctx.arc(px, py, p.size + 1.5, 0, Math.PI * 2);
        ctx.fillStyle = p.color + "18";
        ctx.fill();
        ctx.beginPath();
        ctx.arc(px, py, p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.color + "cc";
        ctx.fill();
      });
      packets = packets.filter(p => p.t < 1);
      if (Math.random() < 0.022) spawnPacket();

      // draw nodes
      nodes.forEach(n => {
        const pulseFactor = 1 + Math.sin(n.pulse) * 0.18;
        const glow = n.r * 3.5 * pulseFactor;

        const radGrad = ctx.createRadialGradient(n.x, n.y, 0, n.x, n.y, glow);
        radGrad.addColorStop(0, n.color + "28");
        radGrad.addColorStop(1, n.color + "00");
        ctx.beginPath();
        ctx.arc(n.x, n.y, glow, 0, Math.PI * 2);
        ctx.fillStyle = radGrad;
        ctx.fill();

        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r * pulseFactor + 3, 0, Math.PI * 2);
        ctx.strokeStyle = n.color + "33";
        ctx.lineWidth   = 1;
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r * pulseFactor, 0, Math.PI * 2);
        ctx.fillStyle = n.color + "dd";
        ctx.fill();

        const ldx  = n.x - mouse.current.x;
        const ldy  = n.y - mouse.current.y;
        const ldist = Math.sqrt(ldx * ldx + ldy * ldy);
        const labelAlpha = ldist < 80 ? 1 : (n.role === "gateway" || n.role === "client" ? 0.55 : 0.22);

        ctx.font      = "10px 'Courier New', monospace";
        ctx.fillStyle = n.color + Math.round(labelAlpha * 255).toString(16).padStart(2, "0");
        ctx.textAlign = "center";
        ctx.fillText(n.label, n.x, n.y - n.r * pulseFactor - 8);
      });

      rafRef.current = requestAnimationFrame(draw);
    };

    rafRef.current = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(rafRef.current);
      canvas.removeEventListener("mousemove", onMove);
      ro.disconnect();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: "absolute",
        inset: 0,
        width: "100%",
        height: "100%",
        opacity: 0.85,
        animation: "canvasFadeIn 1.8s ease both",
      }}
    />
  );
}

export default function Hero() {
  return (
    <section id="hero" style={{
      minHeight: "100vh",
      display: "flex",
      alignItems: "center",
      padding: "80px clamp(20px, 5vw, 64px) 60px",
      position: "relative",
      overflow: "hidden",
      background: "#040404"
    }}>

      {/* Animated network — full background */}
      <NetworkCanvas />

      {/* Dark radial vignette so text stays readable */}
      <div aria-hidden style={{
        position: "absolute",
        inset: 0,
        pointerEvents: "none",
        background: "radial-gradient(ellipse 70% 80% at 70% 50%, transparent 30%, #040404 100%)",
      }} />

      {/* Content sits on top */}
      <div style={{ position: "relative", zIndex: 2, maxWidth: 1080, width: "100%", margin: "0 auto" }}>

        {/* Discipline label */}
        <div style={{
          fontFamily: "monospace",
          fontSize: 11,
          letterSpacing: 4,
          color: "#3a3a3a",
          textTransform: "uppercase",
          marginBottom: 32,
          animation: "heroFade 0.6s 0.4s ease both",
          opacity: 0,
          animationFillMode: "forwards",
          display: "flex",
          alignItems: "center",
          gap: 12,
        }}>
          <span style={{ display: "inline-block", width: 24, height: 1, background: "#4ade80" }} />
          Backend Systems · Applied AI
          <span style={{ display: "inline-block", width: 24, height: 1, background: "#4ade80" }} />
        </div>

        {/* Main headline */}
        <h1 style={{
          fontSize: "clamp(52px, 8.5vw, 110px)",
          fontWeight: 800,
          letterSpacing: "-0.04em",
          lineHeight: 0.95,
          fontFamily: "'Georgia', 'Times New Roman', serif",
          color: "#f0ede8",
          animation: "heroFade 0.7s 0.55s ease both",
          opacity: 0,
          animationFillMode: "forwards",
          marginBottom: 40,
        }}>
          Ishtiak<br />
          <span style={{ WebkitTextStroke: "1px #2e2e2e", color: "transparent" }}>Saad</span>
        </h1>

        {/* Two-column descriptor */}
        <div style={{
          maxWidth: 800,
          animation: "heroFade 0.7s 0.72s ease both",
          opacity: 0,
          animationFillMode: "forwards",
          borderTop: "1px solid #141414",
          paddingTop: 32,
        }} className="grid grid-cols-1 md:grid-cols-2 gap-y-6 md:gap-x-20">
          <div>
            <p style={{ fontSize: 15, color: "#777", lineHeight: 1.8 }}>
              I build distributed systems and AI-augmented backends designed to stay alive after launch — not just pass a demo.
            </p>
          </div>
          <div className="border-t pt-6 md:border-t-0 md:pt-0 md:border-l md:pl-10" style={{ borderColor: "#141414" }}>
            <div style={{ fontFamily: "monospace", fontSize: 11, color: "#333", letterSpacing: 2, marginBottom: 14 }}>
              CURRENT FOCUS
            </div>
            {[
              "Containerized service-oriented platforms",
              "RAG pipelines + semantic search systems",
              "Resilient auth & authorization layers",
            ].map((line, i) => (
              <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: 10, marginBottom: 8 }}>
                <span style={{ color: "#4ade80", fontFamily: "monospace", fontSize: 11, marginTop: 3, flexShrink: 0 }}>→</span>
                <span style={{ fontSize: 13, color: "#555", lineHeight: 1.6 }}>{line}</span>
              </div>
            ))}
          </div>
        </div>

        {/* CTA row */}
        <div style={{
          display: "flex",
          gap: 16,
          marginTop: 40,
          alignItems: "center",
          flexWrap: "wrap",
          animation: "heroFade 0.7s 0.88s ease both",
          opacity: 0,
          animationFillMode: "forwards",
        }}>
          <button onClick={() => scrollTo("projects")} style={S.ctaPrimary}
            onMouseEnter={e => e.currentTarget.style.background = "#22c55e"}
            onMouseLeave={e => e.currentTarget.style.background = "#4ade80"}
          >
            see the work
          </button>
          <button onClick={() => scrollTo("contact")} style={S.ctaGhost}
            onMouseEnter={e => { e.currentTarget.style.borderColor = "#555"; e.currentTarget.style.color = "#f0f0f0"; }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = "#222"; e.currentTarget.style.color = "#555"; }}
          >
            get in touch
          </button>
          <span style={{ fontFamily: "monospace", fontSize: 11, color: "#2a2a2a", marginLeft: 8 }}>
            <span style={{ display: "inline-block", width: 6, height: 6, borderRadius: "50%", background: "#4ade80", marginRight: 7, verticalAlign: "middle" }} />
            open to work · remote
          </span>
        </div>

        {/* Quick links */}
        <div style={{
          display: "flex",
          gap: 28,
          marginTop: 56,
          animation: "heroFade 0.7s 1.0s ease both",
          opacity: 0,
          animationFillMode: "forwards",
          borderTop: "1px solid #0f0f0f",
          paddingTop: 28,
        }}>
          {[
            { label: "github.com/IshtiakSaad",       href: "https://github.com/IshtiakSaad" },
            { label: "linkedin.com/in/ishtiaksaad",   href: "https://linkedin.com/in/ishtiaksaad" },
            { label: "ishtiak.m.saad@gmail.com",      href: "mailto:ishtiak.m.saad@gmail.com" },
          ].map(l => (
            <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" style={S.quietLink}
              onMouseEnter={e => e.currentTarget.style.color = "#4ade80"}
              onMouseLeave={e => e.currentTarget.style.color = "#2e2e2e"}
            >
              {l.label}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

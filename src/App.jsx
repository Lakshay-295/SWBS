import { useState, useEffect, useRef } from "react";

const NAV_LINKS = ["About", "Research", "Publications", "Team", "Contact"];

const PUBLICATIONS = [
  {
    title: "Wireless Silent Speech Interface Using Multi-Channel Textile EMG Sensors Integrated into headphones",
    journal: "IEEE Transactions on Instrumentation and Measurement"
    year: "2026",",
    tag: "Flagship",
    color: "#0ea5e9",
  },
  {
    title: "Textile‑based electrodes for long‑term electrocardiogram monitoring",
    journal: "Journal of Materials Science: Materials in Electronics",
    year: "2025",
    tag: "Healthcare",
    color: "#6366f1",
  },
  {
    title: "Biocompatible Light Guide-Assisted wearable Devices for Enhanced UV Light Delivery in  Deep Skin",
    journal: "Advanced Functional Materials",
    year: "2021",
    tag: "wearable device",
    color: "#14b8a6",
  },
{
    title: "Wireless multilateral devices for optogenetic studies of individual and social behaviors",
    journal: "Nature Neuroscience",
    year: "2021",
    tag: "Neurotech",
    color: "#14b8a6",
  },
{
    title: "Sweat-activated microfluidic batteries as biocompatible, flexible energy sources for epidermal electronics",
    journal: "Nature Electronics",
    year: "2020",
    tag: "Wearable device",
    color: "#14b8a6",
  },
  {
    title: "Fabrication of three dimensional patterns of wide dimensional range using microbes and their applications.",
    journal: "Scientific Reports",
    year: "2015",
    tag: "Unconventional fabrication",
    color: "#14b8a6",
  },
  
];

const RESEARCH_AREAS = [
  {
    icon: "⬡",
    title: "Soft Bioelectronics",
    desc: "Flexible, stretchable, skin-compatible systems for continuous physiological monitoring and next-gen healthcare applications.",
    accent: "#0ea5e9",
  },
  {
    icon: "◈",
    title: "Silent Speech Interfaces",
    desc: "Wearable EMG + machine learning pipelines enabling speech restoration and assistive communication for people with speech impairments.",
    accent: "#6366f1",
  },
  {
    icon: "◎",
    title: "Wearable AI",
    desc: "Embedded intelligence for edge biosignal processing — making healthcare insights available at the point of wear.",
    accent: "#14b8a6",
  },
  {
    icon: "⬬",
    title: "Neuroengineering",
    desc: "Multimodal EMG, EEG, and neural recording interfaces for rehabilitation and brain–computer interaction research.",
    accent: "#f59e0b",
  },
  {
    icon: "◇",
    title: "Rehabilitation Tech",
    desc: "Translational systems bridging engineering and clinical medicine for motor recovery and human–machine interfaces.",
    accent: "#ec4899",
  },
  {
    icon: "◉",
    title: "Translational Medicine",
    desc: "From bench to bedside — collaborating with clinicians and industry to bring lab innovations to real healthcare contexts.",
    accent: "#22d3ee",
  },
];

const TEAM = [
  {
    initials: "SM",
    name: "Dr. Sunita Mehta",
    role: "Principal Investigator",
    detail: "Faculty Lead & Research Mentor",
    color: "#0ea5e9",
  },
  {
    initials: "RS",
    name: "Research Scholars",
    role: "PhD & Masters Students",
    detail: "Core Lab Members",
    color: "#6366f1",
  },
  {
    initials: "CP",
    name: "Clinical Partners",
    role: "Collaborators",
    detail: "Healthcare & Industry",
    color: "#14b8a6",
  },
];

const STATS = [
  { val: "10+", label: "Active Projects" },
  { val: "20+", label: "Publications" },
  { val: "5+", label: "Clinical Collaborations" },
  { val: "3", label: "Core Research Themes" },
];

function useInView(threshold = 0.15) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return [ref, visible];
}

function AnimSection({ children, className = "", delay = 0 }) {
  const [ref, visible] = useInView();
  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(32px)",
        transition: `opacity 0.7s ease ${delay}ms, transform 0.7s ease ${delay}ms`,
      }}
    >
      {children}
    </div>
  );
}

function CircuitLines() {
  return (
    <svg
      style={{ position: "absolute", inset: 0, width: "100%", height: "100%", opacity: 0.07, pointerEvents: "none" }}
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <pattern id="circ" x="0" y="0" width="80" height="80" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="1.5" fill="#60a5fa" />
          <line x1="2" y1="2" x2="80" y2="2" stroke="#60a5fa" strokeWidth="0.5" />
          <line x1="2" y1="2" x2="2" y2="80" stroke="#60a5fa" strokeWidth="0.5" />
          <circle cx="40" cy="40" r="2" fill="none" stroke="#60a5fa" strokeWidth="0.8" />
          <circle cx="40" cy="40" r="5" fill="none" stroke="#60a5fa" strokeWidth="0.4" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#circ)" />
    </svg>
  );
}

function HexGlyph({ color = "#0ea5e9", size = 80 }) {
  const pts = (n, r, cx, cy) =>
    Array.from({ length: n }, (_, i) => {
      const a = (Math.PI * 2 * i) / n - Math.PI / 6;
      return `${cx + r * Math.cos(a)},${cy + r * Math.sin(a)}`;
    }).join(" ");

  return (
    <svg width={size} height={size} viewBox="0 0 80 80">
      <polygon points={pts(6, 36, 40, 40)} fill="none" stroke={color} strokeWidth="1.5" opacity="0.6" />
      <polygon points={pts(6, 22, 40, 40)} fill="none" stroke={color} strokeWidth="1" opacity="0.4" />
      <circle cx="40" cy="40" r="6" fill={color} opacity="0.9" />
      <circle cx="40" cy="40" r="3" fill="#0f172a" />
    </svg>
  );
}

function Waveform({ color = "#0ea5e9" }) {
  const pts = Array.from({ length: 60 }, (_, i) => {
    const x = (i / 59) * 340;
    const y = 24 + Math.sin(i * 0.5) * 10 * Math.exp(-0.01 * i) + Math.sin(i * 1.3) * 5;
    return `${x},${y}`;
  }).join(" ");
  return (
    <svg width="340" height="48" viewBox="0 0 340 48" style={{ opacity: 0.7 }}>
      <polyline points={pts} fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

export default function App() {
  const [active, setActive] = useState("");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: "smooth" });
    setActive(id);
  };

  return (
    <div style={{ fontFamily: "'Inter', 'DM Sans', sans-serif", background: "#030712", color: "#f1f5f9", minHeight: "100vh" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600&family=Space+Grotesk:wght@400;500;600;700&family=DM+Mono:wght@400;500&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        html { scroll-behavior: smooth; }
        ::-webkit-scrollbar { width: 5px; }
        ::-webkit-scrollbar-track { background: #0f172a; }
        ::-webkit-scrollbar-thumb { background: #1e3a5f; border-radius: 99px; }
        .nav-link { font-size: 13px; font-weight: 500; letter-spacing: 0.04em; color: #94a3b8; cursor: pointer; transition: color 0.2s; text-transform: uppercase; }
        .nav-link:hover, .nav-link.active { color: #38bdf8; }
        .stat-num { font-family: 'Space Grotesk', sans-serif; font-size: 2.6rem; font-weight: 700; background: linear-gradient(135deg, #38bdf8, #818cf8); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text; }
        .pub-card { background: rgba(14,22,40,0.7); border: 0.5px solid rgba(56,189,248,0.12); border-radius: 16px; padding: 28px 32px; transition: border-color 0.3s, transform 0.3s; }
        .pub-card:hover { border-color: rgba(56,189,248,0.4); transform: translateY(-3px); }
        .research-card { background: rgba(14,22,40,0.6); border: 0.5px solid rgba(255,255,255,0.06); border-radius: 20px; padding: 32px; transition: border-color 0.3s, transform 0.3s; height: 100%; }
        .research-card:hover { transform: translateY(-4px); }
        .team-card { background: rgba(14,22,40,0.8); border: 0.5px solid rgba(255,255,255,0.07); border-radius: 20px; padding: 36px 28px; text-align: center; transition: border-color 0.3s, transform 0.3s; }
        .team-card:hover { border-color: rgba(56,189,248,0.3); transform: translateY(-4px); }
        .contact-card { background: rgba(14,22,40,0.7); border: 0.5px solid rgba(255,255,255,0.07); border-radius: 16px; padding: 28px; transition: border-color 0.25s; }
        .contact-card:hover { border-color: rgba(56,189,248,0.3); }
        .btn-primary { background: linear-gradient(135deg, #0ea5e9, #6366f1); color: #fff; border: none; border-radius: 12px; padding: 14px 28px; font-size: 14px; font-weight: 600; cursor: pointer; letter-spacing: 0.02em; transition: opacity 0.2s, transform 0.2s; }
        .btn-primary:hover { opacity: 0.9; transform: scale(1.03); }
        .btn-ghost { background: transparent; color: #94a3b8; border: 0.5px solid rgba(148,163,184,0.3); border-radius: 12px; padding: 14px 28px; font-size: 14px; font-weight: 500; cursor: pointer; letter-spacing: 0.02em; transition: border-color 0.2s, color 0.2s; }
        .btn-ghost:hover { border-color: #38bdf8; color: #38bdf8; }
        .section-label { font-size: 11px; font-weight: 600; letter-spacing: 0.12em; text-transform: uppercase; color: #38bdf8; margin-bottom: 12px; display: block; }
        .display-font { font-family: 'Space Grotesk', sans-serif; }
        @keyframes float0 { 0%,100% { transform: translate(-50%,-50%) translateY(0); } 50% { transform: translate(-50%,-50%) translateY(-10px); } }
        @keyframes float1 { 0%,100% { transform: translate(-50%,-50%) translateY(0); } 50% { transform: translate(-50%,-50%) translateY(8px); } }
        @keyframes float2 { 0%,100% { transform: translate(-50%,-50%) translateY(0); } 50% { transform: translate(-50%,-50%) translateY(-6px); } }
        @media (max-width: 768px) {
          .hero-grid { grid-template-columns: 1fr !important; }
          .about-grid { grid-template-columns: 1fr !important; }
          .research-grid { grid-template-columns: 1fr !important; }
          .team-grid { grid-template-columns: 1fr !important; }
          .contact-grid { grid-template-columns: 1fr !important; }
          .stats-row { flex-wrap: wrap !important; gap: 20px !important; }
          .hero-hex { display: none !important; }
          .nav-links { display: none !important; }
        }
      `}</style>

      {/* Navbar */}
      <nav style={{ position: "fixed", top: 0, left: 0, right: 0, zIndex: 100, background: scrolled ? "rgba(3,7,18,0.92)" : "transparent", backdropFilter: scrolled ? "blur(16px)" : "none", borderBottom: scrolled ? "0.5px solid rgba(56,189,248,0.1)" : "none", transition: "all 0.4s", padding: "0 32px" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", height: 64, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <HexGlyph size={32} color="#38bdf8" />
            <div>
              <div className="display-font" style={{ fontSize: 14, fontWeight: 700, color: "#f1f5f9" }}>SBWS Lab</div>
              <div style={{ fontSize: 10, color: "#64748b", letterSpacing: "0.06em", textTransform: "uppercase" }}>Chitkara University</div>
            </div>
          </div>
          <div className="nav-links" style={{ display: "flex", gap: 32, alignItems: "center" }}>
            {NAV_LINKS.map(l => (
              <span key={l} className={`nav-link${active === l ? " active" : ""}`} onClick={() => scrollTo(l)}>{l}</span>
            ))}
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section style={{ minHeight: "100vh", position: "relative", display: "flex", alignItems: "center", overflow: "hidden", background: "radial-gradient(ellipse 80% 60% at 60% 30%, rgba(14,60,110,0.4) 0%, #030712 70%)" }}>
        <CircuitLines />
        <div style={{ position: "absolute", width: 600, height: 600, borderRadius: "50%", background: "radial-gradient(circle, rgba(14,165,233,0.08) 0%, transparent 70%)", top: "10%", right: "-10%", pointerEvents: "none" }} />
        <div style={{ position: "absolute", width: 400, height: 400, borderRadius: "50%", background: "radial-gradient(circle, rgba(99,102,241,0.07) 0%, transparent 70%)", bottom: "10%", left: "-5%", pointerEvents: "none" }} />

        <div className="hero-grid" style={{ maxWidth: 1200, margin: "0 auto", padding: "120px 32px 80px", width: "100%", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 64, alignItems: "center" }}>
          <div>
            <div style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "rgba(14,165,233,0.08)", border: "0.5px solid rgba(14,165,233,0.25)", borderRadius: 99, padding: "6px 16px", marginBottom: 28 }}>
              <div style={{ width: 6, height: 6, borderRadius: "50%", background: "#38bdf8", boxShadow: "0 0 6px #38bdf8" }} />
              <span style={{ fontFamily: "'DM Mono', monospace", fontSize: 11, color: "#38bdf8" }}>CURIN — Chitkara University Research & Innovation Network</span>
            </div>
            <h1 className="display-font" style={{ fontSize: "clamp(2.2rem, 4vw, 3.6rem)", fontWeight: 700, lineHeight: 1.1, letterSpacing: "-0.03em", marginBottom: 24, color: "#f8fafc" }}>
              Soft Bioelectronics &<br />
              <span style={{ background: "linear-gradient(90deg, #38bdf8, #818cf8)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>Wearable Systems Lab</span>
            </h1>
            <p style={{ fontSize: 16, color: "#94a3b8", lineHeight: 1.75, maxWidth: 480, marginBottom: 16 }}>
              Pioneering intelligent bioelectronic technologies at the intersection of soft materials, neural interfaces, and AI — for healthcare, rehabilitation, and assistive communication.
            </p>
            <div style={{ marginBottom: 36 }}><Waveform color="#38bdf8" /></div>
            <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
              <button className="btn-primary" onClick={() => scrollTo("Research")}>Explore Research</button>
              <button className="btn-ghost" onClick={() => scrollTo("Contact")}>Join the Lab</button>
            </div>
            <div className="stats-row" style={{ marginTop: 40, display: "flex", gap: 32 }}>
              {STATS.map(s => (
                <div key={s.val}>
                  <div className="stat-num">{s.val}</div>
                  <div style={{ fontSize: 11, color: "#64748b", letterSpacing: "0.05em", textTransform: "uppercase", marginTop: 2 }}>{s.label}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="hero-hex" style={{ position: "relative", height: 480, display: "flex", alignItems: "center", justifyContent: "center" }}>
            {[
              { x: "50%", y: "50%", size: 120, color: "#0ea5e9", anim: "float0" },
              { x: "20%", y: "25%", size: 80, color: "#6366f1", anim: "float1" },
              { x: "75%", y: "20%", size: 60, color: "#14b8a6", anim: "float2" },
              { x: "15%", y: "68%", size: 70, color: "#f59e0b", anim: "float1" },
              { x: "78%", y: "70%", size: 75, color: "#818cf8", anim: "float0" },
              { x: "55%", y: "18%", size: 50, color: "#22d3ee", anim: "float2" },
            ].map((h, i) => (
              <div key={i} style={{ position: "absolute", left: h.x, top: h.y, transform: "translate(-50%, -50%)", animation: `${h.anim} 4s ease-in-out infinite`, animationDelay: `${i * 200}ms` }}>
                <HexGlyph size={h.size} color={h.color} />
              </div>
            ))}
            <svg style={{ position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none" }}>
              <line x1="50%" y1="50%" x2="20%" y2="25%" stroke="rgba(56,189,248,0.15)" strokeWidth="0.5" />
              <line x1="50%" y1="50%" x2="75%" y2="20%" stroke="rgba(99,102,241,0.15)" strokeWidth="0.5" />
              <line x1="50%" y1="50%" x2="15%" y2="68%" stroke="rgba(20,184,166,0.15)" strokeWidth="0.5" />
              <line x1="50%" y1="50%" x2="78%" y2="70%" stroke="rgba(245,158,11,0.15)" strokeWidth="0.5" />
              <line x1="50%" y1="50%" x2="55%" y2="18%" stroke="rgba(34,211,238,0.12)" strokeWidth="0.5" />
            </svg>
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" style={{ padding: "100px 32px", background: "#050b18" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <AnimSection><span className="section-label">About the Lab</span></AnimSection>
          <div className="about-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 72, alignItems: "start" }}>
            <AnimSection delay={100}>
              <h2 className="display-font" style={{ fontSize: "clamp(2rem,3.5vw,3rem)", fontWeight: 700, lineHeight: 1.15, letterSpacing: "-0.02em", color: "#f8fafc", marginBottom: 24 }}>
                Engineering at the Interface of<br /><span style={{ color: "#38bdf8" }}>Biology & Technology</span>
              </h2>
              <p style={{ fontSize: 15, color: "#94a3b8", lineHeight: 1.8, marginBottom: 20 }}>
                The Soft Bioelectronics & Wearable Systems Lab at CURIN, Chitkara University develops next-generation wearable healthcare technologies by integrating soft materials, flexible electronics, biosignal processing, and artificial intelligence.
              </p>
              <p style={{ fontSize: 15, color: "#94a3b8", lineHeight: 1.8, marginBottom: 32 }}>
                Led by <strong style={{ color: "#f1f5f9", fontWeight: 600 }}>Dr. Sunita Mehta</strong>, our research bridges engineering and medicine through translational bioelectronic systems for healthcare monitoring, neurorehabilitation, speech restoration, and human–machine interfaces.
              </p>
              <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                {["Wearables", "Soft Robotics", "Signal Processing", "AI/ML", "Neurotech", "Rehabilitation"].map(tag => (
                  <span key={tag} style={{ fontSize: 11, fontWeight: 500, letterSpacing: "0.05em", color: "#38bdf8", background: "rgba(14,165,233,0.08)", border: "0.5px solid rgba(14,165,233,0.2)", borderRadius: 99, padding: "4px 12px" }}>{tag}</span>
                ))}
              </div>
            </AnimSection>
            <AnimSection delay={250}>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                {STATS.map((s, i) => (
                  <div key={s.val} style={{ background: "rgba(14,22,40,0.8)", border: "0.5px solid rgba(56,189,248,0.1)", borderRadius: 16, padding: "28px 24px", marginTop: i % 2 !== 0 ? 20 : 0 }}>
                    <div className="stat-num">{s.val}</div>
                    <div style={{ fontSize: 13, color: "#64748b", marginTop: 4 }}>{s.label}</div>
                  </div>
                ))}
              </div>
            </AnimSection>
          </div>
        </div>
      </section>

      {/* Research */}
      <section id="research" style={{ padding: "100px 32px", background: "#030712" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <AnimSection>
            <span className="section-label">Research Areas</span>
            <h2 className="display-font" style={{ fontSize: "clamp(2rem,3.5vw,3rem)", fontWeight: 700, letterSpacing: "-0.02em", color: "#f8fafc", marginBottom: 12 }}>Core Research Themes</h2>
            <p style={{ fontSize: 15, color: "#64748b", marginBottom: 56 }}>Six pillars that define the lab's scientific identity and ambition.</p>
          </AnimSection>
          <div className="research-grid" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 20 }}>
            {RESEARCH_AREAS.map((r, i) => (
              <AnimSection key={r.title} delay={i * 80}>
                <div className="research-card" style={{ borderTop: `2px solid ${r.accent}30` }}>
                  <div style={{ fontSize: 28, color: r.accent, marginBottom: 16 }}>{r.icon}</div>
                  <h3 className="display-font" style={{ fontSize: 18, fontWeight: 600, color: "#f1f5f9", marginBottom: 12 }}>{r.title}</h3>
                  <p style={{ fontSize: 14, color: "#64748b", lineHeight: 1.75 }}>{r.desc}</p>
                </div>
              </AnimSection>
            ))}
          </div>
        </div>
      </section>

      {/* Publications */}
      <section id="publications" style={{ padding: "100px 32px", background: "#050b18" }}>
        <div style={{ maxWidth: 1000, margin: "0 auto" }}>
          <AnimSection>
            <span className="section-label">Publications</span>
            <h2 className="display-font" style={{ fontSize: "clamp(2rem,3.5vw,3rem)", fontWeight: 700, letterSpacing: "-0.02em", color: "#f8fafc", marginBottom: 48 }}>Recent Research Output</h2>
          </AnimSection>
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            {PUBLICATIONS.map((p, i) => (
              <AnimSection key={p.title} delay={i * 100}>
                <div className="pub-card" style={{ display: "grid", gridTemplateColumns: "1fr auto", alignItems: "center", gap: 24 }}>
                  <div>
                    <div style={{ marginBottom: 10 }}>
                      <span style={{ fontSize: 10, fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", color: p.color, background: `${p.color}14`, border: `0.5px solid ${p.color}40`, borderRadius: 99, padding: "3px 10px" }}>{p.tag}</span>
                    </div>
                    <h3 className="display-font" style={{ fontSize: 18, fontWeight: 600, color: "#f1f5f9", marginBottom: 8, lineHeight: 1.3 }}>{p.title}</h3>
                    <p style={{ fontSize: 13, color: "#64748b" }}>{p.journal}</p>
                  </div>
                  <div style={{ textAlign: "right", flexShrink: 0 }}>
                    <div className="display-font" style={{ fontSize: 28, fontWeight: 700, color: p.color, opacity: 0.6 }}>{p.year}</div>
                  </div>
                </div>
              </AnimSection>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section id="team" style={{ padding: "100px 32px", background: "#030712" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <AnimSection>
            <span className="section-label">Team</span>
            <h2 className="display-font" style={{ fontSize: "clamp(2rem,3.5vw,3rem)", fontWeight: 700, letterSpacing: "-0.02em", color: "#f8fafc", marginBottom: 56 }}>The People Behind the Research</h2>
          </AnimSection>
          <div className="team-grid" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 24 }}>
            {TEAM.map((t, i) => (
              <AnimSection key={t.name} delay={i * 120}>
                <div className="team-card">
                  <div style={{ width: 72, height: 72, borderRadius: "50%", background: `${t.color}18`, border: `1.5px solid ${t.color}40`, display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 20px", fontSize: 22, fontWeight: 700, color: t.color, fontFamily: "'Space Grotesk', sans-serif" }}>{t.initials}</div>
                  <h3 className="display-font" style={{ fontSize: 17, fontWeight: 600, color: "#f1f5f9", marginBottom: 6 }}>{t.name}</h3>
                  <p style={{ fontSize: 13, color: t.color, fontWeight: 500, marginBottom: 4 }}>{t.role}</p>
                  <p style={{ fontSize: 12, color: "#64748b" }}>{t.detail}</p>
                </div>
              </AnimSection>
            ))}
          </div>
          <AnimSection delay={200}>
            <div style={{ marginTop: 48, background: "rgba(14,165,233,0.04)", border: "0.5px solid rgba(14,165,233,0.15)", borderRadius: 20, padding: "32px 40px", display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 20 }}>
              <div>
                <div style={{ fontSize: 15, fontWeight: 600, color: "#f1f5f9", marginBottom: 6 }}>Open Positions</div>
                <div style={{ fontSize: 13, color: "#64748b" }}>We are actively recruiting PhD students, Masters researchers, and research interns.</div>
              </div>
              <button className="btn-primary" onClick={() => scrollTo("Contact")}>Apply Now →</button>
            </div>
          </AnimSection>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" style={{ padding: "100px 32px", background: "#050b18" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <AnimSection>
            <span className="section-label">Contact</span>
            <h2 className="display-font" style={{ fontSize: "clamp(2rem,3.5vw,3rem)", fontWeight: 700, letterSpacing: "-0.02em", color: "#f8fafc", marginBottom: 16 }}>Collaborate With Us</h2>
            <p style={{ fontSize: 15, color: "#64748b", maxWidth: 560, lineHeight: 1.75, marginBottom: 56 }}>We welcome collaborations in wearable healthcare systems, bioelectronics, neurotechnology, assistive communication, and translational biomedical engineering.</p>
          </AnimSection>
          <div className="contact-grid" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 20 }}>
            {[
              { icon: "✉", label: "Email", val: "sunita.mehta@chitkara.edu.in", color: "#0ea5e9" },
              { icon: "⌂", label: "Address", val: "CURIN, Chitkara University, Punjab Campus", color: "#6366f1" },
              { icon: "◈", label: "Openings", val: "PhD · Masters · Research Internships", color: "#14b8a6" },
            ].map((c, i) => (
              <AnimSection key={c.label} delay={i * 100}>
                <div className="contact-card">
                  <div style={{ width: 40, height: 40, borderRadius: 10, background: `${c.color}14`, border: `0.5px solid ${c.color}30`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18, color: c.color, marginBottom: 16 }}>{c.icon}</div>
                  <div style={{ fontSize: 11, fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", color: "#475569", marginBottom: 8 }}>{c.label}</div>
                  <div style={{ fontSize: 14, color: "#94a3b8", lineHeight: 1.6 }}>{c.val}</div>
                </div>
              </AnimSection>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer style={{ background: "#030712", borderTop: "0.5px solid rgba(56,189,248,0.08)", padding: "32px", display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 12 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <HexGlyph size={24} color="#38bdf8" />
          <span style={{ fontSize: 12, color: "#334155" }}>SBWS Lab · CURIN, Chitkara University</span>
        </div>
        <span style={{ fontSize: 12, color: "#1e293b" }}>© 2026 Dr. Sunita Mehta. All rights reserved.</span>
      </footer>
    </div>
  );
}

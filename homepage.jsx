import React from "react";
import ReactDOM from "react-dom/client";
/* global TweaksPanel, useTweaks, TweakSection, TweakRadio, TweakToggle, TweakColor, ChromeWindow */

const { useState, useEffect, useRef } = React;

const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "ctaStyle": "green",
  "emergencyBanner": true,
  "heroLayout": "split",
  "reviewsLayout": "grid",
  "trustStripStyle": "icons"
}/*EDITMODE-END*/;

// ============== PLACEHOLDER IMAGE ==============
function Placeholder({ label, ratio = "16/9", tone = "warm", className = "", style = {} }) {
  const tones = {
    warm: { a: "#C8964A22", b: "#6B241814", text: "#6B2418" },
    deep: { a: "#4A181020", b: "#C8964A18", text: "#FBF7F0" },
    sage: { a: "#2F523320", b: "#C8964A15", text: "#1F3623" },
  };
  const t = tones[tone] || tones.warm;
  const id = `ph-${Math.random().toString(36).slice(2, 8)}`;
  return (
    <div className={`placeholder ${className}`} style={{ aspectRatio: ratio, ...style }}>
      <svg width="100%" height="100%" preserveAspectRatio="none" viewBox="0 0 100 100">
        <defs>
          <pattern id={id} width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <rect width="3" height="6" fill={t.a}/>
            <rect x="3" width="3" height="6" fill={t.b}/>
          </pattern>
        </defs>
        <rect width="100" height="100" fill={tone === "deep" ? "#4A1810" : tone === "sage" ? "#E8E5DC" : "#F7F1E5"}/>
        <rect width="100" height="100" fill={`url(#${id})`}/>
      </svg>
      <span className="placeholder-label" style={{ color: t.text }}>{label}</span>
    </div>
  );
}

// ============== ICON SET (custom thin stroke) ==============
const Icon = ({ name, size = 20, color = "currentColor" }) => {
  const stroke = { fill: "none", stroke: color, strokeWidth: 1.6, strokeLinecap: "round", strokeLinejoin: "round" };
  const paths = {
    star: <path d="M12 3l2.6 5.5 6 .8-4.4 4.2 1.1 6L12 16.7 6.7 19.5l1.1-6L3.4 9.3l6-.8L12 3z" {...stroke} fill={color}/>,
    shield: <><path d="M12 3l8 3v6c0 4.5-3.5 7.8-8 9-4.5-1.2-8-4.5-8-9V6l8-3z" {...stroke}/><path d="M9 12l2 2 4-4" {...stroke}/></>,
    pin: <><path d="M12 21s-7-6.3-7-12a7 7 0 1114 0c0 5.7-7 12-7 12z" {...stroke}/><circle cx="12" cy="9" r="2.5" {...stroke}/></>,
    bolt: <path d="M13 3L5 13h6l-1 8 8-10h-6l1-8z" {...stroke}/>,
    chat: <path d="M4 5h16v11H8l-4 4V5z" {...stroke}/>,
    dollar: <><path d="M12 4v16" {...stroke}/><path d="M16 7.5c0-1.4-1.8-2.5-4-2.5s-4 1.1-4 2.5S9.8 10 12 10s4 1.1 4 2.5-1.8 2.5-4 2.5-4-1.1-4-2.5" {...stroke}/></>,
    phone: <path d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A15 15 0 013 6a2 2 0 012-2z" {...stroke}/>,
    chevron: <path d="M6 9l6 6 6-6" {...stroke}/>,
    arrow: <><path d="M5 12h14" {...stroke}/><path d="M13 6l6 6-6 6" {...stroke}/></>,
    leaf: <><path d="M5 19c10 0 15-7 15-15-7 0-15 5-15 15z" {...stroke}/><path d="M5 19c4-4 7-6 11-9" {...stroke}/></>,
    saw: <><path d="M3 13l3-2 1 2 2-2 1 2 2-2 1 2 2-2 1 2 2-2 1 2v3H3z" {...stroke}/><path d="M14 16h6v3a1 1 0 01-1 1h-4a1 1 0 01-1-1z" {...stroke}/></>,
    branch: <><path d="M12 21V8" {...stroke}/><path d="M12 12l-4-4M12 14l-4 4M12 10l4-3M12 14l4 3" {...stroke}/></>,
    stump: <><ellipse cx="12" cy="16" rx="7" ry="2.5" {...stroke}/><ellipse cx="12" cy="14" rx="7" ry="2.5" {...stroke}/><circle cx="12" cy="13" r="2" {...stroke}/><circle cx="12" cy="13" r="4.5" {...stroke}/></>,
    storm: <><path d="M5 11a4 4 0 014-4 5 5 0 0110-1 4 4 0 01.5 7.9" {...stroke}/><path d="M11 14l-2 4h3l-2 4" {...stroke}/></>,
    cleanup: <><path d="M5 19l3-9 5 1 5-9 1 16z" {...stroke}/><path d="M5 19h15" {...stroke}/></>,
    clock: <><circle cx="12" cy="12" r="8" {...stroke}/><path d="M12 7v5l3 2" {...stroke}/></>,
    map: <><path d="M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2z" {...stroke}/><path d="M9 4v16M15 6v16" {...stroke}/></>,
    tree: <><path d="M12 21v-6" {...stroke}/><path d="M12 15c-4 0-6-3-6-5 0-1 1-2 2-2 0-2 2-4 4-4s4 2 4 4c1 0 2 1 2 2 0 2-2 5-6 5z" {...stroke}/></>,
    check: <path d="M5 12l4 4 10-10" {...stroke}/>,
    quote: <path d="M7 7h4v4c0 3-2 5-4 6m6-10h4v4c0 3-2 5-4 6" {...stroke}/>,
    menu: <path d="M4 7h16M4 12h16M4 17h16" {...stroke}/>,
  };
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" style={{ flexShrink: 0, display: "block" }}>
      {paths[name]}
    </svg>
  );
};

// ============== EMERGENCY BANNER ==============
function EmergencyBanner() {
  return (
    <div className="emergency-banner">
      <div className="emergency-inner">
        <span className="emergency-pulse"/>
        <strong>24/7 Emergency Tree Removal</strong>
        <span className="emergency-divider">—</span>
        <a href="tel:+14045550199" className="emergency-call">
          <Icon name="phone" size={15}/>
          Call Now: (404) 555-0199
        </a>
      </div>
    </div>
  );
}

// ============== NAVIGATION ==============
function Nav() {
  const [openDropdown, setOpenDropdown] = useState(false);
  const nav = (p) => (e) => { e.preventDefault(); window.__tplNavigate?.(p); setOpenDropdown(false); };
  const services = [
    { name: "Tree Removal", icon: "saw", slug: "service-removal" },
    { name: "Pruning + Trimming", icon: "branch", slug: "service-pruning" },
    { name: "Stump Grinding", icon: "stump", slug: "service-stump" },
    { name: "Emergency Tree Removal", icon: "storm", slug: "service-emergency", urgent: true },
    { name: "Storm Clean Up", icon: "cleanup", slug: "service-storm" },
  ];
  return (
    <nav className="navbar">
      <div className="nav-inner">
        <a href="#" onClick={nav("home")} className="logo-link">
          <img src={(typeof window !== 'undefined' && window.__resources && window.__resources.logoImg) || "assets/logo.png"} alt="Trees Plus — Professional Tree Services"/>
        </a>
        <ul className="nav-links">
          <li><a href="#" onClick={nav("home")}>Home</a></li>
          <li
            className="has-dropdown"
            onMouseEnter={() => setOpenDropdown(true)}
            onMouseLeave={() => setOpenDropdown(false)}
          >
            <a href="#" onClick={(e) => e.preventDefault()}>Services <Icon name="chevron" size={14}/></a>
            {openDropdown && (
              <div className="mega-dropdown">
                <div className="dropdown-eyebrow">Tree Services</div>
                {services.map(s => (
                  <a key={s.name} href="#" onClick={nav(s.slug)} className="dropdown-item">
                    <span className="dd-icon"><Icon name={s.icon} size={18}/></span>
                    <span>{s.name}</span>
                    {s.urgent && <span className="urgent-tag">24/7</span>}
                  </a>
                ))}
              </div>
            )}
          </li>
          <li><a href="#" onClick={nav("about")}>About Us</a></li>
          <li><a href="#" onClick={nav("contact")}>Contact Us</a></li>
        </ul>
        <div className="nav-cta">
          <a href="tel:+14045550199" className="nav-phone">
            <Icon name="phone" size={16}/>
            <span>
              <span className="nav-phone-label">Call us today</span>
              <span className="nav-phone-num">(404) 555-0199</span>
            </span>
          </a>
          <button className="btn btn-primary nav-btn" onClick={() => window.__tplNavigate?.("contact")}>Get a Free Quote</button>
        </div>
      </div>
    </nav>
  );
}

// ============== HERO ==============
function Hero({ layout, trustStripStyle }) {
  const trustStrip = [
    { icon: "star", t1: "340+", t2: "5-Star Google Reviews" },
    { icon: "shield", t1: "ISA", t2: "Certified Member" },
    { icon: "dollar", t1: "Financing", t2: "Available — Ask Us" },
  ];
  const bullets = [
    { icon: "shield", text: "Licensed & Insured" },
    { icon: "pin", text: "Locally Owned & Operated" },
    { icon: "bolt", text: "24/7 Emergency Service" },
    { icon: "chat", text: "Free Estimates — No Obligation" },
  ];

  return (
    <section className={`hero hero-${layout}`}>
      <div className="hero-bg">
        <Placeholder label="hero photo  ·  crew working / tree being removed" tone="deep" ratio="16/7"/>
        <div className="hero-vignette"/>
      </div>
      <div className="hero-content">
        <div className="hero-text">
          <span className="eyebrow eyebrow-light">
            <span className="eyebrow-dot"/>
            North Atlanta · Family Owned Since 2009
          </span>
          <h1>
            North Atlanta's<br/>
            <em>Trusted</em> Tree Service Experts.
          </h1>
          <p className="hero-sub">
            Tree removal, pruning &amp; trimming, stump grinding and 24/7 emergency
            storm clean‑up — handled by certified arborists who treat your property like their own.
          </p>

          <div className={`trust-strip trust-strip-${trustStripStyle}`}>
            {trustStrip.map((t, i) => (
              <div key={i} className="trust-pill">
                <Icon name={t.icon} size={18}/>
                <span><strong>{t.t1}</strong> {t.t2}</span>
              </div>
            ))}
          </div>

          <ul className="hero-bullets">
            {bullets.map((b, i) => (
              <li key={i}><Icon name={b.icon} size={16}/> {b.text}</li>
            ))}
          </ul>

          <div className="hero-ctas">
            <button className="btn btn-primary btn-lg">
              Get a Free Quote <Icon name="arrow" size={18}/>
            </button>
            <a href="tel:+14045550199" className="btn btn-ghost btn-lg">
              <Icon name="phone" size={18}/> (404) 555-0199
            </a>
          </div>
        </div>

        <div className="hero-form-wrap">
          <QuoteForm/>
        </div>
      </div>
    </section>
  );
}

// ============== JOBBER-STYLE QUOTE FORM ==============
function QuoteForm({ compact = false }) {
  const [step, setStep] = useState(1);
  const [data, setData] = useState({ service: "", name: "", phone: "", zip: "", details: "" });
  const update = (k, v) => setData(d => ({ ...d, [k]: v }));
  const services = ["Tree Removal", "Pruning + Trimming", "Stump Grinding", "Emergency Tree Removal", "Storm Clean Up"];

  if (step === 3) {
    return (
      <div className="quote-form quote-success">
        <div className="success-circle"><Icon name="check" size={28} color="#fff"/></div>
        <h3>Thanks, {data.name.split(" ")[0] || "friend"}!</h3>
        <p>We've received your request. A team member will reach out to <strong>{data.phone || "your number"}</strong> within <strong>2 business hours</strong>.</p>
        <div className="success-meta">
          <span>Reference</span><strong>TPL‑{Math.floor(Math.random()*9000+1000)}</strong>
        </div>
        <button className="btn btn-text" onClick={() => { setStep(1); setData({ service: "", name: "", phone: "", zip: "", details: "" }); }}>Submit another request →</button>
      </div>
    );
  }

  return (
    <div className={`quote-form ${compact ? "compact" : ""}`}>
      <div className="quote-head">
        <div>
          <span className="form-eyebrow">Free Quote · No obligation</span>
          <h3>Request a free estimate</h3>
        </div>
        <div className="form-steps">
          <span className={step >= 1 ? "active" : ""}>1</span>
          <span className="step-line"/>
          <span className={step >= 2 ? "active" : ""}>2</span>
        </div>
      </div>

      {step === 1 && (
        <>
          <label className="field-label">What do you need help with?</label>
          <div className="service-chips">
            {services.map(s => (
              <button
                key={s}
                className={`service-chip ${data.service === s ? "selected" : ""}`}
                onClick={() => update("service", s)}
              >
                {s}
                {s === "Emergency Tree Removal" && <span className="chip-tag">24/7</span>}
              </button>
            ))}
          </div>
          <div className="field-row">
            <div className="field">
              <label>ZIP code</label>
              <input value={data.zip} onChange={e => update("zip", e.target.value)} placeholder="30062" maxLength={5}/>
            </div>
            <div className="field field-grow">
              <label>Brief description (optional)</label>
              <input value={data.details} onChange={e => update("details", e.target.value)} placeholder="Large oak leaning toward house..."/>
            </div>
          </div>
          <button
            className="btn btn-primary btn-block"
            onClick={() => data.service && setStep(2)}
            disabled={!data.service}
          >
            Continue <Icon name="arrow" size={16}/>
          </button>
          <div className="form-trust">
            <span><Icon name="shield" size={13}/> Licensed &amp; Insured</span>
            <span><Icon name="clock" size={13}/> Reply in ~2 hrs</span>
          </div>
        </>
      )}

      {step === 2 && (
        <>
          <button className="back-link" onClick={() => setStep(1)}>← Back</button>
          <div className="field">
            <label>Full name</label>
            <input value={data.name} onChange={e => update("name", e.target.value)} placeholder="Jane Doe"/>
          </div>
          <div className="field">
            <label>Phone number</label>
            <input value={data.phone} onChange={e => update("phone", e.target.value)} placeholder="(404) 555‑0199"/>
          </div>
          <div className="field">
            <label>Best way to reach you</label>
            <div className="radio-row">
              {["Phone call", "Text", "Either"].map((o, i) => (
                <label key={o} className="radio-pill">
                  <input type="radio" name="contact" defaultChecked={i === 0}/>
                  <span>{o}</span>
                </label>
              ))}
            </div>
          </div>
          <button className="btn btn-primary btn-block" onClick={() => setStep(3)}>
            Send My Request
          </button>
          <p className="fine-print">By submitting you agree to be contacted about your quote. We never share your info.</p>
        </>
      )}
    </div>
  );
}

// ============== SERVICES GRID ==============
function ServicesGrid() {
  const services = [
    { name: "Tree Removal", icon: "saw", desc: "Safe, efficient removal of hazardous, dead, or unwanted trees — large or small.", img: "removal", slug: "service-removal" },
    { name: "Pruning + Trimming", icon: "branch", desc: "Promote healthy growth and protect your property with expert structural pruning.", img: "pruning", slug: "service-pruning" },
    { name: "Stump Grinding", icon: "stump", desc: "Grind stumps below grade so you can replant, repave, or reclaim your yard.", img: "stump", slug: "service-stump" },
    { name: "Emergency Tree Removal", icon: "storm", desc: "Storm damage? Fallen tree? We respond fast, day or night, 365 days a year.", img: "emergency", urgent: true, slug: "service-emergency" },
    { name: "Storm Clean Up", icon: "cleanup", desc: "Full debris removal and clean-up after high winds, storms or ice events.", img: "cleanup", slug: "service-storm" },
  ];
  return (
    <section className="section services">
      <div className="container">
        <div className="section-head section-head-center">
          <span className="eyebrow"><span className="eyebrow-dot"/> Our Services</span>
          <h2>Complete tree care for North Atlanta.</h2>
          <p className="section-lead">Five services. One certified crew. Free estimates on every job, no exceptions.</p>
        </div>
        <div className="services-grid">
          {services.map((s, i) => (
            <a key={s.name} href="#" onClick={(e) => { e.preventDefault(); window.__tplNavigate?.(s.slug); }} className={`service-card ${s.urgent ? "urgent" : ""} ${i === 0 ? "wide" : ""}`}>
              <div className="service-img">
                <Placeholder label={`${s.img} photo`} ratio="4/3" tone="warm"/>
                {s.urgent && <span className="urgent-badge"><span className="dot"/> 24/7 URGENT</span>}
              </div>
              <div className="service-body">
                <div className="service-icon"><Icon name={s.icon} size={22}/></div>
                <h3>{s.name}</h3>
                <p>{s.desc}</p>
                <span className="learn-more">Learn more <Icon name="arrow" size={14}/></span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

// ============== ABOUT SNIPPET ==============
function AboutSnippet() {
  const stats = [
    { n: "15+", l: "Years Serving North Atlanta" },
    { n: "500+", l: "Jobs Completed" },
    { n: "100%", l: "Satisfaction Guarantee" },
  ];
  return (
    <section className="section about-snippet">
      <div className="container about-grid">
        <div className="about-text">
          <span className="eyebrow"><span className="eyebrow-dot"/> About Trees Plus</span>
          <h2>Locally rooted. Professionally trained. <em>Genuinely accountable.</em></h2>
          <p>Trees Plus Ltd. has been caring for the trees of Cobb County and North Atlanta since 2009. We're a family‑run, ISA‑certified crew that grew up climbing the same oaks, hickories and pines we now look after.</p>
          <p>Every job — from a routine prune to a 90‑foot storm‑damaged red oak — is treated with the same standard: a written estimate up front, the right gear on site, and a property left cleaner than we found it.</p>
          <div className="about-stats">
            {stats.map(s => (
              <div key={s.l} className="stat">
                <span className="stat-num">{s.n}</span>
                <span className="stat-label">{s.l}</span>
              </div>
            ))}
          </div>
          <button className="btn btn-secondary">Meet our team <Icon name="arrow" size={16}/></button>
        </div>
        <div className="about-media">
          <div className="about-img-main">
            <Placeholder label="crew & truck on jobsite" ratio="4/5" tone="warm"/>
          </div>
          <div className="about-img-stack">
            <Placeholder label="climber in tree" ratio="1/1" tone="sage"/>
            <div className="about-badge">
              <Icon name="shield" size={28} color="#C8964A"/>
              <strong>ISA Certified</strong>
              <span>International Society of Arboriculture</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ============== REVIEWS ==============
const REVIEWS = [
  { name: "Sarah M.", neighborhood: "East Cobb, Marietta", text: "Trees Plus removed three massive pines from our backyard after the spring storms. They showed up exactly when they said they would, the crew was respectful, and the cleanup was immaculate. We'll never call anyone else.", service: "Emergency Removal", date: "3 weeks ago" },
  { name: "David R.", neighborhood: "Roswell", text: "Had a huge oak that needed structural pruning over our roofline. Got three quotes — Trees Plus wasn't the cheapest, but the arborist actually walked the property with me and explained the plan. Worth every penny.", service: "Pruning + Trimming", date: "1 month ago" },
  { name: "Jennifer K.", neighborhood: "Sandy Springs", text: "Quick, professional, and reasonably priced. They ground out four old stumps in our front yard in a single morning and you'd never know the trees had been there. Hire these folks.", service: "Stump Grinding", date: "2 months ago" },
  { name: "Marcus T.", neighborhood: "Alpharetta", text: "Tree fell on our fence at 11 PM during a storm. Trees Plus answered the emergency line, had a crew on site by 7 AM, and the tree was gone by lunch. Lifesavers.", service: "Storm Clean Up", date: "2 months ago" },
];

function Reviews({ layout }) {
  const [idx, setIdx] = useState(0);
  return (
    <section className="section reviews">
      <div className="container">
        <div className="section-head section-head-row">
          <div>
            <span className="eyebrow"><span className="eyebrow-dot"/> Reviews</span>
            <h2>What our neighbors are saying.</h2>
          </div>
          <div className="rating-block">
            <div className="stars-row">
              {[1,2,3,4,5].map(i => <Icon key={i} name="star" size={20} color="#C8964A"/>)}
            </div>
            <strong>4.9 / 5.0</strong>
            <span>· based on 340+ Google Reviews</span>
          </div>
        </div>

        {layout === "grid" ? (
          <div className="reviews-grid">
            {REVIEWS.slice(0,3).map((r, i) => <ReviewCard key={i} review={r}/>)}
          </div>
        ) : (
          <div className="reviews-carousel">
            <div className="carousel-track" style={{ transform: `translateX(-${idx * 100}%)` }}>
              {REVIEWS.map((r, i) => (
                <div key={i} className="carousel-slide"><ReviewCard review={r}/></div>
              ))}
            </div>
            <div className="carousel-controls">
              <button onClick={() => setIdx(i => Math.max(0, i-1))} disabled={idx === 0}>←</button>
              <div className="carousel-dots">
                {REVIEWS.map((_, i) => (
                  <button key={i} className={`dot ${idx === i ? "active" : ""}`} onClick={() => setIdx(i)}/>
                ))}
              </div>
              <button onClick={() => setIdx(i => Math.min(REVIEWS.length-1, i+1))} disabled={idx === REVIEWS.length-1}>→</button>
            </div>
          </div>
        )}

        <div className="reviews-foot">
          <a href="#" className="btn btn-secondary">See all Google reviews <Icon name="arrow" size={16}/></a>
        </div>
      </div>
    </section>
  );
}

function ReviewCard({ review }) {
  return (
    <article className="review-card">
      <div className="review-quote-mark"><Icon name="quote" size={24}/></div>
      <div className="review-stars">
        {[1,2,3,4,5].map(i => <Icon key={i} name="star" size={14} color="#C8964A"/>)}
      </div>
      <p className="review-text">"{review.text}"</p>
      <div className="review-meta">
        <div className="review-avatar">{review.name.charAt(0)}</div>
        <div>
          <strong>{review.name}</strong>
          <span>{review.neighborhood} · {review.service}</span>
        </div>
        <span className="review-date">{review.date}</span>
      </div>
    </article>
  );
}

// ============== SERVICE AREA ==============
function ServiceArea() {
  const cities = [
    { name: "Marietta", primary: true },
    { name: "Sandy Springs", primary: true },
    { name: "Roswell", primary: true },
    { name: "Kennesaw" },
    { name: "Smyrna" },
    { name: "Alpharetta" },
    { name: "East Cobb" },
    { name: "Duluth" },
    { name: "Vinings" },
    { name: "Acworth" },
    { name: "Dunwoody" },
    { name: "Powder Springs" },
  ];
  return (
    <section className="section service-area">
      <div className="container service-area-grid">
        <div>
          <span className="eyebrow"><span className="eyebrow-dot"/> Service Area</span>
          <h2>Proudly serving Cobb County <em>&amp; greater North Atlanta.</em></h2>
          <p>Family-owned and rooted in Marietta since 2009. If you're inside our coverage area, we can typically be on-site for a free estimate within 48 hours.</p>
          <ul className="city-list">
            {cities.map(c => (
              <li key={c.name} className={c.primary ? "primary" : ""}>
                <Icon name="pin" size={14}/> {c.name}{c.primary && <span className="city-tag">HQ area</span>}
              </li>
            ))}
          </ul>
          <p className="service-area-note">Don't see your city? <a href="#">Give us a call</a> — we extend coverage often.</p>
        </div>
        <div className="map-wrap">
          <FakeMap/>
          <div className="map-callout">
            <Icon name="pin" size={16} color="#6B2418"/>
            <div>
              <strong>Trees Plus HQ</strong>
              <span>Marietta, GA · Mon–Sat</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function FakeMap() {
  // Stylized SVG "map" — abstract street grid + service radius
  return (
    <div className="fake-map">
      <svg viewBox="0 0 600 480" preserveAspectRatio="xMidYMid slice" width="100%" height="100%">
        <defs>
          <radialGradient id="radius" cx="50%" cy="48%" r="55%">
            <stop offset="0%" stopColor="#2F5233" stopOpacity="0.35"/>
            <stop offset="60%" stopColor="#2F5233" stopOpacity="0.15"/>
            <stop offset="100%" stopColor="#2F5233" stopOpacity="0"/>
          </radialGradient>
          <pattern id="mapDots" width="14" height="14" patternUnits="userSpaceOnUse">
            <circle cx="1" cy="1" r="0.7" fill="#6B2418" opacity="0.18"/>
          </pattern>
        </defs>
        <rect width="600" height="480" fill="#F1ECE0"/>
        <rect width="600" height="480" fill="url(#mapDots)"/>
        {/* "Roads" */}
        <g stroke="#D9CEB8" strokeWidth="3" fill="none">
          <path d="M-20 120 Q 200 80 320 180 T 620 200"/>
          <path d="M-20 280 Q 180 220 360 290 T 620 320"/>
          <path d="M120 -20 L 200 240 L 280 500"/>
          <path d="M380 -20 L 360 220 L 420 500"/>
          <path d="M-20 380 Q 300 360 620 400"/>
        </g>
        <g stroke="#C9BD9F" strokeWidth="1" fill="none" opacity="0.6">
          <path d="M-20 60 L 620 90"/>
          <path d="M-20 160 L 620 130"/>
          <path d="M-20 220 L 620 250"/>
          <path d="M-20 340 L 620 360"/>
          <path d="M-20 440 L 620 460"/>
          <path d="M60 -20 L 80 500"/>
          <path d="M260 -20 L 240 500"/>
          <path d="M460 -20 L 480 500"/>
          <path d="M540 -20 L 560 500"/>
        </g>
        {/* Service radius */}
        <circle cx="300" cy="230" r="190" fill="url(#radius)"/>
        <circle cx="300" cy="230" r="190" fill="none" stroke="#2F5233" strokeWidth="1.5" strokeDasharray="4 4" opacity="0.5"/>
        {/* City markers */}
        {[
          { x: 300, y: 230, label: "Marietta", primary: true },
          { x: 410, y: 180, label: "Roswell" },
          { x: 460, y: 260, label: "Sandy Springs" },
          { x: 220, y: 170, label: "Kennesaw" },
          { x: 240, y: 290, label: "Smyrna" },
          { x: 460, y: 110, label: "Alpharetta" },
          { x: 360, y: 290, label: "Vinings" },
        ].map(c => (
          <g key={c.label}>
            <circle cx={c.x} cy={c.y} r={c.primary ? 8 : 5} fill={c.primary ? "#6B2418" : "#C8964A"} stroke="#FBF7F0" strokeWidth="2"/>
            <text x={c.x + 12} y={c.y + 4} fontSize="12" fontFamily="'Source Serif 4', serif" fill="#3a1c14" fontWeight={c.primary ? 700 : 500}>{c.label}</text>
          </g>
        ))}
      </svg>
    </div>
  );
}

// ============== BOTTOM CTA ==============
function BottomCta() {
  return (
    <section className="bottom-cta">
      <div className="bottom-cta-inner">
        <div className="cta-leaf cta-leaf-l"><Icon name="tree" size={140} color="rgba(200, 150, 74, 0.12)"/></div>
        <div className="cta-leaf cta-leaf-r"><Icon name="leaf" size={120} color="rgba(200, 150, 74, 0.10)"/></div>
        <div className="cta-content">
          <span className="eyebrow eyebrow-light"><span className="eyebrow-dot"/> Ready when you are</span>
          <h2>Let's get those trees handled.<br/><em>Free quote in 2 hours.</em></h2>
          <p>Trees Plus Ltd. — Marietta's local tree service experts. We respond fast, work clean, and stand behind every job.</p>
          <div className="cta-buttons">
            <button className="btn btn-primary btn-lg">Request a free quote <Icon name="arrow" size={18}/></button>
            <a href="tel:+14045550199" className="btn btn-outline-light btn-lg">
              <Icon name="phone" size={18}/> (404) 555-0199
            </a>
          </div>
          <div className="cta-trust">
            <span><Icon name="shield" size={14}/> Licensed &amp; Insured</span>
            <span><Icon name="clock" size={14}/> 24/7 Emergency</span>
            <span><Icon name="check" size={14}/> Free Estimates</span>
          </div>
        </div>
      </div>
    </section>
  );
}

// ============== FOOTER ==============
function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div className="footer-col footer-brand">
          <img src={(typeof window !== 'undefined' && window.__resources && window.__resources.logoImg) || "assets/logo.png"} alt="Trees Plus" className="footer-logo"/>
          <p>Family-owned tree care, rooted in Marietta and serving the greater North Atlanta area since 2009.</p>
          <div className="footer-contact">
            <a href="tel:+14045550199"><Icon name="phone" size={14}/> (404) 555-0199</a>
            <a href="#"><Icon name="pin" size={14}/> 1234 Powder Springs Rd, Marietta, GA 30064</a>
          </div>
          <div className="footer-badges">
            <div className="trust-badge"><Icon name="shield" size={16}/> Licensed &amp; Insured</div>
            <div className="trust-badge">ISA Member</div>
            <div className="trust-badge">TCIA</div>
          </div>
        </div>
        <div className="footer-col">
          <h4>Services</h4>
          <ul>
            <li><a href="#" onClick={(e) => { e.preventDefault(); window.__tplNavigate?.("service-removal"); }}>Tree Removal</a></li>
            <li><a href="#" onClick={(e) => { e.preventDefault(); window.__tplNavigate?.("service-pruning"); }}>Pruning + Trimming</a></li>
            <li><a href="#" onClick={(e) => { e.preventDefault(); window.__tplNavigate?.("service-stump"); }}>Stump Grinding</a></li>
            <li><a href="#" onClick={(e) => { e.preventDefault(); window.__tplNavigate?.("service-emergency"); }}>Emergency Tree Removal</a></li>
            <li><a href="#" onClick={(e) => { e.preventDefault(); window.__tplNavigate?.("service-storm"); }}>Storm Clean Up</a></li>
          </ul>
        </div>
        <div className="footer-col">
          <h4>Company</h4>
          <ul>
            <li><a href="#" onClick={(e) => { e.preventDefault(); window.__tplNavigate?.("home"); }}>Home</a></li>
            <li><a href="#" onClick={(e) => { e.preventDefault(); window.__tplNavigate?.("about"); }}>About Us</a></li>
            <li><a href="#" onClick={(e) => { e.preventDefault(); window.__tplNavigate?.("contact"); }}>Contact Us</a></li>
            <li><a href="#">Service Area</a></li>
            <li><a href="#">Reviews</a></li>
          </ul>
        </div>
        <div className="footer-col">
          <h4>Hours</h4>
          <ul className="hours">
            <li><span>Mon – Fri</span><span>7:00a — 6:00p</span></li>
            <li><span>Saturday</span><span>8:00a — 4:00p</span></li>
            <li><span>Sunday</span><span>By appt.</span></li>
            <li className="emergency-note"><span>Emergency</span><span>24 / 7 / 365</span></li>
          </ul>
        </div>
      </div>
      <div className="footer-bar">
        <div className="container footer-bar-inner">
          <span>© 2026 Trees Plus Ltd. — All rights reserved.</span>
          <span><a href="#">Privacy Policy</a> · <a href="#">Terms</a> · Site by JNC Squared</span>
        </div>
      </div>
    </footer>
  );
}

// ============== EXPORTS for pages.jsx ==============
Object.assign(window, {
  TPL_Icon: Icon,
  TPL_Placeholder: Placeholder,
  TPL_Nav: Nav,
  TPL_Footer: Footer,
  TPL_EmergencyBanner: EmergencyBanner,
  TPL_BottomCta: BottomCta,
  TPL_QuoteForm: QuoteForm,
  TPL_ReviewCard: ReviewCard,
  TPL_REVIEWS: REVIEWS,
  TPL_FakeMap: FakeMap,
});

// ============== APP ==============
function Homepage() {
  const [tweaks, setTweak] = useTweaks(TWEAK_DEFAULTS);
  const root = useRef(null);

  useEffect(() => {
    if (!root.current) return;
    const map = {
      green:  { primary: "#2F5233", primaryDark: "#243F27", primaryLight: "#3F6B43" },
      orange: { primary: "#D9712C", primaryDark: "#B85B1E", primaryLight: "#E58A4A" },
      gold:   { primary: "#A37425", primaryDark: "#82591A", primaryLight: "#C8964A" },
    };
    const c = map[tweaks.ctaStyle] || map.green;
    root.current.style.setProperty("--cta", c.primary);
    root.current.style.setProperty("--cta-dark", c.primaryDark);
    root.current.style.setProperty("--cta-light", c.primaryLight);
  }, [tweaks.ctaStyle]);

  return (
    <div className="tpl-site" ref={root} data-screen-label="Homepage">
      {tweaks.emergencyBanner && <EmergencyBanner/>}
      <Nav/>
      <Hero layout={tweaks.heroLayout} trustStripStyle={tweaks.trustStripStyle}/>
      <ServicesGrid/>
      <AboutSnippet/>
      <Reviews layout={tweaks.reviewsLayout}/>
      <ServiceArea/>
      <BottomCta/>
      <Footer/>

      <TweaksPanel title="Tweaks" defaultOpen={false}>
        <TweakSection label="Brand & CTA">
          <TweakRadio
            label="CTA color"
            value={tweaks.ctaStyle}
            onChange={v => setTweak("ctaStyle", v)}
            options={[
              { value: "green", label: "Forest" },
              { value: "orange", label: "Orange" },
              { value: "gold", label: "Gold" },
            ]}
          />
        </TweakSection>
        <TweakSection label="Layout">
          <TweakToggle
            label="Emergency banner"
            value={tweaks.emergencyBanner}
            onChange={v => setTweak("emergencyBanner", v)}
          />
          <TweakRadio
            label="Hero layout"
            value={tweaks.heroLayout}
            onChange={v => setTweak("heroLayout", v)}
            options={[
              { value: "split", label: "Split + form" },
              { value: "stack", label: "Stacked" },
            ]}
          />
          <TweakRadio
            label="Reviews"
            value={tweaks.reviewsLayout}
            onChange={v => setTweak("reviewsLayout", v)}
            options={[
              { value: "grid", label: "3-up grid" },
              { value: "carousel", label: "Carousel" },
            ]}
          />
        </TweakSection>
      </TweaksPanel>
    </div>
  );
}

// ============== ROUTER ==============
const PAGE_TITLES = {
  home: "Trees Plus Ltd. — Tree Service in North Atlanta, GA",
  about: "About — Trees Plus Ltd.",
  contact: "Contact — Trees Plus Ltd.",
  "service-removal": "Tree Removal in Marietta, GA — Trees Plus Ltd.",
  "service-pruning": "Pruning + Trimming in Marietta, GA — Trees Plus Ltd.",
  "service-stump": "Stump Grinding in Marietta, GA — Trees Plus Ltd.",
  "service-emergency": "Emergency Tree Removal — Trees Plus Ltd.",
  "service-storm": "Storm Clean Up in Marietta, GA — Trees Plus Ltd.",
};
const PAGE_URLS = {
  home: "treesplusltd.com",
  about: "treesplusltd.com/about-us",
  contact: "treesplusltd.com/contact-us",
  "service-removal": "treesplusltd.com/services/tree-removal-marietta-ga",
  "service-pruning": "treesplusltd.com/services/pruning-trimming-marietta-ga",
  "service-stump": "treesplusltd.com/services/stump-grinding-marietta-ga",
  "service-emergency": "treesplusltd.com/services/emergency-tree-removal-marietta-ga",
  "service-storm": "treesplusltd.com/services/storm-clean-up-marietta-ga",
};

function App() {
  const [page, setPage] = useState("home");
  const [size, setSize] = useState({ w: window.innerWidth - 48, h: window.innerHeight - 48 });
  const scrollRef = useRef(null);

  useEffect(() => {
    window.__tplNavigate = (p) => {
      setPage(p);
      if (scrollRef.current) scrollRef.current.scrollTop = 0;
    };
    const onR = () => setSize({ w: window.innerWidth - 48, h: window.innerHeight - 48 });
    window.addEventListener("resize", onR);
    return () => window.removeEventListener("resize", onR);
  }, []);

  const renderPage = () => {
    if (page === "home") return <Homepage/>;
    if (page === "about" && window.AboutPage) return <window.AboutPage/>;
    if (page === "contact" && window.ContactPage) return <window.ContactPage/>;
    if (page.startsWith("service-") && window.ServicePage) {
      return <window.ServicePage slug={page.replace("service-","")}/>;
    }
    return <Homepage/>;
  };

  return (
    <div className="app-shell">
      <ChromeWindow
        url={PAGE_URLS[page] || PAGE_URLS.home}
        tabs={[{ title: PAGE_TITLES[page] || PAGE_TITLES.home }, { title: "Google Reviews" }]}
        activeIndex={0}
        width={size.w}
        height={size.h}
      >
        <div className="page-scroll" ref={scrollRef}>
          {renderPage()}
        </div>
      </ChromeWindow>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App/>);

import React from "react";
const { useState } = React;
const I = window.TPL_Icon;
const Ph = window.TPL_Placeholder;
const Nav = window.TPL_Nav;
const Footer = window.TPL_Footer;
const Banner = window.TPL_EmergencyBanner;
const BottomCta = window.TPL_BottomCta;
const QuoteForm = window.TPL_QuoteForm;
const ReviewCard = window.TPL_ReviewCard;
const REVIEWS = window.TPL_REVIEWS;
const FakeMap = window.TPL_FakeMap;

// ============== SHARED: INTERIOR HERO ==============
function InteriorHero({ eyebrow, h1, sub, breadcrumb, photoLabel, tone = "deep", cta = true }) {
  return (
    <section className="interior-hero">
      <div className="interior-hero-bg">
        <Ph label={photoLabel} tone={tone} ratio="16/6"/>
        <div className="hero-vignette"/>
      </div>
      <div className="interior-hero-content">
        <nav className="breadcrumb">
          {breadcrumb.map((b, i) => (
            <span key={i}>
              {i > 0 && <span className="bc-sep">/</span>}
              {b.href ? <a href="#" onClick={(e) => { e.preventDefault(); window.__tplNavigate?.(b.href); }}>{b.label}</a> : <span>{b.label}</span>}
            </span>
          ))}
        </nav>
        <span className="eyebrow eyebrow-light"><span className="eyebrow-dot"/> {eyebrow}</span>
        <h1>{h1}</h1>
        <p className="hero-sub">{sub}</p>
        {cta && (
          <div className="hero-ctas">
            <button className="btn btn-primary btn-lg" onClick={() => window.__tplNavigate?.("contact")}>Get a Free Quote <I name="arrow" size={18}/></button>
            <a href="tel:+14045550199" className="btn btn-ghost btn-lg"><I name="phone" size={18}/> (404) 555-0199</a>
          </div>
        )}
      </div>
    </section>
  );
}

// ============== ABOUT PAGE ==============
function AboutPage() {
  const values = [
    { icon: "shield", t: "Licensed & Fully Insured", d: "Full liability + workers' comp coverage on every job. We share certificates on request." },
    { icon: "chat", t: "Free, No-Pressure Estimates", d: "An ISA-certified arborist walks the property with you and writes a clear scope." },
    { icon: "bolt", t: "24/7 Emergency Availability", d: "Storm hits at 2 AM? We answer the phone. Crews dispatched within the hour." },
    { icon: "leaf", t: "Certified, Trained Crew", d: "Every climber is trained in modern rigging, ANSI Z133 safety, and tree biology." },
    { icon: "cleanup", t: "Clean Jobsite Guarantee", d: "We leave your property cleaner than we found it — debris hauled, lawn raked." },
    { icon: "dollar", t: "Transparent, Upfront Pricing", d: "Written estimate. No surprise upcharges. Financing available on bigger jobs." },
  ];

  const certs = [
    { name: "ISA Certified Arborist", sub: "International Society of Arboriculture · Member since 2011" },
    { name: "TCIA Member", sub: "Tree Care Industry Association · Accredited" },
    { name: "Licensed & Insured", sub: "GA contractor license · $2M general liability" },
    { name: "BBB Accredited", sub: "A+ Rating · Better Business Bureau" },
  ];

  const team = [
    { name: "Marcus Reyes", title: "Founder & Lead Arborist", bio: "ISA-certified. 20 years in the trade. Built Trees Plus from a single truck in 2009." },
    { name: "Devon Park", title: "Operations Manager", bio: "Coordinates crews, schedules estimates, and answers the emergency line at 3 AM." },
    { name: "Carla Whitfield", title: "Senior Climber", bio: "9 years climbing. Specializes in technical removals near homes and power lines." },
  ];

  return (
    <div className="tpl-site" data-screen-label="02 About">
      <Banner/>
      <Nav/>
      <InteriorHero
        eyebrow="About Trees Plus"
        h1={<>About Trees Plus Ltd. — North Atlanta's <em>trusted local</em> tree service.</>}
        sub="Family owned. Locally rooted. ISA-certified arborists who've been caring for the trees of Cobb County since 2009."
        breadcrumb={[{ label: "Home", href: "home" }, { label: "About Us" }]}
        photoLabel="team & company trucks"
      />

      {/* Our Story */}
      <section className="section about-snippet">
        <div className="container about-grid">
          <div className="about-media">
            <div className="about-img-main"><Ph label="founder & crew portrait" ratio="4/5" tone="warm"/></div>
            <div className="about-img-stack">
              <Ph label="climber in canopy" ratio="1/1" tone="sage"/>
              <div className="about-badge">
                <I name="leaf" size={28} color="#C8964A"/>
                <strong>Locally Rooted</strong>
                <span>Marietta, GA · Since 2009</span>
              </div>
            </div>
          </div>
          <div className="about-text">
            <span className="eyebrow"><span className="eyebrow-dot"/> Our Story</span>
            <h2>Who we are.</h2>
            <p>Trees Plus Ltd. started in 2009 with one truck, one chipper, and a simple promise: do the work right, leave the property cleaner than you found it, and never quote a price you can't honor.</p>
            <p>Seventeen years and 500+ jobs later, that's still the standard. We're an ISA-certified, family-owned crew that grew up climbing the same oaks, hickories and pines we now look after. Every member of our team lives within 20 miles of our Marietta shop.</p>
            <p>From routine canopy pruning to 90-foot storm-damaged red oaks leaning over a kitchen — we treat your property like it's our own.</p>
            <div className="about-stats">
              <div className="stat"><span className="stat-num">15+</span><span className="stat-label">Years in Business</span></div>
              <div className="stat"><span className="stat-num">500+</span><span className="stat-label">Jobs Completed</span></div>
              <div className="stat"><span className="stat-num">4.9★</span><span className="stat-label">Google Rating</span></div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="section services">
        <div className="container">
          <div className="section-head section-head-center">
            <span className="eyebrow"><span className="eyebrow-dot"/> Why Choose Us</span>
            <h2>Why North Atlanta homeowners <em>choose Trees Plus.</em></h2>
            <p className="section-lead">Six reasons your neighbors keep calling us back — and referring us to their friends.</p>
          </div>
          <div className="value-grid">
            {values.map(v => (
              <div key={v.t} className="value-card">
                <div className="service-icon"><I name={v.icon} size={22}/></div>
                <h3>{v.t}</h3>
                <p>{v.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Credentials */}
      <section className="section about-snippet">
        <div className="container">
          <div className="section-head section-head-center">
            <span className="eyebrow"><span className="eyebrow-dot"/> Certifications</span>
            <h2>Our credentials &amp; certifications.</h2>
          </div>
          <div className="cert-row">
            {certs.map(c => (
              <div key={c.name} className="cert-card">
                <div className="cert-logo"><Ph label={c.name.split(" ")[0]} ratio="3/2" tone="warm"/></div>
                <strong>{c.name}</strong>
                <span>{c.sub}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Meet the Team */}
      <section className="section reviews">
        <div className="container">
          <div className="section-head section-head-center">
            <span className="eyebrow"><span className="eyebrow-dot"/> The Crew</span>
            <h2>Meet the Trees Plus team.</h2>
            <p className="section-lead">Real people, real names, real experience. No faceless corporation — when you call, you talk to one of these folks.</p>
          </div>
          <div className="team-grid">
            {team.map(t => (
              <article key={t.name} className="team-card">
                <div className="team-photo"><Ph label="team headshot" ratio="1/1" tone="warm"/></div>
                <h3>{t.name}</h3>
                <span className="team-title">{t.title}</span>
                <p>{t.bio}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Reviews strip */}
      <section className="section about-snippet">
        <div className="container">
          <div className="section-head section-head-center">
            <span className="eyebrow"><span className="eyebrow-dot"/> Reviews</span>
            <h2>Don't take our word for it.</h2>
          </div>
          <div className="reviews-grid">
            {REVIEWS.slice(0,3).map((r,i) => <ReviewCard key={i} review={r}/>)}
          </div>
          <div className="reviews-foot">
            <a href="#" className="btn btn-secondary">Read all reviews on Google <I name="arrow" size={16}/></a>
          </div>
        </div>
      </section>

      <BottomCta/>
      <Footer/>
    </div>
  );
}

// ============== CONTACT PAGE ==============
function ContactPage() {
  const faqs = [
    { q: "Do you offer free estimates?", a: "Yes — always free, with no obligation. An ISA-certified arborist walks the property with you and writes a detailed scope." },
    { q: "Are you licensed and insured?", a: "Yes — fully licensed in the state of Georgia, with $2M general liability and full workers' comp coverage. Certificates on request." },
    { q: "Do you offer emergency service?", a: "Yes — 24/7/365. Storm-related calls are typically dispatched within 2 hours." },
    { q: "What areas do you serve?", a: "Marietta, Kennesaw, Smyrna, Sandy Springs, Roswell, Alpharetta, East Cobb, Vinings, Acworth, Powder Springs and surrounding Cobb County." },
  ];
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <div className="tpl-site" data-screen-label="03 Contact">
      <Banner/>
      <Nav/>
      <InteriorHero
        eyebrow="Contact"
        h1={<>Contact Trees Plus Ltd. — <em>Get your free estimate.</em></>}
        sub="We serve Marietta, Kennesaw, Smyrna, Sandy Springs, Roswell &amp; surrounding areas. Free, no-obligation quotes — typically responded to within 2 business hours."
        breadcrumb={[{ label: "Home", href: "home" }, { label: "Contact Us" }]}
        photoLabel="dispatcher on phone / friendly office shot"
        cta={false}
      />

      <section className="section">
        <div className="container contact-grid">
          <div className="contact-form-wrap">
            <QuoteForm/>
          </div>
          <aside className="contact-info">
            <div className="contact-card">
              <span className="eyebrow"><span className="eyebrow-dot"/> Get In Touch</span>
              <h2>Or reach us <em>directly.</em></h2>

              <div className="contact-rows">
                <a href="tel:+14045550199" className="contact-row">
                  <span className="cr-icon"><I name="phone" size={18}/></span>
                  <div>
                    <strong>(404) 555-0199</strong>
                    <span>Tap to call · 24/7 emergency line</span>
                  </div>
                </a>
                <a href="mailto:hello@treesplusltd.com" className="contact-row">
                  <span className="cr-icon"><I name="chat" size={18}/></span>
                  <div>
                    <strong>hello@treesplusltd.com</strong>
                    <span>Replies within 2 business hours</span>
                  </div>
                </a>
                <div className="contact-row">
                  <span className="cr-icon"><I name="pin" size={18}/></span>
                  <div>
                    <strong>1234 Powder Springs Rd</strong>
                    <span>Marietta, GA 30064</span>
                  </div>
                </div>
              </div>

              <div className="hours-block">
                <h4>Business Hours</h4>
                <ul className="hours">
                  <li><span>Mon – Fri</span><span>7:00a — 6:00p</span></li>
                  <li><span>Saturday</span><span>8:00a — 4:00p</span></li>
                  <li><span>Sunday</span><span>By appt.</span></li>
                  <li className="emergency-note"><span>Emergency</span><span>24 / 7 / 365</span></li>
                </ul>
              </div>
            </div>
          </aside>
        </div>
      </section>

      {/* Service Area Map */}
      <section className="section service-area" style={{ background: "var(--bg-cream)" }}>
        <div className="container">
          <div className="section-head section-head-center">
            <span className="eyebrow"><span className="eyebrow-dot"/> Service Area</span>
            <h2>Proudly serving the <em>greater North Atlanta area.</em></h2>
          </div>
          <div className="map-wrap" style={{ aspectRatio: "16/8" }}>
            <FakeMap/>
            <div className="map-callout">
              <I name="pin" size={16} color="#6B2418"/>
              <div><strong>Trees Plus HQ</strong><span>Marietta, GA · Mon–Sat</span></div>
            </div>
          </div>
          <div className="city-tags">
            {["Marietta","Kennesaw","Smyrna","Sandy Springs","Roswell","Alpharetta","East Cobb","Duluth","Vinings","Acworth","Dunwoody","Powder Springs"].map(c => (
              <span key={c} className="city-tag-chip"><I name="pin" size={12}/> {c}</span>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section">
        <div className="container faq-section">
          <div className="section-head section-head-center">
            <span className="eyebrow"><span className="eyebrow-dot"/> FAQ</span>
            <h2>Common questions.</h2>
          </div>
          <div className="faq-list">
            {faqs.map((f, i) => (
              <div key={i} className={`faq-item ${openFaq === i ? "open" : ""}`}>
                <button className="faq-q" onClick={() => setOpenFaq(openFaq === i ? -1 : i)}>
                  <span>{f.q}</span>
                  <I name="chevron" size={20}/>
                </button>
                {openFaq === i && <div className="faq-a">{f.a}</div>}
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer/>
    </div>
  );
}

// ============== SERVICE PAGE ==============
const SERVICE_CONFIG = {
  removal: {
    name: "Tree Removal",
    h1: <>Professional <em>Tree Removal</em> in North Atlanta, GA.</>,
    sub: "Safe, efficient removal of hazardous, dead, or unwanted trees — large or small, near homes or power lines.",
    photo: "crew removing large oak with crane",
    icon: "saw",
    overview: "Tree removal is a controlled, technical process — not just \"cutting it down.\" We assess the tree's lean, decay, surrounding structures, and access, then plan rigging, drop zones, and cleanup before a single cut is made.",
    overview2: "Whether it's a single dead pine or a 90-foot oak leaning toward your roof, our ISA-certified crew removes it without damaging your lawn, your fence, or your sanity.",
    process: [
      { t: "Free Assessment", d: "Certified arborist evaluates the tree, surrounding risks, and best removal method." },
      { t: "Detailed Quote", d: "Written scope with pricing, timeline, and cleanup included. No surprises." },
      { t: "Safe Execution", d: "Rigged removal with proper PPE, drop zones, and ANSI Z133 protocols." },
      { t: "Full Cleanup", d: "All wood, brush, and debris hauled away. Lawn raked. Property pristine." },
    ],
    faqs: [
      { q: "How much does tree removal cost?", a: "Most residential removals in Marietta range from $400 to $4,500 depending on size, access, and complexity. We always quote in writing, free." },
      { q: "Will you damage my lawn?", a: "Standard removals use plywood mats and careful rigging. For tight spaces or wet conditions we can crane-lift sections out." },
      { q: "Do you grind the stump too?", a: "Yes — stump grinding is offered as an add-on or a standalone service. Most clients bundle it with the removal." },
      { q: "How long does a removal take?", a: "Most single-tree residential removals take 3–6 hours including cleanup. Larger or technical jobs may take a full day." },
    ],
    related: ["pruning", "stump", "emergency"],
  },
  pruning: {
    name: "Pruning + Trimming",
    h1: <>Expert <em>Tree Pruning &amp; Trimming</em> in Marietta, GA.</>,
    sub: "Promote healthy growth, protect your property, and shape mature trees with structural pruning by certified arborists.",
    photo: "arborist climbing oak with hand saw",
    icon: "branch",
    overview: "Pruning is the single most beneficial — and most commonly mis-done — service in tree care. Bad cuts can ruin a tree's structure for decades. We use ISA-recommended techniques: thinning, raising, reduction, and structural pruning.",
    overview2: "If you're seeing dead branches, limbs over the roof, dense crowns, or a tree that just \"looks off,\" a properly timed prune can extend its life by 20+ years.",
    process: [
      { t: "Health Assessment", d: "We evaluate your tree's structure, biology, and pruning needs before any cut." },
      { t: "Custom Plan", d: "Thinning, raising, reduction, or structural — we choose the right approach for your tree." },
      { t: "Precision Cuts", d: "Climbers use proper technique to protect bark, branch collars, and long-term health." },
      { t: "Clean Finish", d: "All trimmings hauled, chipped on-site, or left for firewood — your choice." },
    ],
    faqs: [
      { q: "When is the best time to prune?", a: "Late winter (Jan–Mar) is ideal for most species — minimal sap loss, no leaves to obscure structure, and trees heal fastest going into spring." },
      { q: "How much should I prune off?", a: "Never more than 25% of the live canopy in a single year. Healthy mature trees usually only need 10–15%." },
      { q: "Can topping a tree help it?", a: "No — topping is one of the most damaging things you can do to a tree. We never top. We can do a proper crown reduction instead." },
      { q: "Will pruning hurt the tree?", a: "Done right, pruning extends a tree's life. Done wrong, it shortens it. That's why we send certified arborists." },
    ],
    related: ["removal", "stump", "storm"],
  },
  stump: {
    name: "Stump Grinding",
    h1: <>Stump Grinding &amp; Removal in <em>Marietta, GA.</em></>,
    sub: "Grind stumps below grade so you can replant, repave, or reclaim your yard. Most stumps done in under 60 minutes.",
    photo: "stump grinder machine in front yard",
    icon: "stump",
    overview: "A leftover stump is more than an eyesore — it's a tripping hazard, a termite invitation, and a barrier to replanting or paving. We grind 6–12 inches below grade so you can plant grass, lay sod, or pour a patio.",
    overview2: "We bring a self-propelled grinder that fits through standard 36\" gates. Mulch is left on-site for landscaping or hauled away — your call.",
    process: [
      { t: "Site Walkthrough", d: "We mark utilities, sprinklers, and irrigation before bringing in the grinder." },
      { t: "Below-Grade Grind", d: "Stump ground 6–12\" below soil — deep enough for replanting or paving." },
      { t: "Mulch Decision", d: "Take the mulch for your beds, or we haul it away. Your choice, no upcharge." },
      { t: "Backfill & Rake", d: "Hole filled, soil leveled, area raked clean." },
    ],
    faqs: [
      { q: "How deep do you grind?", a: "Standard grind is 6\" below grade. We can go to 12\" if you're planting a new tree or pouring concrete." },
      { q: "Can you grind multiple stumps in one visit?", a: "Yes — multi-stump jobs are common and discounted per-stump. We've ground 12+ in a single morning." },
      { q: "What about the roots?", a: "Standard grinding handles the stump and main flare. Lateral roots decompose naturally over 2–3 years." },
      { q: "Will it damage my yard?", a: "Modern grinders are tracked and gentle. We use lawn boards on tight or wet ground." },
    ],
    related: ["removal", "pruning", "cleanup"],
  },
  emergency: {
    name: "Emergency Tree Removal",
    h1: <><em>24/7 Emergency Tree Removal</em> in Marietta, GA.</>,
    sub: "Tree on your house, car, or fence? We answer the phone day or night and dispatch within the hour.",
    photo: "downed tree on home / storm damage",
    icon: "storm",
    overview: "When a tree comes down on your property at 2 AM, you don't need a quote — you need a crew. Trees Plus is one of the few North Atlanta companies with a true 24/7 emergency line, on-call climbers, and crane access for major incidents.",
    overview2: "We coordinate directly with your insurance adjuster, document everything, and prioritize safety, structural protection, and getting your life back to normal — fast.",
    process: [
      { t: "Call Anytime", d: "Real human answers the emergency line — never a voicemail. Crew dispatched within the hour." },
      { t: "Make Safe", d: "First priority: stabilize the tree, secure the area, prevent further damage." },
      { t: "Insurance Coordination", d: "We document with photos, work directly with your adjuster, and bill insurance when applicable." },
      { t: "Removal & Cleanup", d: "Tree removed, debris hauled, tarps installed if your roof is open. Property restored." },
    ],
    faqs: [
      { q: "How quickly can you get here?", a: "Most Cobb County emergencies are on-site within 60–90 minutes. Storm peaks can extend that — we go in dispatch order." },
      { q: "Will my insurance cover it?", a: "Most homeowners policies cover emergency tree removal when a tree damages a structure. We document everything for your adjuster." },
      { q: "Is the emergency price higher?", a: "Slightly — overtime crew rates apply. But emergency calls are billed transparently with the same written scope as a standard quote." },
      { q: "Do you handle trees on power lines?", a: "If a tree is on a live line, call Georgia Power first (1-888-891-0938). Once the line is de-energized, we can safely remove the tree." },
    ],
    related: ["storm", "removal", "stump"],
    urgent: true,
  },
  storm: {
    name: "Storm Clean Up",
    h1: <>Storm Damage <em>Tree Cleanup</em> in Marietta, GA.</>,
    sub: "Full debris removal and property restoration after high winds, storms, or ice events.",
    photo: "post-storm debris cleanup crew at work",
    icon: "cleanup",
    overview: "After a storm, the worst part isn't always the fallen tree — it's the field of broken limbs, scattered branches, and debris covering every inch of your yard. We handle the cleanup so you can focus on your family.",
    overview2: "Whether it's a single yard full of branches or a whole-neighborhood ice event, we mobilize crews, chippers, and trucks to clear, haul, and restore your property to pre-storm condition.",
    process: [
      { t: "Damage Assessment", d: "Walk the property, identify hazards, hung-up limbs, and structural risks." },
      { t: "Hazard Removal", d: "Hung limbs and damaged trees taken down before cleanup begins." },
      { t: "Debris Haul-Off", d: "All branches, limbs, and brush chipped or hauled. Yard raked clean." },
      { t: "Restoration", d: "Lawn ruts repaired, mulch beds touched up, property restored." },
    ],
    faqs: [
      { q: "Do you respond to neighborhood-wide storm events?", a: "Yes — we mobilize multiple crews and chipper trucks for major events. Call early; we run on a first-come, first-served basis after immediate emergencies." },
      { q: "How is storm cleanup priced?", a: "Per-job written quote based on debris volume and access. We can also bill insurance directly when applicable." },
      { q: "Can you haul away the wood for free?", a: "Standard cleanup includes haul-off. Some clients keep the cordwood for fireplaces — your call." },
      { q: "Do you handle just debris, no trees?", a: "Yes — pure debris cleanup is offered. Often homeowners cleared the trees themselves but need help with the haul-out." },
    ],
    related: ["emergency", "removal", "cleanup"],
  },
};

function ServicePage({ slug }) {
  const cfg = SERVICE_CONFIG[slug] || SERVICE_CONFIG.removal;
  const [openFaq, setOpenFaq] = useState(0);
  const allServices = {
    removal: { name: "Tree Removal", icon: "saw", desc: "Safe removal of hazardous, dead, or unwanted trees.", slug: "service-removal" },
    pruning: { name: "Pruning + Trimming", icon: "branch", desc: "Structural pruning to protect property and promote growth.", slug: "service-pruning" },
    stump: { name: "Stump Grinding", icon: "stump", desc: "Grind stumps below grade so you can replant or repave.", slug: "service-stump" },
    emergency: { name: "Emergency Removal", icon: "storm", desc: "24/7 storm response — crew dispatched within the hour.", slug: "service-emergency" },
    cleanup: { name: "Storm Clean Up", icon: "cleanup", desc: "Debris removal and property restoration after storms.", slug: "service-storm" },
    storm: { name: "Storm Clean Up", icon: "cleanup", desc: "Debris removal and property restoration after storms.", slug: "service-storm" },
  };
  const related = cfg.related.map(r => allServices[r]).filter(Boolean);
  const screenLabel = `04 ${cfg.name}`;

  return (
    <div className="tpl-site" data-screen-label={screenLabel}>
      <Banner/>
      <Nav/>
      <InteriorHero
        eyebrow={cfg.urgent ? "24/7 Emergency Service" : `Service · ${cfg.name}`}
        h1={cfg.h1}
        sub={cfg.sub}
        breadcrumb={[{ label: "Home", href: "home" }, { label: "Services" }, { label: cfg.name }]}
        photoLabel={cfg.photo}
        tone="deep"
      />

      {/* Overview */}
      <section className="section">
        <div className="container service-overview">
          <div>
            <span className="eyebrow"><span className="eyebrow-dot"/> Overview</span>
            <h2>What is <em>{cfg.name.toLowerCase()}?</em></h2>
            <p>{cfg.overview}</p>
            <p>{cfg.overview2}</p>
            <button className="btn btn-primary" onClick={() => window.__tplNavigate?.("contact")}>Get a free quote <I name="arrow" size={16}/></button>
          </div>
          <div className="service-overview-img">
            <Ph label={`${cfg.name.toLowerCase()} in action`} ratio="4/5" tone="warm"/>
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="section services">
        <div className="container">
          <div className="section-head section-head-center">
            <span className="eyebrow"><span className="eyebrow-dot"/> Our Process</span>
            <h2>How our <em>{cfg.name.toLowerCase()}</em> works.</h2>
          </div>
          <div className="process-grid">
            {cfg.process.map((p, i) => (
              <div key={p.t} className="process-card">
                <div className="process-num">{String(i+1).padStart(2,"0")}</div>
                <h3>{p.t}</h3>
                <p>{p.d}</p>
                {i < cfg.process.length - 1 && <div className="process-line"/>}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Inline Quote Form */}
      <section className="section inline-quote-section">
        <div className="container inline-quote-grid">
          <div>
            <span className="eyebrow"><span className="eyebrow-dot"/> Free Estimate</span>
            <h2>Request a free <em>{cfg.name.toLowerCase()}</em> estimate.</h2>
            <p>Get a written, no-obligation quote from a certified arborist. We typically respond within 2 business hours.</p>
            <ul className="hero-bullets" style={{ gridTemplateColumns: "1fr", maxWidth: 380 }}>
              <li><I name="shield" size={16}/> Licensed &amp; Insured</li>
              <li><I name="check" size={16}/> No-Obligation Quote</li>
              <li><I name="clock" size={16}/> Fast Response</li>
              <li><I name="dollar" size={16}/> Financing Available</li>
            </ul>
          </div>
          <div><QuoteForm/></div>
        </div>
      </section>

      {/* Why Trees Plus */}
      <section className="section about-snippet">
        <div className="container">
          <div className="section-head section-head-center">
            <span className="eyebrow"><span className="eyebrow-dot"/> Why Us</span>
            <h2>Why North Atlanta homeowners <em>trust Trees Plus.</em></h2>
          </div>
          <div className="value-grid value-grid-4">
            {[
              { icon: "shield", t: "Licensed & Insured", d: "$2M general liability + workers' comp coverage." },
              { icon: "pin", t: "Local Experts", d: "Family-owned, based in Marietta since 2009." },
              { icon: "chat", t: "Free Estimates", d: "Written quotes with no surprise upcharges." },
              { icon: "check", t: "Satisfaction Guaranteed", d: "We're not done until you're happy." },
            ].map(v => (
              <div key={v.t} className="value-card value-card-sm">
                <div className="service-icon"><I name={v.icon} size={20}/></div>
                <h3>{v.t}</h3>
                <p>{v.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section services">
        <div className="container faq-section">
          <div className="section-head section-head-center">
            <span className="eyebrow"><span className="eyebrow-dot"/> FAQ</span>
            <h2>Frequently asked questions about <em>{cfg.name.toLowerCase()}.</em></h2>
          </div>
          <div className="faq-list">
            {cfg.faqs.map((f, i) => (
              <div key={i} className={`faq-item ${openFaq === i ? "open" : ""}`}>
                <button className="faq-q" onClick={() => setOpenFaq(openFaq === i ? -1 : i)}>
                  <span>{f.q}</span>
                  <I name="chevron" size={20}/>
                </button>
                {openFaq === i && <div className="faq-a">{f.a}</div>}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Service Area */}
      <section className="section">
        <div className="container service-area-callout">
          <div>
            <span className="eyebrow"><span className="eyebrow-dot"/> Service Area</span>
            <h2>{cfg.name} <em>throughout North Atlanta.</em></h2>
            <p>We serve Marietta, Kennesaw, Smyrna, Sandy Springs, Roswell, Alpharetta, and the surrounding Cobb County communities.</p>
            <button className="btn btn-secondary" onClick={() => window.__tplNavigate?.("contact")}>Check if we serve your area <I name="arrow" size={16}/></button>
          </div>
          <div className="city-grid">
            {["Marietta","Kennesaw","Smyrna","Sandy Springs","Roswell","Alpharetta","East Cobb","Vinings","Acworth","Powder Springs","Dunwoody","Duluth"].map(c => (
              <span key={c} className="city-tag-chip"><I name="pin" size={12}/> {c}</span>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section reviews">
        <div className="container">
          <div className="section-head section-head-center">
            <span className="eyebrow"><span className="eyebrow-dot"/> Reviews</span>
            <h2>What customers say about our <em>{cfg.name.toLowerCase()}.</em></h2>
          </div>
          <div className="reviews-grid">
            {REVIEWS.slice(0,3).map((r,i) => <ReviewCard key={i} review={r}/>)}
          </div>
        </div>
      </section>

      {/* Related Services */}
      <section className="section">
        <div className="container">
          <div className="section-head section-head-center">
            <span className="eyebrow"><span className="eyebrow-dot"/> Related Services</span>
            <h2>Other tree services we offer.</h2>
          </div>
          <div className="related-grid">
            {related.map(s => (
              <a key={s.name} href="#" onClick={(e) => { e.preventDefault(); window.__tplNavigate?.(s.slug); }} className="service-card">
                <div className="service-img"><Ph label={`${s.name.toLowerCase()} photo`} ratio="4/3" tone="warm"/></div>
                <div className="service-body">
                  <div className="service-icon"><I name={s.icon} size={22}/></div>
                  <h3>{s.name}</h3>
                  <p>{s.desc}</p>
                  <span className="learn-more">Learn more <I name="arrow" size={14}/></span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      <BottomCta/>
      <Footer/>
    </div>
  );
}

Object.assign(window, { AboutPage, ContactPage, ServicePage });

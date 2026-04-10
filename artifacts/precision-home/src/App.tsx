import { useEffect, useRef, useState } from "react";

function useReveal() {
  const ref = useRef<HTMLElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          obs.disconnect();
        }
      },
      { threshold: 0.12 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return { ref, visible };
}

function RevealDiv({
  className,
  children,
  style,
}: {
  className?: string;
  children: React.ReactNode;
  style?: React.CSSProperties;
}) {
  const { ref, visible } = useReveal();
  return (
    <div
      ref={ref as React.RefObject<HTMLDivElement>}
      className={`${className ?? ""} ${visible ? "visible" : ""}`}
      style={style}
    >
      {children}
    </div>
  );
}

function StarIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor">
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
    </svg>
  );
}

function ArrowRight() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
    >
      <line x1="5" y1="12" x2="19" y2="12" />
      <polyline points="12 5 19 12 12 19" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}

export default function App() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const closeMenu = () => setMobileOpen(false);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
    closeMenu();
  };

  return (
    <>
      {/* NAVBAR */}
      <nav id="navbar" className={scrolled ? "scrolled" : ""}>
        <a href="#" className="nav-logo" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: "smooth" }); }}>
          <div className="nav-logo-mark">
            <svg viewBox="0 0 34 34" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect width="34" height="34" rx="7" fill="#1A4FBF" />
              <line x1="7" y1="27" x2="27" y2="7" stroke="white" strokeWidth="2" strokeLinecap="round" />
              <line x1="7" y1="20" x2="20" y2="7" stroke="rgba(255,255,255,0.45)" strokeWidth="1.5" strokeLinecap="round" />
              <line x1="14" y1="27" x2="27" y2="14" stroke="rgba(255,255,255,0.45)" strokeWidth="1.5" strokeLinecap="round" />
              <circle cx="17" cy="17" r="2.5" fill="white" />
            </svg>
          </div>
          Precision Home
        </a>
        <ul className="nav-links">
          <li><a href="#services" onClick={(e) => handleNavClick(e, "services")}>Services</a></li>
          <li><a href="#about" onClick={(e) => handleNavClick(e, "about")}>About</a></li>
          <li><a href="#gallery" onClick={(e) => handleNavClick(e, "gallery")}>Work</a></li>
          <li><a href="#testimonials" onClick={(e) => handleNavClick(e, "testimonials")}>Reviews</a></li>
          <li><a href="#contact" onClick={(e) => handleNavClick(e, "contact")}>Contact</a></li>
        </ul>
        <a href="#contact" className="nav-cta" onClick={(e) => handleNavClick(e, "contact")}>Get a Quote</a>
        <button
          className="nav-hamburger"
          onClick={() => setMobileOpen((o) => !o)}
          aria-label="Toggle menu"
        >
          <span />
          <span />
          <span />
        </button>
      </nav>

      {/* MOBILE MENU */}
      <div id="mobile-menu" className={mobileOpen ? "open" : ""}>
        <a href="#services" onClick={(e) => handleNavClick(e, "services")}>Services</a>
        <a href="#about" onClick={(e) => handleNavClick(e, "about")}>About</a>
        <a href="#gallery" onClick={(e) => handleNavClick(e, "gallery")}>Work</a>
        <a href="#testimonials" onClick={(e) => handleNavClick(e, "testimonials")}>Reviews</a>
        <a href="#contact" onClick={(e) => handleNavClick(e, "contact")}>Contact</a>
        <a
          href="#contact"
          onClick={(e) => handleNavClick(e, "contact")}
          className="btn-primary"
          style={{ textAlign: "center", display: "block" }}
        >
          Get a Quote
        </a>
      </div>

      {/* HERO */}
      <section id="hero">
        <div className="abs-lines">
          <svg
            width="100%"
            height="100%"
            viewBox="0 0 1400 800"
            preserveAspectRatio="xMidYMid slice"
            xmlns="http://www.w3.org/2000/svg"
          >
            <line x1="900" y1="0" x2="1400" y2="500" stroke="#1A4FBF" strokeWidth="1" opacity="0.08" />
            <line x1="800" y1="0" x2="1400" y2="600" stroke="#1A4FBF" strokeWidth="0.5" opacity="0.06" />
            <line x1="1000" y1="0" x2="1400" y2="400" stroke="#1A4FBF" strokeWidth="0.5" opacity="0.06" />
            <line x1="1100" y1="0" x2="1400" y2="300" stroke="#0E9B87" strokeWidth="0.5" opacity="0.1" />
            <line x1="1050" y1="0" x2="1400" y2="350" stroke="#0E9B87" strokeWidth="0.5" opacity="0.07" />
            <line x1="1150" y1="0" x2="1400" y2="250" stroke="#0E9B87" strokeWidth="0.5" opacity="0.07" />
            <path d="M 80 720 L 80 640 L 160 640" fill="none" stroke="#1A4FBF" strokeWidth="1.5" opacity="0.14" strokeLinecap="round" />
            <circle cx="80" cy="640" r="4" fill="#1A4FBF" opacity="0.14" />
            <pattern id="dots" width="60" height="60" patternUnits="userSpaceOnUse">
              <circle cx="30" cy="30" r="1.2" fill="#1A4FBF" opacity="0.15" />
            </pattern>
            <rect x="0" y="0" width="50%" height="100%" fill="url(#dots)" />
            <line x1="200" y1="750" x2="500" y2="750" stroke="#1A4FBF" strokeWidth="0.8" opacity="0.1" strokeDasharray="4 8" />
            <line x1="200" y1="745" x2="200" y2="755" stroke="#1A4FBF" strokeWidth="1" opacity="0.12" />
            <line x1="350" y1="745" x2="350" y2="755" stroke="#1A4FBF" strokeWidth="1" opacity="0.12" />
            <line x1="500" y1="745" x2="500" y2="755" stroke="#1A4FBF" strokeWidth="1" opacity="0.12" />
          </svg>
        </div>

        <RevealDiv className="hero-text reveal">
          <div className="hero-eyebrow">Licensed &amp; Insured · Since 2008</div>
          <h1 className="hero-h1">
            Every Job Done<br />
            With <span className="accent">Precision.</span>
          </h1>
          <div className="hero-rule" />
          <p className="hero-sub">
            From electrical and plumbing to full renovations — Precision Home Services delivers expert craftsmanship, on-time execution, and results built to last. Lake Charles' most trusted home services team.
          </p>
          <div className="hero-actions">
            <a href="#contact" className="btn-primary" onClick={(e) => handleNavClick(e, "contact")}>Request a Free Quote</a>
            <a href="#services" className="btn-outline" onClick={(e) => handleNavClick(e, "services")}>View Services</a>
          </div>
          <div className="hero-stats">
            <div className="stat-item">
              <div className="stat-num">15+</div>
              <div className="stat-label">Years Experience</div>
            </div>
            <div className="stat-item">
              <div className="stat-num">2,400+</div>
              <div className="stat-label">Jobs Completed</div>
            </div>
            <div className="stat-item">
              <div className="stat-num">98%</div>
              <div className="stat-label">5-Star Reviews</div>
            </div>
          </div>
        </RevealDiv>

        <RevealDiv className="hero-visual reveal" style={{ transitionDelay: "0.2s" }}>
          <div className="hero-img-wrap">
            <svg
              viewBox="0 0 50 50"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              style={{ position: "absolute", top: "-12px", left: "-12px", zIndex: 3, width: "44px", height: "44px" }}
            >
              <path d="M40 2 L2 2 L2 40" stroke="#1A4FBF" strokeWidth="2.5" strokeLinecap="round" fill="none" opacity="0.7" />
            </svg>
            <svg
              viewBox="0 0 50 50"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              style={{ position: "absolute", bottom: "-12px", right: "-12px", zIndex: 3, width: "44px", height: "44px" }}
            >
              <path d="M10 48 L48 48 L48 10" stroke="#0E9B87" strokeWidth="2.5" strokeLinecap="round" fill="none" opacity="0.7" />
            </svg>
            <img
              src="https://images.unsplash.com/photo-1621905251918-48416bd8575a?w=800&q=80"
              alt="Professional home services technician at work"
              loading="eager"
            />
          </div>
          <div className="hero-badge">
            <div className="hero-badge-icon">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="20 6 9 17 4 12" />
              </svg>
            </div>
            <div className="hero-badge-text">
              <strong>Licensed &amp; Insured</strong>
              <span>Louisiana State Certified</span>
            </div>
          </div>
        </RevealDiv>
      </section>

      {/* SERVICES */}
      <section className="section" id="services">
        <div className="abs-lines" style={{ opacity: 1 }}>
          <svg width="100%" height="100%" viewBox="0 0 1400 700" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
            <line x1="1200" y1="0" x2="1400" y2="200" stroke="#1A4FBF" strokeWidth="0.8" opacity="0.06" />
            <line x1="1150" y1="0" x2="1400" y2="250" stroke="#1A4FBF" strokeWidth="0.5" opacity="0.04" />
            <line x1="1250" y1="0" x2="1400" y2="150" stroke="#1A4FBF" strokeWidth="0.5" opacity="0.04" />
          </svg>
        </div>
        <div style={{ position: "relative", zIndex: 1 }}>
          <RevealDiv className="section-header center reveal">
            <div className="section-label">What We Do</div>
            <h2 className="section-heading">Expert Services,<br />Precise Results</h2>
            <p className="section-sub">We handle every corner of your home with certified professionals and a relentless attention to detail.</p>
          </RevealDiv>
          <div className="services-grid">
            <RevealDiv className="service-card reveal stagger-1">
              <div className="service-num">01</div>
              <div className="service-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
                </svg>
              </div>
              <div className="service-title">Electrical Systems</div>
              <p className="service-desc">Panel upgrades, rewiring, outlet installations, and code compliance inspections — handled safely by our licensed electricians.</p>
              <a href="#contact" className="service-link" onClick={(e) => handleNavClick(e, "contact")}>
                Request Service <ArrowRight />
              </a>
            </RevealDiv>
            <RevealDiv className="service-card reveal stagger-2">
              <div className="service-num">02</div>
              <div className="service-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 22a8 8 0 0 1-8-8c0-3.6 2.8-7.6 5.6-10.4a3 3 0 0 1 4.8 0C17.2 6.4 20 10.4 20 14a8 8 0 0 1-8 8z" />
                </svg>
              </div>
              <div className="service-title">Plumbing &amp; Pipe Work</div>
              <p className="service-desc">Leak detection, water heater replacement, drain clearing, and full bathroom remodels — no drip goes unresolved.</p>
              <a href="#contact" className="service-link" onClick={(e) => handleNavClick(e, "contact")}>
                Request Service <ArrowRight />
              </a>
            </RevealDiv>
            <RevealDiv className="service-card reveal stagger-3">
              <div className="service-num">03</div>
              <div className="service-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                  <polyline points="9 22 9 12 15 12 15 22" />
                </svg>
              </div>
              <div className="service-title">Home Renovation</div>
              <p className="service-desc">Kitchen and bathroom remodels, flooring installation, drywall, and interior finishing — delivered on-spec and on-schedule.</p>
              <a href="#contact" className="service-link" onClick={(e) => handleNavClick(e, "contact")}>
                Request Service <ArrowRight />
              </a>
            </RevealDiv>
            <RevealDiv className="service-card reveal stagger-4">
              <div className="service-num">04</div>
              <div className="service-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="3" width="20" height="14" rx="2" />
                  <line x1="8" y1="21" x2="16" y2="21" />
                  <line x1="12" y1="17" x2="12" y2="21" />
                </svg>
              </div>
              <div className="service-title">HVAC &amp; Climate</div>
              <p className="service-desc">AC tune-ups, duct sealing, heating system repairs, and full system replacement — keeping your home comfortable year-round.</p>
              <a href="#contact" className="service-link" onClick={(e) => handleNavClick(e, "contact")}>
                Request Service <ArrowRight />
              </a>
            </RevealDiv>
            <RevealDiv className="service-card reveal stagger-5">
              <div className="service-num">05</div>
              <div className="service-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="3" />
                  <path d="M19.07 4.93l-1.41 1.41M5.34 5.34L3.93 3.93M21 12h-2M5 12H3M19.07 19.07l-1.41-1.41M5.34 18.66l-1.41 1.41M12 19v2M12 3V1" />
                </svg>
              </div>
              <div className="service-title">Roofing &amp; Gutters</div>
              <p className="service-desc">Shingle replacement, flat roof repairs, gutter cleaning and installation — protecting your home from the elements.</p>
              <a href="#contact" className="service-link" onClick={(e) => handleNavClick(e, "contact")}>
                Request Service <ArrowRight />
              </a>
            </RevealDiv>
            <RevealDiv
              className="service-card reveal stagger-1"
              style={{ background: "var(--blue)", borderColor: "var(--blue)" } as React.CSSProperties}
            >
              <div className="service-num" style={{ color: "rgba(255,255,255,0.1)" }}>→</div>
              <div className="service-icon" style={{ background: "rgba(255,255,255,0.15)" }}>
                <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10" />
                  <line x1="12" y1="8" x2="12" y2="12" />
                  <line x1="12" y1="16" x2="12.01" y2="16" />
                </svg>
              </div>
              <div className="service-title" style={{ color: "#fff" }}>Not Sure What You Need?</div>
              <p className="service-desc" style={{ color: "rgba(255,255,255,0.7)" }}>Tell us what's happening and we'll send the right expert — no guesswork, no upselling.</p>
              <a
                href="#contact"
                className="service-link"
                style={{ color: "#fff", opacity: 1, transform: "none" } as React.CSSProperties}
                onClick={(e) => handleNavClick(e, "contact")}
              >
                Talk to Us
                <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round">
                  <line x1="5" y1="12" x2="19" y2="12" />
                  <polyline points="12 5 19 12 12 19" />
                </svg>
              </a>
            </RevealDiv>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section className="section" id="about" style={{ background: "var(--bg)" }}>
        <div className="abs-lines">
          <svg width="100%" height="100%" viewBox="0 0 1400 700" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
            <path d="M 60 500 L 60 400 L 160 400" fill="none" stroke="#0E9B87" strokeWidth="1.2" opacity="0.12" strokeLinecap="round" />
            <circle cx="60" cy="400" r="3.5" fill="#0E9B87" opacity="0.12" />
            <line x1="1200" y1="100" x2="1400" y2="300" stroke="#1A4FBF" strokeWidth="0.8" opacity="0.06" />
            <line x1="1250" y1="0" x2="1400" y2="150" stroke="#1A4FBF" strokeWidth="0.5" opacity="0.04" />
          </svg>
        </div>
        <div className="about-grid">
          <RevealDiv className="about-img-wrap reveal-left">
            <div className="about-img-main">
              <img
                src="https://images.unsplash.com/photo-1664575602554-2087b04935a5?w=700&q=80"
                alt="Precision Home Services team at work"
                loading="lazy"
              />
            </div>
            <div className="about-accent-card">
              <div className="big-num">15+</div>
              <div className="big-label">Years Serving<br />Lake Charles</div>
            </div>
          </RevealDiv>
          <RevealDiv className="about-text reveal-right">
            <div className="section-label">About Us</div>
            <h2 className="section-heading">Built on Trust,<br />Driven by Precision</h2>
            <p className="about-body">
              Precision Home Services was founded in 2008 by Marcus Thibodaux with a single belief: homeowners deserve expert work, clear pricing, and contractors who show up when they say they will.
            </p>
            <p className="about-body">
              Fifteen years and over 2,400 completed projects later, we're still the team Lake Charles calls first. Whether it's a leaking pipe at midnight or a full kitchen gut, our certified technicians treat your home with the same care they'd give their own.
            </p>
            <div className="about-checks">
              {[
                "Flat-rate pricing — no surprise fees after the job",
                "All work guaranteed — 2-year labor warranty on every job",
                "Same-day estimates — get a quote within 24 hours",
                "Fully background-checked, uniformed technicians",
              ].map((text, i) => (
                <div className="check-item" key={i}>
                  <div className="check-icon">
                    <CheckIcon />
                  </div>
                  <div className="check-text">{text}</div>
                </div>
              ))}
            </div>
            <div className="about-badges">
              <div className="about-badge">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87L18.18 21 12 17.77 5.82 21 7 14.14 2 9.27l6.91-1.01z" />
                </svg>
                <span>BBB A+ Rating</span>
              </div>
              <div className="about-badge">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                  <rect x="3" y="11" width="18" height="11" rx="2" />
                  <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                </svg>
                <span>Fully Insured</span>
              </div>
              <div className="about-badge">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                  <circle cx="12" cy="8" r="6" />
                  <path d="M15.477 12.89L17 22l-5-3-5 3 1.523-9.11" />
                </svg>
                <span>State Licensed</span>
              </div>
            </div>
          </RevealDiv>
        </div>
      </section>

      {/* GALLERY */}
      <section id="gallery" className="section" style={{ padding: "80px 5%" }}>
        <svg
          className="gallery-lines"
          viewBox="0 0 600 700"
          preserveAspectRatio="xMidYMid slice"
          xmlns="http://www.w3.org/2000/svg"
        >
          <line x1="0" y1="0" x2="600" y2="700" stroke="white" strokeWidth="1" />
          <line x1="100" y1="0" x2="600" y2="600" stroke="white" strokeWidth="1" />
          <line x1="200" y1="0" x2="600" y2="500" stroke="white" strokeWidth="0.8" />
          <line x1="300" y1="0" x2="600" y2="400" stroke="white" strokeWidth="0.5" />
        </svg>
        <div style={{ position: "relative", zIndex: 1 }}>
          <RevealDiv className="section-header reveal">
            <div className="section-label">Our Work</div>
            <h2 className="section-heading">Precision in Every Detail</h2>
            <p className="section-sub">Real jobs from real homes across Lake Charles — craftsmanship you can see.</p>
          </RevealDiv>
          <RevealDiv className="gallery-grid reveal" style={{ transitionDelay: "0.15s" }}>
            <div className="gallery-item">
              <img src="https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=900&q=80" alt="Kitchen renovation" loading="lazy" />
              <div className="gallery-overlay" />
              <div className="gallery-caption"><span>Kitchen Renovation · Westlake</span></div>
            </div>
            <div className="gallery-item">
              <img src="https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?w=500&q=80" alt="Bathroom remodel" loading="lazy" />
              <div className="gallery-overlay" />
              <div className="gallery-caption"><span>Bathroom Remodel</span></div>
            </div>
            <div className="gallery-item">
              <img src="https://images.unsplash.com/photo-1555963966-b7ae5404b6ed?w=500&q=80" alt="Electrical panel upgrade" loading="lazy" />
              <div className="gallery-overlay" />
              <div className="gallery-caption"><span>Electrical Panel Upgrade</span></div>
            </div>
            <div className="gallery-item">
              <img src="https://images.unsplash.com/photo-1581858726788-75bc0f6a952d?w=500&q=80" alt="Flooring installation" loading="lazy" />
              <div className="gallery-overlay" />
              <div className="gallery-caption"><span>Hardwood Flooring</span></div>
            </div>
            <div className="gallery-item">
              <img src="https://images.unsplash.com/photo-1632823471565-1ecdf5c6da11?w=500&q=80" alt="Roofing work" loading="lazy" />
              <div className="gallery-overlay" />
              <div className="gallery-caption"><span>Roof Replacement</span></div>
            </div>
          </RevealDiv>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="section" id="testimonials" style={{ background: "var(--bg2)" }}>
        <div className="abs-lines">
          <svg width="100%" height="100%" viewBox="0 0 1400 600" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
            <line x1="0" y1="600" x2="400" y2="0" stroke="#1A4FBF" strokeWidth="0.8" opacity="0.05" />
            <line x1="100" y1="600" x2="500" y2="0" stroke="#1A4FBF" strokeWidth="0.5" opacity="0.04" />
          </svg>
        </div>
        <div style={{ position: "relative", zIndex: 1 }}>
          <RevealDiv className="section-header center reveal">
            <div className="section-label">Customer Reviews</div>
            <h2 className="section-heading">Precision They Can Feel</h2>
            <p className="section-sub">98% of our customers would recommend Precision Home Services to a friend or family member.</p>
          </RevealDiv>
          <div className="testimonials-grid">
            <RevealDiv className="testi-card reveal stagger-1">
              <div className="testi-stars">
                {[1,2,3,4,5].map((i) => <StarIcon key={i} />)}
              </div>
              <div className="quote-mark">"</div>
              <p className="testi-text">They diagnosed a mysterious wiring issue that two other electricians couldn't figure out. Fixed it in under an hour. The tech even labeled every circuit in the panel before he left. That's the kind of extra that makes you a customer for life.</p>
              <div className="testi-author">
                <div className="testi-avatar">DM</div>
                <div>
                  <div className="testi-name">David Meyers</div>
                  <div className="testi-role">Homeowner · Lake Charles, LA</div>
                </div>
              </div>
            </RevealDiv>
            <RevealDiv className="testi-card reveal stagger-2">
              <div className="testi-stars">
                {[1,2,3,4,5].map((i) => <StarIcon key={i} />)}
              </div>
              <div className="quote-mark">"</div>
              <p className="testi-text">We had Precision do a complete bathroom renovation — tear-out to tile to fixtures. They finished two days ahead of schedule and the work was spotless. My husband kept saying he couldn't believe how clean they left the job site each evening.</p>
              <div className="testi-author">
                <div className="testi-avatar" style={{ background: "var(--teal)" }}>CR</div>
                <div>
                  <div className="testi-name">Carolyn Reyes</div>
                  <div className="testi-role">Homeowner · Sulphur, LA</div>
                </div>
              </div>
            </RevealDiv>
            <RevealDiv className="testi-card reveal stagger-3">
              <div className="testi-stars">
                {[1,2,3,4,5].map((i) => <StarIcon key={i} />)}
              </div>
              <div className="quote-mark">"</div>
              <p className="testi-text">Called at 7pm on a Friday with a burst pipe. Marcus himself called me back within 20 minutes. Had a tech at my house by 8:30. The repair was solid and the price was more than fair. Precision is the only number in my phone for home repairs.</p>
              <div className="testi-author">
                <div className="testi-avatar" style={{ background: "#1A4FBF" }}>JT</div>
                <div>
                  <div className="testi-name">James Tran</div>
                  <div className="testi-role">Homeowner · Lake Charles, LA</div>
                </div>
              </div>
            </RevealDiv>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section id="cta">
        <svg className="cta-lines" width="100%" height="100%" viewBox="0 0 1400 500" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
          <line x1="0" y1="0" x2="1400" y2="500" stroke="white" strokeWidth="1" />
          <line x1="200" y1="0" x2="1400" y2="400" stroke="white" strokeWidth="0.8" />
          <line x1="0" y1="200" x2="1200" y2="500" stroke="white" strokeWidth="0.5" />
        </svg>
        <div style={{ position: "relative", zIndex: 1 }}>
          <RevealDiv className="reveal">
            <div className="section-label">Ready to Start?</div>
            <h2 className="cta-heading">Your Home Deserves<br />the Best. Let's Get to Work.</h2>
            <p className="cta-sub">Request a free quote today and see why thousands of Lake Charles homeowners trust Precision for every job — big or small.</p>
            <div className="cta-actions">
              <a href="#contact" className="btn-white" onClick={(e) => handleNavClick(e, "contact")}>Get a Free Quote</a>
              <a href="#services" className="btn-ghost" onClick={(e) => handleNavClick(e, "services")}>See All Services</a>
            </div>
            <p className="cta-phone">Or call us directly: <strong>(337) 555-0182</strong></p>
          </RevealDiv>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact">
        <div className="abs-lines">
          <svg width="100%" height="100%" viewBox="0 0 1400 700" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
            <line x1="1300" y1="0" x2="1400" y2="100" stroke="#1A4FBF" strokeWidth="0.8" opacity="0.06" />
          </svg>
        </div>
        <div className="contact-grid" style={{ position: "relative", zIndex: 1 }}>
          <RevealDiv className="contact-info reveal-left">
            <div className="section-label">Contact Us</div>
            <h2 className="section-heading">Let's Talk About<br />Your Project</h2>
            <p className="contact-body">
              Whether you need emergency repairs or a full renovation, we're ready to help. Fill out the form and we'll get back to you within 24 hours — usually much faster.
            </p>
            <div className="contact-items">
              <div className="contact-item">
                <div className="contact-item-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.36 2 2 0 0 1 3.6 1.18h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L7.91 8.91a16 16 0 0 0 6.29 6.29l.95-.95a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                  </svg>
                </div>
                <div>
                  <div className="contact-item-label">Phone</div>
                  <div className="contact-item-val">(337) 555-0182</div>
                </div>
              </div>
              <div className="contact-item">
                <div className="contact-item-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                    <polyline points="22,6 12,13 2,6" />
                  </svg>
                </div>
                <div>
                  <div className="contact-item-label">Email</div>
                  <div className="contact-item-val">info@precisionhomeservices.com</div>
                </div>
              </div>
              <div className="contact-item">
                <div className="contact-item-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                </div>
                <div>
                  <div className="contact-item-label">Location</div>
                  <div className="contact-item-val">Lake Charles, Louisiana</div>
                </div>
              </div>
              <div className="contact-item">
                <div className="contact-item-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="10" />
                    <polyline points="12 6 12 12 16 14" />
                  </svg>
                </div>
                <div>
                  <div className="contact-item-label">Hours</div>
                  <div className="contact-item-val">Mon–Sat: 7am–7pm · Emergency: 24/7</div>
                </div>
              </div>
            </div>
          </RevealDiv>
          <RevealDiv className="contact-form reveal-right">
            <div className="form-title">Request a Free Quote</div>
            <form onSubmit={(e) => e.preventDefault()}>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="fname">First Name</label>
                  <input type="text" id="fname" placeholder="Marcus" />
                </div>
                <div className="form-group">
                  <label htmlFor="lname">Last Name</label>
                  <input type="text" id="lname" placeholder="Thibodaux" />
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="email">Email</label>
                  <input type="email" id="email" placeholder="you@email.com" />
                </div>
                <div className="form-group">
                  <label htmlFor="phone">Phone</label>
                  <input type="tel" id="phone" placeholder="(337) 555-0000" />
                </div>
              </div>
              <div className="form-group">
                <label htmlFor="service">Service Needed</label>
                <select id="service">
                  <option value="">Select a service...</option>
                  <option>Electrical Systems</option>
                  <option>Plumbing &amp; Pipe Work</option>
                  <option>Home Renovation</option>
                  <option>HVAC &amp; Climate</option>
                  <option>Roofing &amp; Gutters</option>
                  <option>Not sure — need a consult</option>
                </select>
              </div>
              <div className="form-group">
                <label htmlFor="message">Tell Us About Your Project</label>
                <textarea id="message" placeholder="Describe what's going on and we'll connect you with the right expert..." />
              </div>
              <button type="submit" className="form-submit">Send Request</button>
            </form>
          </RevealDiv>
        </div>
      </section>

      {/* FOOTER */}
      <footer>
        <div className="footer-logo">Precision Home Services</div>
        <div className="footer-copy">© 2024 Precision Home Services. All rights reserved.</div>
        <div className="footer-links">
          <a href="#services" onClick={(e) => handleNavClick(e, "services")}>Services</a>
          <a href="#about" onClick={(e) => handleNavClick(e, "about")}>About</a>
          <a href="#contact" onClick={(e) => handleNavClick(e, "contact")}>Contact</a>
        </div>
      </footer>
    </>
  );
}

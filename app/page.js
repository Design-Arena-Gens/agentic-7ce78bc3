'use client';

import { useEffect } from 'react';

export default function HomePage() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
          }
        });
      },
      { threshold: 0.2 }
    );
    document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <main>
      {/* Background decorative blobs */}
      <div className="bg-blobs" aria-hidden="true">
        <span className="blob b1" />
        <span className="blob b2" />
        <span className="blob b3" />
      </div>

      {/* Nav */}
      <header className="container nav">
        <a className="brand" href="#">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <defs>
              <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="var(--brand-1)" />
                <stop offset="100%" stopColor="var(--brand-2)" />
              </linearGradient>
            </defs>
            <path d="M12 2l8 5v10l-8 5-8-5V7l8-5z" fill="url(#g)" />
          </svg>
          <span>Nova</span>
        </a>
        <nav className="nav-links">
          <a href="#features">Features</a>
          <a href="#pricing">Pricing</a>
          <a href="#contact" className="btn ghost">Contact</a>
          <a href="#cta" className="btn">Get Started</a>
        </nav>
      </header>

      {/* Hero */}
      <section className="container hero">
        <div className="hero-inner">
          <p className="eyebrow reveal">Introducing Nova</p>
          <h1 className="headline reveal">
            Minimal design. <span className="highlight">Maximum</span> clarity.
          </h1>
          <p className="subhead reveal">
            Launch your startup landing page in minutes with an elegant,
            distraction?free design and subtle, delightful motion.
          </p>
          <div className="cta-group reveal">
            <a href="#cta" className="btn">Start free</a>
            <a href="#features" className="btn ghost">See features</a>
          </div>

          <div className="hero-card reveal">
            <div className="stat">
              <span className="num">3x</span>
              <span className="label">Faster launches</span>
            </div>
            <div className="divider" />
            <div className="stat">
              <span className="num">99.99%</span>
              <span className="label">Uptime SLA</span>
            </div>
            <div className="divider" />
            <div className="stat">
              <span className="num">24/7</span>
              <span className="label">Support</span>
            </div>
          </div>
        </div>
      </section>

      {/* Logos */}
      <section className="container logos reveal" aria-label="Trusted by">
        <div className="logos-row">
          <span>Acme</span>
          <span>Nebula</span>
          <span>Zenith</span>
          <span>Pulse</span>
          <span>Cloudly</span>
          <span>Orbit</span>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="container features">
        <div className="section-head reveal">
          <h2>Everything you need, nothing you don?t</h2>
          <p>Thoughtfully crafted building blocks for a crisp product story.</p>
        </div>
        <div className="grid">
          {[
            { title: 'Clean aesthetics', desc: 'Minimal UI with generous whitespace and refined typography.' },
            { title: 'Motion design', desc: 'Subtle micro?interactions for a premium, modern feel.' },
            { title: 'Responsive by design', desc: 'Looks excellent on phones, tablets and desktops.' },
            { title: 'Lightning?fast', desc: 'Optimized for performance and best?in?class SEO.' },
            { title: 'Accessible', desc: 'Meets WCAG AA contrast and keyboard navigation.' },
            { title: 'Easy to deploy', desc: 'One command deploys globally on Vercel.' },
          ].map(({ title, desc }) => (
            <article key={title} className="card reveal">
              <div className="card-inner">
                <h3>{title}</h3>
                <p>{desc}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="container pricing">
        <div className="section-head reveal">
          <h2>Simple, transparent pricing</h2>
          <p>Start free. Upgrade when you grow.</p>
        </div>
        <div className="pricing-cards">
          <article className="card reveal">
            <div className="card-inner">
              <h3>Starter</h3>
              <p className="price">$0<span>/mo</span></p>
              <ul className="list">
                <li>All core features</li>
                <li>Basic analytics</li>
                <li>Email support</li>
              </ul>
              <a href="#cta" className="btn full">Get started</a>
            </div>
          </article>
          <article className="card featured reveal">
            <div className="card-inner">
              <h3>Pro</h3>
              <p className="price">$29<span>/mo</span></p>
              <ul className="list">
                <li>Everything in Starter</li>
                <li>Advanced analytics</li>
                <li>Priority support</li>
              </ul>
              <a href="#cta" className="btn full">Upgrade</a>
            </div>
          </article>
          <article className="card reveal">
            <div className="card-inner">
              <h3>Scale</h3>
              <p className="price">$99<span>/mo</span></p>
              <ul className="list">
                <li>All Pro features</li>
                <li>Custom SLAs</li>
                <li>Dedicated manager</li>
              </ul>
              <a href="#contact" className="btn full ghost">Contact sales</a>
            </div>
          </article>
        </div>
      </section>

      {/* CTA */}
      <section id="cta" className="container cta reveal">
        <h2>Ready to build something remarkable?</h2>
        <p>Join thousands of founders launching delightful experiences with Nova.</p>
        <form className="cta-form" onSubmit={(e) => e.preventDefault()}>
          <input type="email" placeholder="Enter your email" aria-label="Email" required />
          <button className="btn" type="submit">Get early access</button>
        </form>
      </section>

      {/* Footer */}
      <footer className="container footer">
        <div className="footer-inner">
          <a className="brand" href="#">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M12 2l8 5v10l-8 5-8-5V7l8-5z" fill="currentColor" />
            </svg>
            <span>Nova</span>
          </a>
          <p>? {new Date().getFullYear()} Nova, Inc. All rights reserved.</p>
          <nav className="foot-links">
            <a href="#">Privacy</a>
            <a href="#">Terms</a>
            <a href="#contact">Contact</a>
          </nav>
        </div>
      </footer>
    </main>
  );
}


'use client'

import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import { useState } from 'react'

const navItems = [
  {
    label: 'Food',
    dropdown: [
      { label: 'Carrots — Agrícola Villena', href: '/food' },
      { label: 'Potatoes — Patatas Hijolusa', href: '/food#hijolusa' },
    ],
  },
  {
    label: 'Ambient',
    dropdown: [
      { label: 'Olives, Lupins & Sauces — Maçarico', href: '/ambient' },
    ],
  },
  {
    label: 'Seafood',
    dropdown: [
      { label: 'Shrimp, Squid & Fish — VKM Foods', href: '/seafood' },
    ],
  },
  {
    label: 'Frozen',
    dropdown: [
      { label: 'Meats, Fish & Ready Meals — Macro-Frio', href: '/frozen' },
    ],
  },
  {
    label: 'Wine',
    dropdown: [
      { label: 'Abegoaria — Portugal', href: '/wine' },
      { label: 'Porta 6 — No.1 in UK', href: '/wine#porta6' },
      { label: 'Eruptio — Azores', href: '/wine#eruptio' },
    ],
  },
  {
    label: 'Nutrition',
    dropdown: [
      { label: 'Zumub — Retail & Wellness', href: '/nutrition#retail' },
      { label: 'Zumub — Sport & Performance', href: '/nutrition#gym' },
    ],
  },
  {
    label: 'Ingredients',
    dropdown: [
      { label: 'Egg Products — Derovo', href: '/eggs' },
    ],
  },
]

const pageRoutes: Record<string, string> = {
  '/food': 'Food',
  '/ambient': 'Ambient',
  '/seafood': 'Seafood',
  '/frozen': 'Frozen',
  '/wine': 'Wine',
  '/nutrition': 'Nutrition',
  '/eggs': 'Ingredients',
  '/products': 'All Products',
}

export default function Nav() {
  const pathname = usePathname()
  const [mobileOpen, setMobileOpen] = useState(false)
  const activeLabel = pageRoutes[pathname] ?? ''

  return (
    <>
      <style>{`
        nav {
          position: fixed;
          top: 0; left: 0; right: 0;
          z-index: 200;
          background: rgba(8,8,8,0.96);
          backdrop-filter: blur(14px);
          border-bottom: 1px solid var(--border);
        }
        .nav-inner {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0 3rem;
          height: 68px;
        }
        .nav-logo {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          text-decoration: none;
          flex-shrink: 0;
        }
        .logo-mark { width: 42px; height: 42px; object-fit: contain; }
        .logo-text {
          font-family: 'Barlow Condensed', sans-serif;
          font-size: 1.4rem;
          letter-spacing: 0.12em;
          color: var(--white);
        }
        .logo-text span { color: var(--accent); }
        .logo-sub {
          font-size: 0.65rem;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          color: var(--text-muted);
          margin-top: 1px;
          font-family: 'Barlow Condensed', sans-serif;
        }
        .nav-menu {
          display: flex;
          align-items: center;
          gap: 0;
          list-style: none;
        }
        .nav-item { position: relative; }
        .nav-item > a,
        .nav-item > button {
          display: flex;
          align-items: center;
          gap: 0.3rem;
          padding: 0 1.1rem;
          height: 68px;
          text-decoration: none;
          font-family: 'Barlow Condensed', sans-serif;
          font-size: 0.85rem;
          font-weight: 600;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: var(--text-mid);
          background: none;
          border: none;
          cursor: pointer;
          transition: color 0.2s, background 0.2s;
          white-space: nowrap;
        }
        .nav-item > a:hover,
        .nav-item > button:hover,
        .nav-item.active > a,
        .nav-item.active > button { color: var(--accent); background: var(--accent-dim); }
        .nav-item > button svg { width: 12px; height: 12px; stroke: currentColor; fill: none; stroke-width: 2.5; transition: transform 0.2s; }
        .nav-item:hover > button svg { transform: rotate(180deg); }
        .dropdown {
          position: absolute;
          top: 100%;
          left: 0;
          min-width: 260px;
          background: #0f0f0f;
          border: 1px solid var(--border);
          border-top: 2px solid var(--accent);
          opacity: 0;
          visibility: hidden;
          transform: translateY(8px);
          transition: opacity 0.2s, transform 0.2s, visibility 0.2s;
          z-index: 300;
        }
        .nav-item:hover .dropdown,
        .nav-item:focus-within .dropdown {
          opacity: 1;
          visibility: visible;
          transform: translateY(0);
        }
        .dropdown a {
          display: flex;
          align-items: center;
          gap: 0.6rem;
          padding: 0.75rem 1.2rem;
          text-decoration: none;
          font-family: 'Barlow', sans-serif;
          font-size: 0.85rem;
          color: var(--text-mid);
          border-bottom: 1px solid var(--border);
          transition: color 0.15s, background 0.15s;
        }
        .dropdown a:last-child { border-bottom: none; }
        .dropdown a:hover { color: var(--accent); background: var(--accent-dim); }
        .dot { width: 6px; height: 6px; border-radius: 50%; background: var(--accent); flex-shrink: 0; }
        .nav-cta {
          margin-left: 1rem !important;
          background: var(--accent) !important;
          color: var(--black) !important;
          padding: 0.5rem 1.3rem !important;
          height: auto !important;
          font-weight: 700 !important;
          clip-path: polygon(6px 0%, 100% 0%, calc(100% - 6px) 100%, 0% 100%);
          transition: background 0.2s !important;
          text-decoration: none;
          font-family: 'Barlow Condensed', sans-serif;
          font-size: 0.85rem;
          letter-spacing: 0.12em;
          text-transform: uppercase;
        }
        .nav-cta:hover { background: #e0bc5a !important; }
        .hamburger {
          display: none;
          flex-direction: column;
          gap: 5px;
          background: none;
          border: none;
          cursor: pointer;
          padding: 4px;
        }
        .hamburger span {
          display: block;
          width: 24px;
          height: 2px;
          background: var(--white);
          transition: 0.3s;
        }
        .mobile-menu {
          display: none;
          flex-direction: column;
          background: #0a0a0a;
          border-bottom: 1px solid var(--border);
          padding: 1rem 1.5rem 1.5rem;
        }
        .mobile-menu.open { display: flex; }
        .mobile-menu a {
          text-decoration: none;
          font-family: 'Barlow Condensed', sans-serif;
          font-size: 1rem;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: var(--text-mid);
          padding: 0.6rem 0;
          border-bottom: 1px solid var(--border);
          transition: color 0.2s;
        }
        .mobile-menu a:last-child { border-bottom: none; }
        .mobile-menu a:hover { color: var(--accent); }
        .mobile-menu .mobile-section {
          font-family: 'Barlow Condensed', sans-serif;
          font-size: 0.65rem;
          letter-spacing: 0.3em;
          text-transform: uppercase;
          color: var(--accent);
          padding: 1rem 0 0.3rem;
        }
        @media (max-width: 1100px) {
          .nav-inner { padding: 0 1.5rem; }
          .nav-menu { display: none; }
          .hamburger { display: flex; }
        }
      `}</style>

      <nav>
        <div className="nav-inner">
          <Link href="/" className="nav-logo">
            <Image src="/images/logo.png" alt="KJB Consulting" width={42} height={42} className="logo-mark" />
            <div>
              <div className="logo-text">KJB<span>.</span></div>
              <div className="logo-sub">Consulting — Ireland</div>
            </div>
          </Link>

          <ul className="nav-menu">
            {navItems.map((item) => (
              <li key={item.label} className={`nav-item${activeLabel === item.label ? ' active' : ''}`}>
                <button>
                  {item.label}
                  <svg viewBox="0 0 24 24"><polyline points="6 9 12 15 18 9" /></svg>
                </button>
                <div className="dropdown">
                  {item.dropdown.map((d) => (
                    <Link key={d.href} href={d.href}>
                      <span className="dot" />
                      {d.label}
                    </Link>
                  ))}
                </div>
              </li>
            ))}
            <li className="nav-item">
              <Link href="/products" className={activeLabel === 'All Products' ? 'active' : ''}>
                All Products
              </Link>
            </li>
            <li className="nav-item">
              <a href="mailto:commercial@kjbconsulting.ie" className="nav-cta">Contact Us</a>
            </li>
          </ul>

          <button className="hamburger" onClick={() => setMobileOpen(!mobileOpen)} aria-label="Menu">
            <span /><span /><span />
          </button>
        </div>

        <div className={`mobile-menu${mobileOpen ? ' open' : ''}`}>
          <span className="mobile-section">Food</span>
          <Link href="/food" onClick={() => setMobileOpen(false)}>Carrots — Agrícola Villena</Link>
          <Link href="/food#hijolusa" onClick={() => setMobileOpen(false)}>Potatoes — Patatas Hijolusa</Link>
          <span className="mobile-section">Ambient</span>
          <Link href="/ambient" onClick={() => setMobileOpen(false)}>Olives & Specialities — Maçarico</Link>
          <span className="mobile-section">Seafood</span>
          <Link href="/seafood" onClick={() => setMobileOpen(false)}>Shrimp, Squid & Fish — VKM Foods</Link>
          <span className="mobile-section">Frozen</span>
          <Link href="/frozen" onClick={() => setMobileOpen(false)}>Meats, Fish & Ready Meals — Macro-Frio</Link>
          <span className="mobile-section">Wine</span>
          <Link href="/wine" onClick={() => setMobileOpen(false)}>Abegoaria — Portugal</Link>
          <span className="mobile-section">Nutrition</span>
          <Link href="/nutrition#retail" onClick={() => setMobileOpen(false)}>Zumub — Retail & Wellness</Link>
          <Link href="/nutrition#gym" onClick={() => setMobileOpen(false)}>Zumub — Sport & Performance</Link>
          <span className="mobile-section">Ingredients</span>
          <Link href="/eggs" onClick={() => setMobileOpen(false)}>Egg Products — Derovo</Link>
          <span className="mobile-section">More</span>
          <Link href="/products" onClick={() => setMobileOpen(false)}>All Products</Link>
          <a href="mailto:commercial@kjbconsulting.ie" style={{ color: 'var(--accent)' }}>commercial@kjbconsulting.ie</a>
        </div>
      </nav>
    </>
  )
}

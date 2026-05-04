import Link from 'next/link'
import Image from 'next/image'

export default function Footer() {
  return (
    <>
      <style>{`
        footer {
          background: #050505;
          border-top: 1px solid var(--border);
          padding: 3rem;
        }
        .footer-grid {
          display: grid;
          grid-template-columns: 2fr 1fr 1fr 1fr;
          gap: 3rem;
          margin-bottom: 2.5rem;
        }
        .footer-logo {
          display: inline-flex;
          align-items: center;
          gap: 0.75rem;
          text-decoration: none;
          margin-bottom: 0.75rem;
        }
        .footer-logo-text {
          font-family: 'Barlow Condensed', sans-serif;
          font-size: 1.2rem;
          letter-spacing: 0.12em;
          color: var(--white);
        }
        .footer-logo-text span { color: var(--accent); }
        .footer-logo-sub {
          font-size: 0.65rem;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          color: var(--text-muted);
          font-family: 'Barlow Condensed', sans-serif;
        }
        .footer-tagline {
          margin-top: 0.75rem;
          font-size: 0.85rem;
          color: var(--text-muted);
          font-weight: 300;
          max-width: 260px;
          line-height: 1.6;
        }
        .footer-col h4 {
          font-family: 'Barlow Condensed', sans-serif;
          font-size: 0.75rem;
          letter-spacing: 0.25em;
          text-transform: uppercase;
          color: var(--accent);
          margin-bottom: 1rem;
        }
        .footer-col a {
          display: block;
          text-decoration: none;
          font-size: 0.85rem;
          color: var(--text-muted);
          margin-bottom: 0.5rem;
          transition: color 0.2s;
        }
        .footer-col a:hover { color: var(--white); }
        .footer-bottom {
          border-top: 1px solid var(--border);
          padding-top: 1.5rem;
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 1rem;
        }
        .footer-copy { font-size: 0.78rem; color: #444; }
        @media (max-width: 900px) {
          .footer-grid { grid-template-columns: 1fr 1fr !important; }
        }
        @media (max-width: 600px) {
          .footer-grid { grid-template-columns: 1fr !important; gap: 2rem; }
          footer { padding: 2rem 1.5rem; }
        }
      `}</style>

      <footer>
        <div className="footer-grid">
          <div>
            <Link href="/" className="footer-logo">
              <Image src="/images/logo.png" alt="KJB Consulting" width={38} height={38} style={{ objectFit: 'contain' }} />
              <div>
                <div className="footer-logo-text">KJB<span>.</span></div>
                <div className="footer-logo-sub">Consulting — Ireland</div>
              </div>
            </Link>
            <p className="footer-tagline">Connecting Irish buyers with Europe&apos;s finest food, wine and nutrition producers.</p>
          </div>

          <div className="footer-col">
            <h4>Products</h4>
            <Link href="/food">Fresh Produce</Link>
            <Link href="/ambient">Olives &amp; Specialities</Link>
            <Link href="/seafood">Seafood</Link>
            <Link href="/frozen">Frozen Foods</Link>
            <Link href="/wine">Wine &amp; Drinks</Link>
            <Link href="/eggs">Egg Products</Link>
            <Link href="/nutrition#retail">Retail Nutrition</Link>
            <Link href="/nutrition#gym">Gym &amp; Fitness</Link>
            <Link href="/products">All Products</Link>
          </div>

          <div className="footer-col">
            <h4>Suppliers</h4>
            <Link href="/wine">Abegoaria</Link>
            <Link href="/food">Agrícola Villena</Link>
            <Link href="/food#hijolusa">Patatas Hijolusa</Link>
            <Link href="/ambient">Maçarico</Link>
            <Link href="/seafood">VKM Foods</Link>
            <Link href="/frozen">Macro-Frio</Link>
            <Link href="/nutrition">Zumub</Link>
            <Link href="/eggs">Derovo</Link>
          </div>

          <div className="footer-col">
            <h4>Contact</h4>
            <a href="mailto:commercial@kjbconsulting.ie" style={{ color: 'var(--accent)', fontWeight: 600 }}>
              commercial@kjbconsulting.ie
            </a>
            <a href="http://kjbconsulting.ie" target="_blank" rel="noopener noreferrer">kjbconsulting.ie</a>
            <h4 style={{ marginTop: '1.5rem' }}>Catalogue</h4>
            <a href="/kjb-catalogue.pdf" target="_blank" rel="noopener noreferrer">Download Full Catalogue</a>
            <a href="/kjb-catalogue-light.pdf" target="_blank" rel="noopener noreferrer">Download Light Version</a>
          </div>
        </div>

        <div className="footer-bottom">
          <div className="footer-copy">&copy; 2026 KJB Consulting. All rights reserved. Based in Ireland.</div>
          <a href="http://kjbconsulting.ie" style={{ fontSize: '0.78rem', color: '#444', textDecoration: 'none' }}>kjbconsulting.ie</a>
        </div>
      </footer>
    </>
  )
}

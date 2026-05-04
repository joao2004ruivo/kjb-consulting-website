import Link from 'next/link'
import Image from 'next/image'

export const metadata = { title: 'All Products — KJB Consulting' }

const ArrowIcon = () => (
  <svg viewBox="0 0 24 24" style={{ width: 14, height: 14, stroke: 'currentColor', fill: 'none', strokeWidth: 2 }}>
    <path d="M5 12h14M12 5l7 7-7 7" />
  </svg>
)

const allCategories = [
  {
    href: '/food', img: '/images/carrots2.jpeg', supplier: 'Agrícola Villena · Spain',
    name: 'Fresh Carrots', desc: 'Premium Spanish carrots — Category II, III, IV Range, ready-to-eat sticks. Year-round supply, BRCGS & IFS certified.',
    tags: ['BRCGS', 'GlobalG.A.P.', 'IFS Food'],
  },
  {
    href: '/food#hijolusa', img: '/images/potatoesallpurpose.jpeg', supplier: 'Patatas Hijolusa · Spain',
    name: 'Premium Potatoes', desc: "Spain's finest potatoes from León. All-purpose, frying, boiling, roasting, purple, red & sweet. Retail bags and HORECA boxes.",
    tags: ['IFS Food', 'GlobalG.A.P.', 'ISO 9001'],
  },
  {
    href: '/ambient', img: '/images/naturalcureolives.jpg', supplier: 'Maçarico · Portugal',
    name: 'Olives & Specialities', desc: "Portugal's No.1 table olive producer. Black, green, stuffed & natural cure olives, lupins, pickles, piri-piri and culinary pastes.",
    tags: ['IFS Certified', 'Est. 1930s', 'Retail & HORECA'],
  },
  {
    href: '/seafood', img: '/images/shrimp.jpeg', supplier: 'VKM Foods · India',
    name: 'Frozen Seafood', desc: 'HACCP-certified shrimp, squid, cuttlefish, mackerel and fin fish. IQF & blast-frozen, 250MT cold storage, 20+ export markets.',
    tags: ['HACCP', 'IQF', 'EIC Approved'],
  },
  {
    href: '/frozen', img: '/images/poultry.jpeg', supplier: 'Macro-Frio · Portugal',
    name: 'Frozen Foods', desc: 'Complete Portuguese frozen range — meats, fish, charcuterie, dairy, ready meals, pastry and vegetables. HACCP certified since 1992.',
    tags: ['HACCP', 'PME Líder', 'HORECA & Retail'],
  },
  {
    href: '/wine', img: '/images/redwinelisbon.jpg', supplier: 'Abegoaria · Portugal',
    name: 'Portuguese Wine', desc: 'Curated wines from 10+ Portuguese regions. Home of Porta 6 (#1 in UK) and Eruptio from the UNESCO Azores. Retail, wholesale & HORECA.',
    tags: ['BRCGS', 'IFS', '40+ Countries'],
  },
  {
    href: '/nutrition#retail', img: '/images/multivitamin.jpg', supplier: 'Zumub · Portugal',
    name: 'Retail Nutrition', desc: 'Shelf-ready protein, vitamins, omega-3 and wellness snacks. €39M revenue, 4.7M units sold, 40+ countries. Lab-tested & anti-doping certified.',
    tags: ['Lab Tested', 'Anti-Doping', 'Retail-Ready'],
  },
  {
    href: '/nutrition#gym', img: '/images/gymrange.jpeg', supplier: 'Zumub · Portugal',
    name: 'Gym & Fitness Nutrition', desc: 'Official nutrition range for 25+ sports clubs. Performance protein, creatine, pre-workout, BCAA and recovery for gyms and health stores.',
    tags: ['Anti-Doping', 'Gym Supply', 'B2B'],
  },
  {
    href: '/eggs', img: '/images/eggpowder.jpg', supplier: 'Derovo · Portugal & Spain',
    name: 'Egg Products', desc: '1 billion+ eggs processed per year. Liquid, boiled, powder, spray and egg protein drinks for manufacturers, kitchens and retail. World No.1 rated.',
    tags: ['BRCGS', 'IFS Food', 'ISO 9001', 'Free Range'],
  },
]

export default function ProductsPage() {
  return (
    <>
      <style>{`
        .products-page { padding: 8rem 3rem 6rem; }
        .products-header { margin-bottom: 4rem; }
        .all-products-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(340px, 1fr));
          gap: 1px;
          background: var(--border);
          border: 1px solid var(--border);
        }
        @media (max-width: 768px) {
          .products-page { padding: 7rem 1.5rem 4rem; }
          .all-products-grid { grid-template-columns: 1fr; }
        }
      `}</style>

      <div className="products-page">
        <div className="products-header">
          <span className="section-label">Full Range</span>
          <h1 className="section-title">All<br /><em>Products</em></h1>
          <p className="section-desc">Browse KJB Consulting&apos;s complete portfolio — 9 product categories from Europe&apos;s finest producers, all available for the Irish market.</p>
          <div style={{ marginTop: '2rem', display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
            <a href="/kjb-catalogue.pdf" target="_blank" rel="noopener noreferrer" className="btn-primary">Download Catalogue</a>
            <a href="mailto:commercial@kjbconsulting.ie" className="btn-secondary">Contact Us</a>
          </div>
        </div>

        <div className="all-products-grid">
          {allCategories.map((cat) => (
            <Link key={cat.href} href={cat.href} className="partner-card">
              <div className="card-image-wrap">
                <Image src={cat.img} alt={cat.name} fill style={{ objectFit: 'cover' }} />
              </div>
              <div className="card-category">{cat.supplier}</div>
              <div className="card-name">{cat.name}</div>
              <p className="card-desc">{cat.desc}</p>
              <div className="card-tags">
                {cat.tags.map((t) => <span key={t} className="tag">{t}</span>)}
              </div>
              <span className="btn-ghost" style={{ marginTop: '0.5rem' }}>View range <ArrowIcon /></span>
            </Link>
          ))}
        </div>
      </div>
    </>
  )
}

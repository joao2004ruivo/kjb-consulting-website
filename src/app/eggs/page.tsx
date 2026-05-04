import Image from 'next/image'
import PageHero from '@/components/PageHero'

export const metadata = { title: 'Egg Products & Ingredients — Derovo — KJB Consulting' }

const ranges = [
  {
    title: 'Liquid Egg Products — Refrigerated',
    products: [
      { img: '/images/liquidegwhite.jpeg', name: 'Whole Egg — DOVO', detail: 'Pasteurised liquid whole egg\nFormats: 500g×10, 1kg×10, BIB 10kg, Container 1,000kg\nBarn, Free Range & BIO on request' },
      { img: '/images/liquidegwhite.jpeg', name: 'Whole Egg — DOVO Culinária', detail: 'Culinary-grade pasteurised whole egg\nFormats: 1kg×10, BIB 10kg\nFor professional kitchens & food service' },
      { img: '/images/liquidegwhite.jpeg', name: 'Whole Egg — Industrial Grade', detail: 'Food industry grade · BIB 10kg, Container 1,000kg\nBarn, Free Range & BIO available' },
      { img: '/images/liquidegwhite.jpeg', name: 'Egg White — DOVO', detail: 'Pasteurised liquid egg white\nFormats: 320ml×10, 1kg×10, BIB 10kg, Container 1,000kg\nBarn, Free Range & BIO on request' },
      { img: '/images/liquideggyolk.jpg', name: 'Egg Yolk — DOVO', detail: 'Pasteurised liquid egg yolk\nFormats: 1kg×8, BIB 10kg, Container 1,000kg\nFree Range & BIO on request' },
    ],
  },
  {
    title: 'Boiled Egg Products — Ready to Eat',
    products: [
      { img: '/images/liquidegwhite.jpeg', name: 'Boiled Egg with Shell — DOVO', detail: 'Ready-to-eat · Retail & food service\nFormats: 6-pack×12, 5 dozen, 15 dozen, 30 dozen\nBarn on request' },
      { img: '/images/liquidegwhite.jpeg', name: 'Boiled Egg with Shell — Free Range', detail: 'Marinados & Free Range options\nFormats: 6-pack×6, 6-pack×12\nBIO on request' },
      { img: '/images/liquidegwhite.jpeg', name: 'Boiled Egg without Shell — DOVO', detail: 'Peeled, ready-to-use · Refrigerated\nFormats: 4-pack×12 boxes\nFree Range & BIO on request' },
      { img: '/images/liquidegwhite.jpeg', name: 'Boiled Egg without Shell — Bulk', detail: 'Food service & kitchen bulk formats\nPacks of 24, 40, 70 & 140 units\nBarn, Free Range & BIO on request' },
    ],
  },
  {
    title: 'Egg Powder',
    products: [
      { img: '/images/eggpowder.jpg', name: 'Egg Powder — Whole Egg (DOVO)', detail: 'Long shelf life · Baking & food industry\nFormats: 1kg×5, 25kg pack\nBarn, Free Range & BIO on request' },
      { img: '/images/eggpowder.jpg', name: 'Egg White Powder — FULLPROTEIN', detail: 'High-protein baking & food ingredient\nFormats: 600g×8, 25kg pack\nBarn, Free Range & BIO on request' },
    ],
  },
  {
    title: 'Egg Spray',
    products: [
      { img: '/images/eggspray.jpeg', name: 'Pasteurised Egg Spray — DOVO', detail: 'Convenient spray format for pastry & baking\nFormat: 300g×8 · Refrigerated\nConsistent coverage for professional use' },
    ],
  },
  {
    title: 'Pastry & Confectionery',
    products: [
      { img: '/images/eggjam.jpg', name: 'Egg Jam — DOVO', detail: 'Yema confitada · Room temperature stable\nFormats: 1.9kg bucket, 7kg bucket\nBarn variant available' },
      { img: '/images/eggjam.jpg', name: 'Egg Jam Topping — DOVO', detail: 'Ready-to-use topping for pastry\nFormat: 7kg bucket · Room temperature' },
      { img: '/images/eggjam.jpg', name: 'Hard Egg Paste — DOVO', detail: 'Professional pastry ingredient\nFormat: 7kg bucket · Smooth, consistent texture' },
    ],
  },
  {
    title: 'Protein Drinks — FULLPROTEIN',
    products: [
      { img: '/images/eggproteindrink.jpg', name: 'Vanilla Protein Drink', detail: 'Egg-based protein drink · Refrigerated\nFormat: 320ml · Natural egg protein source' },
      { img: '/images/eggproteindrink.jpg', name: 'Strawberry Protein Drink', detail: 'Egg-based protein drink · Refrigerated\nFormat: 320ml · High bioavailability protein' },
      { img: '/images/eggproteindrink.jpg', name: 'Banana Protein Drink', detail: 'Egg-based protein drink · Refrigerated\nFormat: 320ml · Banana flavour' },
    ],
  },
]

export default function EggsPage() {
  return (
    <>
      <PageHero
        label="Ingredients & Food Service"
        title="Egg Products"
        titleEm="& Ingredients"
        desc="World-class egg products from Europe's leading producer — liquid, boiled, powder, spray and protein drinks for food manufacturers, large kitchens and retail."
      />

      <section className="supplier-section" id="derovo">
        <div className="supplier-header">
          <div>
            <span className="section-label">Supplier · Portugal & Spain · CAC Group</span>
            <h2 className="section-title"><em>Derovo</em></h2>
            <p className="section-desc">
              Part of the CAC Group — one of Europe&apos;s most vertically integrated egg businesses, controlling everything from breeding centres and feed mills through to grading, packaging, processing and distribution. Voted the best egg products company in the world.
            </p>
            <div className="stat-row">
              <div className="stat-item"><div className="stat-num">1B+</div><div className="stat-lbl">Eggs/Year</div></div>
              <div className="stat-item"><div className="stat-num">2</div><div className="stat-lbl">Processing Plants</div></div>
              <div className="stat-item"><div className="stat-num">World</div><div className="stat-lbl">No.1 Rated</div></div>
            </div>
            <div className="supplier-meta">
              <span className="cert-badge">BRCGS</span>
              <span className="cert-badge">IFS Food</span>
              <span className="cert-badge">ISO 9001</span>
              <span className="cert-badge">Barn Available</span>
              <span className="cert-badge">Free Range</span>
              <span className="cert-badge">Organic/BIO</span>
            </div>
            <a href="https://www.derovo.com/en/" target="_blank" rel="noopener noreferrer" className="btn-primary" style={{ marginTop: '1rem', display: 'inline-block' }}>
              Visit Derovo
            </a>
          </div>
          <Image src="/images/eggpowder.jpg" alt="Derovo egg facility" width={600} height={320} style={{ width: '100%', height: 320, objectFit: 'cover', filter: 'brightness(0.85)', border: '2px solid var(--border)' }} />
        </div>

        {/* Vertical Integration Chain */}
        <div className="chain-strip">
          {[
            { icon: '🐣', label: 'Breeding Centres' },
            { icon: '🌾', label: 'Feed Mills' },
            { icon: '🏡', label: 'Egg Farms' },
            { icon: '🔬', label: 'Inspection' },
            { icon: '📦', label: 'Grading & Packing' },
            { icon: '🏭', label: 'Egg Products' },
            { icon: '🚚', label: 'Distribution' },
          ].map((step) => (
            <div key={step.label} className="chain-step">
              <div className="chain-step-icon">{step.icon}</div>
              <div className="chain-step-label">{step.label}</div>
            </div>
          ))}
        </div>

        {ranges.map((range) => (
          <div key={range.title}>
            <div className="range-title">{range.title}</div>
            <div className="prod-grid" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(230px, 1fr))' }}>
              {range.products.map((p) => (
                <div key={p.name} className="prod-card">
                  <Image src={p.img} alt={p.name} width={300} height={160} style={{ width: '100%', height: 160, objectFit: 'cover', filter: 'brightness(0.85) saturate(1.05)' }} />
                  <div className="prod-body">
                    <div className="prod-name">{p.name}</div>
                    <div className="prod-detail" style={{ whiteSpace: 'pre-line' }}>{p.detail}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </section>
    </>
  )
}

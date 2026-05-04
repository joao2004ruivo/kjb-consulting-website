import Image from 'next/image'
import PageHero from '@/components/PageHero'

export const metadata = { title: 'Olives & Specialities — Maçarico — KJB Consulting' }

const ranges = [
  {
    title: 'Black Oxidised Olives',
    products: [
      { img: '/images/naturalcureolives.jpg', name: 'Black Olives — Whole', detail: 'Oxidised black olives · Retail & catering formats\nSizes: 210g, 450g, 520g, 1kg, 2.75kg' },
      { img: '/images/naturalcureolives.jpg', name: 'Black Olives — Pitted', detail: 'Stoneless oxidised black olives\nSizes: 165g, 900g, 1.45kg' },
      { img: '/images/naturalcureolives.jpg', name: 'Black Olives — Sliced', detail: 'Sliced oxidised black olives · Pizza & catering\nSizes: 165g, 936g, 1.56kg' },
    ],
  },
  {
    title: 'Green Olives',
    products: [
      { img: '/images/naturalcureolives.jpg', name: 'Green Olives — Whole', detail: 'Classic green table olives\nSizes: 100g, 210g, 450g, 520g, 1kg, 2.75kg, 3kg' },
      { img: '/images/naturalcureolives.jpg', name: 'Green Olives — Pitted', detail: 'Stoneless green olives\nSizes: 165g, 400g, 900g, 1.45kg' },
      { img: '/images/naturalcureolives.jpg', name: 'Green Olives — Sliced', detail: 'Sliced green olives · Pizza, salad & catering\nSizes: 165g, 400g' },
    ],
  },
  {
    title: 'Stuffed & Seasoned Olives',
    products: [
      { img: '/images/olivepastes.jpg', name: 'Green Olives — Stuffed with Pepper Paste', detail: 'Classic stuffed green olives\nSizes: 210g retail, 3kg catering' },
      { img: '/images/olivepastes.jpg', name: 'Green Olives — Chilli, Herbs & Garlic', detail: 'Sliced green olives with spicy pimento, herbs & garlic\nSize: 210g' },
      { img: '/images/naturalcureolives.jpg', name: 'Mixed Olives — Herbs & Garlic', detail: 'Blended olives with aromatic herbs & garlic\nSizes: 210g, 2kg catering' },
    ],
  },
  {
    title: 'Natural Cure Olives',
    products: [
      { img: '/images/naturalcureolives.jpg', name: 'Natural Cure Mixed Olives — Whole', detail: 'Traditional curing method\nSizes: 100g, 2kg, 5kg' },
      { img: '/images/naturalcureolives.jpg', name: 'Natural Cure Black Galega Olives', detail: 'Portuguese Galega variety · Natural cure\nSizes: 100g, 210g, 2kg, 5kg' },
    ],
  },
  {
    title: 'Olive Specialities',
    products: [
      { img: '/images/naturalcureolives.jpg', name: 'Black Galega — Extra Virgin Olive Oil & Garlic', detail: 'Premium Galega olives in EVOO with garlic\nSize: 150g' },
      { img: '/images/naturalcureolives.jpg', name: 'Mixed Olives — EVOO, Garlic & Oregano', detail: 'Sliced mixed olives in extra virgin olive oil\nSize: 120g' },
      { img: '/images/naturalcureolives.jpg', name: 'Green Pitted Olives — EVOO, Garlic & Bay', detail: 'Pitted green olives in extra virgin olive oil with garlic & bay leaf\nSize: 150g' },
    ],
  },
  {
    title: 'Lupins (Tremoços)',
    products: [
      { img: '/images/lupins.jpg', name: 'Plain Lupins', detail: 'Traditional Portuguese snack · High protein\nSizes: 240g, 280g, 550g, 3kg' },
      { img: '/images/lupins.jpg', name: 'Lupins — Mediterranean Recipe', detail: 'With extra virgin olive oil, garlic & oregano\nSize: 150g · Speciality line' },
      { img: '/images/lupins.jpg', name: 'Lupins — Spicy Recipe', detail: 'With extra virgin olive oil, hot pepper & basil\nSize: 150g · Speciality line' },
    ],
  },
  {
    title: 'Pickles',
    products: [
      { img: '/images/gherkins.jpg', name: 'Gherkins', detail: 'Traditional pickled gherkins\nRetail & catering formats' },
      { img: '/images/pickledvegetables.jpg', name: 'Mixed Pickles', detail: 'Traditional pickled vegetables\nSizes: 210g, 500g, 2.5kg catering' },
    ],
  },
  {
    title: 'Sauces & Culinary Pastes',
    products: [
      { img: '/images/piripiri.jpg', name: 'Piri-Piri Sauce', detail: 'Authentic Portuguese hot sauce\nSizes: 100g, 200g, 1.13kg, 2.26kg' },
      { img: '/images/olivepastes.jpg', name: 'Francesinha Sauce', detail: 'Traditional Porto-style sauce\nSize: 480ml' },
      { img: '/images/olivepastes.jpg', name: 'Pepper Paste (Massa de Pimentão)', detail: 'Essential Portuguese cooking ingredient\nSizes: 200g retail, 3.5kg catering' },
      { img: '/images/olivepastes.jpg', name: 'Garlic Paste (Massa de Alho)', detail: 'Ready-to-use garlic paste\nSizes: 200g retail, 3.5kg catering' },
    ],
  },
]

export default function AmbientPage() {
  return (
    <>
      <PageHero
        label="Ambient & Specialities"
        title="Olives, Lupins"
        titleEm="& Specialities"
        desc="Portugal's market-leading olive and ambient specialities producer — established 1930s, IFS certified, and one of the largest table olive operations in Europe."
      />

      <section className="supplier-section" id="macarico">
        <div className="supplier-header">
          <div>
            <span className="section-label">Supplier · Portugal · Est. 1930s</span>
            <h2 className="section-title"><em>Maçarico</em></h2>
            <p className="section-desc">
              A Portuguese institution — market leader in table olives domestically and one of the largest industrial olive producers in Europe. Core business built on olives, expanded over decades into lupins, pickles, sauces and culinary pastes. Strong R&amp;D focus driving ongoing innovation.
            </p>
            <div className="supplier-meta">
              <span className="cert-badge">IFS Certified</span>
              <span className="cert-badge">Market Leader Portugal</span>
              <span className="cert-badge">Est. 1930s</span>
              <span className="cert-badge">Two Production Facilities</span>
            </div>
            <a href="https://www.macarico.com" target="_blank" rel="noopener noreferrer" className="btn-primary" style={{ marginTop: '1rem', display: 'inline-block' }}>
              Visit Maçarico
            </a>
          </div>
          <Image src="/images/naturalcureolives.jpg" alt="Maçarico olives" width={600} height={320} style={{ width: '100%', height: 320, objectFit: 'cover', filter: 'brightness(0.85)', border: '2px solid var(--border)' }} />
        </div>

        {ranges.map((range) => (
          <div key={range.title}>
            <div className="range-title">{range.title}</div>
            <div className="prod-grid">
              {range.products.map((p) => (
                <div key={p.name} className="prod-card">
                  <Image src={p.img} alt={p.name} width={300} height={150} style={{ width: '100%', height: 150, objectFit: 'cover' }} />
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

import Image from 'next/image'
import Link from 'next/link'
import PageHero from '@/components/PageHero'

export const metadata = { title: 'Fresh Produce — KJB Consulting' }

export default function FoodPage() {
  return (
    <>
      <PageHero
        label="Category"
        title="Fresh"
        titleEm="Produce"
        desc="Spanish-grown carrots and potatoes, certified to the highest European food safety standards. Year-round availability, flexible formats, direct from producer to your shelves."
      />

      {/* AGRÍCOLA VILLENA */}
      <section className="supplier-section" id="villena">
        <div className="supplier-header">
          <div>
            <span className="section-label">Supplier · Spain · Est. 1919</span>
            <h2 className="section-title"><em>Agrícola Villena</em></h2>
            <p className="section-desc">A carrot specialist with over a century of growing expertise across two Spanish production facilities — active year-round from Villena (Alicante) and seasonally from Jerez (Feb–Aug).</p>
            <div className="supplier-meta">
              <span className="cert-badge">BRCGS</span>
              <span className="cert-badge">GlobalG.A.P.</span>
              <span className="cert-badge">IFS Food</span>
            </div>
            <a href="https://www-agricolavillena-es.translate.goog/?_x_tr_sl=es&_x_tr_tl=en&_x_tr_hl=en" target="_blank" rel="noopener noreferrer" className="btn-primary" style={{ marginTop: '1rem', display: 'inline-block' }}>
              Visit Website
            </a>
          </div>
          <Image className="supplier-hero-img" src="/images/carrots2.jpeg" alt="Fresh carrots harvest" width={600} height={320} style={{ width: '100%', height: 320, objectFit: 'cover', filter: 'brightness(0.85)', border: '2px solid var(--border)' }} />
        </div>

        <div className="range-title">Carrot Range</div>
        <div className="prod-grid">
          {[
            { img: '/images/carrots2.jpeg', name: 'Category II Carrots', detail: 'Calibres: 15–30mm, 20–40mm, 30–50mm\nFormats: 1kg, 5kg, 8kg, 10kg, 1,000kg' },
            { img: '/images/carrots3.jpeg', name: 'Category III Carrots', detail: 'Processing grade for food industry\nFormats: 10kg, 1,000kg big bag' },
            { img: '/images/carrots2.jpeg', name: 'IV Range — Troncos & Tips', detail: 'Cut pieces for ready-meal & processing\nCalibres: 20–40mm, +50mm · Formats: 8kg, 10kg, 1,000kg' },
            { img: '/images/readytoeatcarrotsticks.png', name: 'Ready-to-Eat Carrot Sticks', detail: 'Antioxidant-treated · 9-day shelf life\nFormat: 500g tray — ready for retail' },
            { img: '/images/carrots3.jpeg', name: 'Animal Grade Carrots', detail: 'Off-spec / non-food grade\nFormat: 1,000kg big bag' },
          ].map((p) => (
            <div key={p.name} className="prod-card">
              <Image src={p.img} alt={p.name} width={300} height={150} style={{ width: '100%', height: 150, objectFit: 'cover' }} />
              <div className="prod-body">
                <div className="prod-name">{p.name}</div>
                <div className="prod-detail" style={{ whiteSpace: 'pre-line' }}>{p.detail}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* PATATAS HIJOLUSA */}
      <section className="supplier-section" id="hijolusa">
        <div className="supplier-header">
          <div>
            <span className="section-label">Supplier · León, Spain · Est. 1970s</span>
            <h2 className="section-title"><em>Patatas Hijolusa</em></h2>
            <p className="section-desc">Spain&apos;s premium potato specialists. A robotised, state-of-the-art 23,500m² facility in León with 17,600m³ of cold storage. 163,000+ tonnes marketed annually, 250-strong team, full cold chain guaranteed.</p>
            <div className="supplier-meta">
              <span className="cert-badge">IFS Food</span>
              <span className="cert-badge">GlobalG.A.P.</span>
              <span className="cert-badge">ISO 9001</span>
              <span className="cert-badge">ISO 14001</span>
              <span className="cert-badge">ODS Sustainability</span>
            </div>
            <a href="https://www-hijolusa-es.translate.goog/?_x_tr_sl=es&_x_tr_tl=en&_x_tr_hl=en" target="_blank" rel="noopener noreferrer" className="btn-primary" style={{ marginTop: '1rem', display: 'inline-block' }}>
              Visit Website
            </a>
          </div>
          <Image className="supplier-hero-img" src="/images/potatoesallpurpose.jpeg" alt="Premium potatoes" width={600} height={320} style={{ width: '100%', height: 320, objectFit: 'cover', filter: 'brightness(0.85)', border: '2px solid var(--border)' }} />
        </div>

        <div className="range-title">Premium Potato Range</div>
        <div className="prod-grid">
          {[
            { img: '/images/potatoesallpurpose.jpeg', name: 'All-Purpose — High Selection', detail: 'Retail bag · Premium Hijolusa range\nIdeal for boiling, roasting or mashing' },
            { img: '/images/potatoestofry.jpeg', name: 'Potatoes to Fry', detail: 'High dry-matter variety\nRetail bag · Premium Hijolusa range' },
            { img: '/images/potatoestoboil.jpeg', name: 'Potatoes to Boil', detail: 'Firm-fleshed, waxy variety\nRetail bag · Premium Hijolusa range' },
            { img: '/images/potatoesroast.jpg', name: 'Potatoes to Roast', detail: 'Fluffy-centred roasting variety\nRetail bag · Premium Hijolusa range' },
            { img: '/images/redskinpotatoes.jpeg', name: 'Red Potatoes', detail: 'Distinctive red-skinned variety\nRetail bag · Premium Hijolusa range' },
            { img: '/images/purplepotatoes.jpg', name: 'HORECA Box 8kg — Purple', detail: 'Premium purple variety\nWooden HORECA crate · Chef-ready' },
            { img: '/images/potatoeswhitehoreca.jpeg', name: 'HORECA Box 8kg — White', detail: 'Premium white potato\nWooden HORECA crate · Chef-ready' },
            { img: '/images/sweetpotatoes.jpeg', name: 'Sweet Potatoes', detail: 'High-quality sweet potato\nRetail bag · Premium Hijolusa range' },
          ].map((p) => (
            <div key={p.name} className="prod-card">
              <Image src={p.img} alt={p.name} width={300} height={150} style={{ width: '100%', height: 150, objectFit: 'cover' }} />
              <div className="prod-body">
                <div className="prod-name">{p.name}</div>
                <div className="prod-detail" style={{ whiteSpace: 'pre-line' }}>{p.detail}</div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  )
}

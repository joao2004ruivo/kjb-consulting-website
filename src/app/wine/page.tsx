import Image from 'next/image'
import PageHero from '@/components/PageHero'

export const metadata = { title: 'Wine & Drinks — KJB Consulting' }

const wines = [
  { img: '/images/redwinelisbon.jpg', name: 'Porta 6', detail: 'No.1 selling Portuguese wine in the UK\nLisbon Region · Red, White & Rosé' },
  { img: '/images/redwinealentejo.jpeg', name: 'Granja Amareleja', detail: 'Est. 1952 · Baixo Alentejo\nBold, sun-drenched reds & whites · Piteira range' },
  { img: '/images/lisbonregionwhitewine.jpeg', name: 'Eruptio — Azores', detail: 'UNESCO heritage volcanic vineyards\nPico Island · Unique Atlantic minerality' },
  { img: '/images/abegoaria.jpg', name: 'Herdade do Gamito', detail: 'Alto Alentejo estate\nTerras do Crato range · Terroir-driven' },
  { img: '/images/redwinelisbon.jpg', name: 'Barcos — Vinho Verde', detail: 'Since 1963 · Coração Obra Prima range\nFresh, vibrant Vinho Verdes' },
  { img: '/images/lisbonregionwhitewine.jpeg', name: 'HITZ Wine Cocktails', detail: 'Zero sugar · 5% ABV\nRed Berries & Lemon Ginger flavours' },
]

export default function WinePage() {
  return (
    <>
      <PageHero
        label="Category"
        title="Wine &"
        titleEm="Drinks"
        desc="Premium Portuguese wines from across 10+ regions — from the #1 selling Portuguese wine in the UK to UNESCO heritage volcanic wines from the Azores."
      />

      <section className="supplier-section" id="abegoaria">
        <div className="supplier-header">
          <div>
            <span className="section-label">Supplier · Portugal</span>
            <h2 className="section-title"><em>Abegoaria</em></h2>
            <p className="section-desc">A leading Portuguese wine group dedicated to preserving regional identity across 10+ wine regions. Operating in 40+ countries, Abegoaria includes Vidigal Wines (acquired 2021), home of the iconic Porta 6 brand.</p>
            <div className="supplier-meta">
              <span className="cert-badge">BRCGS</span>
              <span className="cert-badge">IFS</span>
              <span className="cert-badge">ISO 9001</span>
              <span className="cert-badge">40+ Countries</span>
            </div>
            <a href="https://abegoaria-pt.translate.goog/?_x_tr_sl=pt&_x_tr_tl=en&_x_tr_hl=en" target="_blank" rel="noopener noreferrer" className="btn-primary" style={{ marginTop: '1rem', display: 'inline-block' }}>
              Visit Website
            </a>
          </div>
          <Image src="/images/abegoaria.jpg" alt="Abegoaria Portuguese wines" width={600} height={320} style={{ width: '100%', height: 320, objectFit: 'cover', filter: 'brightness(0.85)', border: '2px solid var(--border)' }} />
        </div>

        <div className="range-title" id="porta6">Flagship Brands</div>
        <div className="prod-grid">
          {wines.map((w) => (
            <div key={w.name} className="prod-card">
              <Image src={w.img} alt={w.name} width={300} height={150} style={{ width: '100%', height: 150, objectFit: 'cover' }} />
              <div className="prod-body">
                <div className="prod-name">{w.name}</div>
                <div className="prod-detail" style={{ whiteSpace: 'pre-line' }}>{w.detail}</div>
              </div>
            </div>
          ))}
        </div>

        <div className="range-title" id="eruptio">Eruptio — Azores</div>
        <div style={{ background: 'var(--card)', border: '1px solid var(--border)', padding: '2rem 2.5rem', maxWidth: 700 }}>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', lineHeight: 1.7 }}>
            The Azores archipelago, a UNESCO World Heritage Site, gives birth to one of Europe&apos;s most distinctive wines. Grown on volcanic basalt soils on Pico Island, Eruptio wines carry a unique Atlantic minerality shaped by ocean breezes and centuries of tradition.
            Available as Branco (white), Tinto (red) and Rosé.
          </p>
        </div>
      </section>
    </>
  )
}

import Image from 'next/image'
import PageHero from '@/components/PageHero'

export const metadata = { title: 'Frozen Seafood — VKM Foods — KJB Consulting' }

export default function SeafoodPage() {
  return (
    <>
      <PageHero
        label="Seafood"
        title="Premium Frozen"
        titleEm="Seafood"
        desc="HACCP-certified frozen seafood from India's leading processor — shrimp, squid, cuttlefish, mackerel and fin fish. Three state-of-the-art processing plants in Navi Mumbai, 30+ years' expertise, supplying 20+ countries worldwide."
      />

      <section className="supplier-section" id="vkm">
        <div className="supplier-header">
          <div>
            <span className="section-label">Supplier · Navi Mumbai, India · Est. 2019</span>
            <h2 className="section-title"><em>VKM Foods</em></h2>
            <p className="section-desc">
              VKM Foods Private Limited — a technologically advanced seafood processing company built on three decades of industry expertise. Three integrated processing plants, dedicated HACCP-compliant facilities, full IQF capability and a cold chain network of 6 refrigerated vehicles.
            </p>
            <div className="stat-row">
              <div className="stat-item"><div className="stat-num">3</div><div className="stat-lbl">Processing Plants</div></div>
              <div className="stat-item"><div className="stat-num">250MT</div><div className="stat-lbl">Cold Storage</div></div>
              <div className="stat-item"><div className="stat-num">20+</div><div className="stat-lbl">Export Markets</div></div>
              <div className="stat-item"><div className="stat-num">30+</div><div className="stat-lbl">Years&apos; Expertise</div></div>
            </div>
            <div className="supplier-meta">
              <span className="cert-badge">HACCP</span>
              <span className="cert-badge">EIC Approved</span>
              <span className="cert-badge">IQF Capability</span>
              <span className="cert-badge">Block & Plate Frozen</span>
              <span className="cert-badge">Custom Packing</span>
              <span className="cert-badge">Custom Branding</span>
            </div>
            <a href="https://www.vkmfoods.com" target="_blank" rel="noopener noreferrer" className="btn-primary" style={{ marginTop: '1rem', display: 'inline-block' }}>
              Visit VKM Foods
            </a>
          </div>
          <Image src="/images/vkmfoods.jpeg" alt="VKM Foods seafood range" width={600} height={360} style={{ width: '100%', height: 360, objectFit: 'cover', filter: 'brightness(0.88) saturate(1.1)', border: '2px solid var(--border)' }} />
        </div>

        {/* Export Markets */}
        <div className="market-strip">
          <div className="market-strip-title">Current Export Markets</div>
          <div className="market-tags">
            {['Ireland', 'Spain', 'Portugal', 'Italy', 'Greece', 'Canada', 'UAE', 'Saudi Arabia', 'Kuwait', 'Qatar', 'Bahrain', 'Oman', 'Japan', 'China', 'Hong Kong', 'Vietnam', 'Thailand', 'Malaysia', 'Indonesia', 'Bangladesh', 'Ivory Coast', 'Mozambique', 'Congo', 'Dominican Republic'].map((m) => (
              <span key={m} className="market-tag">{m}</span>
            ))}
          </div>
        </div>

        <Image src="/images/squid.jpg" alt="VKM squid range" width={1600} height={340} className="fullwidth-img" />

        {/* SHRIMP */}
        <div className="range-title">Shrimp &amp; Prawn</div>
        <div className="prod-grid">
          {[
            {
              img: '/images/shrimp.jpeg', name: 'Pacific White Shrimp (Cultured)', sci: 'Litopenaeus vannamei',
              detail: 'Block frozen · Available HOSO, HLSO & PD\nFormats: 6×1.8kg, 6×2kg or custom\nCustom glaze, treatment & branding available',
              grades: ['16/20', '21/25', '26/30', '31/40', '41/50', '51/60', '61/70', '71/90', '91/110'],
            },
            {
              img: '/images/shrimp.jpeg', name: 'Scampi / Freshwater Giant Prawn', sci: 'Macrobrachium rosenbergii',
              detail: 'Blast frozen / IQF · HOSO whole format\nPouch pack or bulk packs to spec\nCustom glaze & treatment available',
              grades: ['20/30', '30/40', '40/50'],
            },
            {
              img: '/images/brownshrimp.jpg', name: 'Brown Shrimp (Sea Caught)', sci: 'Metapenaeus monoceros / affinis / dobsoni',
              detail: 'Wild-caught · Block frozen\nHLSO plate frozen · Custom packing\nFull grade range to importer specification',
              grades: ['16/20', '21/25', '26/30', '31/40', '41/50', '51/60'],
            },
          ].map((p) => (
            <div key={p.name} className="prod-card">
              <Image src={p.img} alt={p.name} width={300} height={190} style={{ width: '100%', height: 190, objectFit: 'cover', filter: 'brightness(0.85) saturate(1.1)' }} />
              <div className="prod-body">
                <div className="prod-name">{p.name}</div>
                <div className="prod-sci">{p.sci}</div>
                <div className="prod-detail" style={{ whiteSpace: 'pre-line' }}>{p.detail}</div>
                <div className="prod-grades">{p.grades.map((g) => <span key={g} className="grade-tag">{g}</span>)}</div>
              </div>
            </div>
          ))}
        </div>

        {/* SQUID & CUTTLEFISH */}
        <div className="range-title">Squid &amp; Cuttlefish</div>
        <div className="prod-grid">
          {[
            {
              img: '/images/squid.jpg', name: 'Indian Squid — Cuts & Rings', sci: 'Loligo duvauceli',
              detail: 'Pin bone removed · Plate / Blast / IQF\nBlock, pouch or bulk packs\n6×2kg format standard',
              grades: ['40/Up', '60/Up'],
            },
            {
              img: '/images/squid.jpg', name: 'Indian Squid — Whole', sci: 'Loligo duvauceli',
              detail: 'Plate / Blast / IQF frozen · Full size range\n4×5kg blast, 6×1.8/2kg plate\nCustom glaze & pack to buyer spec',
              grades: ['U/3', '3/6', '6/10', '10/20', '20/40', '40/60', '60/80', '80Up'],
            },
            {
              img: '/images/cuttlefish.jpeg', name: 'Cuttlefish — Whole & Whole Clean', sci: 'Sepia pharaonis',
              detail: 'Plate / Blast (individually frozen)\nBlock, pouch or bulk packs to spec\n4×5kg or 2×10kg standard',
              grades: ['U/50', '50/100', '100/150', '150/300', '300/500', '500/700', '700/1000', '1000/1500'],
            },
          ].map((p) => (
            <div key={p.name} className="prod-card">
              <Image src={p.img} alt={p.name} width={300} height={190} style={{ width: '100%', height: 190, objectFit: 'cover', filter: 'brightness(0.85) saturate(1.1)' }} />
              <div className="prod-body">
                <div className="prod-name">{p.name}</div>
                <div className="prod-sci">{p.sci}</div>
                <div className="prod-detail" style={{ whiteSpace: 'pre-line' }}>{p.detail}</div>
                <div className="prod-grades">{p.grades.map((g) => <span key={g} className="grade-tag">{g}</span>)}</div>
              </div>
            </div>
          ))}
        </div>

        {/* FIN FISH */}
        <div className="range-title">Fin Fish</div>
        <div className="prod-grid">
          {[
            {
              img: '/images/mackerel.jpeg', name: 'Indian Mackerel', sci: 'Rastrelliger kanagurta',
              detail: 'Blast frozen · Individually frozen\nBulk packs, 10kg · Custom treatment & glaze',
              grades: ['2/4', '4/6', '6/8', '8/10', '10/12', '12/15'],
            },
            {
              img: '/images/mackerel.jpeg', name: 'Horse Mackerel', sci: 'Megalaspis cordyla',
              detail: 'Blast frozen · 20kg bulk packs\nCustom glaze & treatment to spec',
              grades: ['1/2', '2/4', '4/6', '6/8', '8/12'],
            },
            {
              img: '/images/whitefish.jpeg', name: 'Croaker — Silver & Yellow', sci: 'Johnius spp.',
              detail: 'Blast frozen · 20kg bulk packs\nCustom treatment, glaze & branding',
              grades: ['50/100', '100/200', '200/300', '300/Up'],
            },
            {
              img: '/images/whitefish.jpeg', name: 'Ribbon Fish', sci: 'Trichiurus spp.',
              detail: 'Blast frozen · 10kg bulk packs\nCustom glaze & treatment',
              grades: ['100/200', '200/300', '300/400', '400/Up'],
            },
          ].map((p) => (
            <div key={p.name} className="prod-card">
              <Image src={p.img} alt={p.name} width={300} height={190} style={{ width: '100%', height: 190, objectFit: 'cover', filter: 'brightness(0.85) saturate(1.1)' }} />
              <div className="prod-body">
                <div className="prod-name">{p.name}</div>
                <div className="prod-sci">{p.sci}</div>
                <div className="prod-detail" style={{ whiteSpace: 'pre-line' }}>{p.detail}</div>
                <div className="prod-grades">{p.grades.map((g) => <span key={g} className="grade-tag">{g}</span>)}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Capacity */}
        <div className="range-title">Processing Capacity</div>
        <div className="capacity-grid">
          {[
            { label: 'Cold Storage', value: '250 MT' },
            { label: 'Processing Plants', value: '3 Plants' },
            { label: 'Refrigerated Vehicles', value: '6 Units' },
            { label: 'Export Markets', value: '20+ Countries' },
            { label: 'Freezing Methods', value: 'IQF · Plate · Blast' },
            { label: 'Custom Options', value: 'Pack · Brand · Glaze' },
          ].map((c) => (
            <div key={c.label} className="cap-cell">
              <div className="cap-label">{c.label}</div>
              <div className="cap-value">{c.value}</div>
            </div>
          ))}
        </div>
      </section>
    </>
  )
}

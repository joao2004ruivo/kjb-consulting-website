import Image from 'next/image'
import PageHero from '@/components/PageHero'

export const metadata = { title: 'Sports Nutrition & Wellness — Zumub — KJB Consulting' }

const retailRanges = [
  {
    title: 'Protein Supplements',
    products: [
      { img: '/images/wheyprotein.jpeg', name: '100% Whey Concentrate 500g', detail: 'Min. 21.4g protein/serving · Max 112 kcal\nLow sugar (≤1.5g) · Low fat (≤1.8g)\nAvailable in 8 flavours incl. Chocolate, Vanilla, Strawberry' },
      { img: '/images/veganproteinpea.jpeg', name: 'Vegan Protein (Pea) 500g', detail: '23g+ protein/serving · 100% plant-based\nGluten-free & lactose-free\nChocolate, Banana & Strawberry flavours' },
      { img: '/images/creatinemonohydrate.jpg', name: 'Creatine Monohydrate 250g', detail: '99.5% pure · Micronised · Starter/retail size\nScientifically validated performance support' },
      { img: '/images/creatinemonohydrate.jpg', name: 'Creatine Monohydrate 500g', detail: '99.5% pure · Larger value retail format\nAnti-doping certified · Daily 3g dose' },
    ],
  },
  {
    title: 'Omega & Essential Fatty Acids',
    products: [
      { img: '/images/omega3.jpeg', name: 'Omega 3 — 90 Caps', detail: '1,000mg fish oil · 180mg EPA · 120mg DHA\nJoint, brain, skin & cardiovascular support' },
      { img: '/images/omega3.jpeg', name: 'Omega 3 Ultra Concentrated — 90 Caps', detail: 'High-dose EPA & DHA formula\nCardiovascular, cognitive & joint optimisation' },
    ],
  },
  {
    title: 'Vitamins & Minerals',
    products: [
      { img: '/images/multivitamin.jpg', name: 'Multivitamin + Mineral 100 Caps', detail: '20 vitamins & minerals · B complex, Vit C, D\nCalcium, Folic Acid, Biotin, Iodine, Selenium, Chromium' },
      { img: '/images/multivitamin.jpg', name: 'Vitamin D-3 — 120 Caps', detail: 'Optimises calcium & phosphorus absorption\nBone, teeth, muscle & immune support' },
      { img: '/images/multivitamin.jpg', name: 'Vitamin C 1000mg — 50 Tabs', detail: 'Antioxidant · Immune, skin & bone support\nEnergy production · Anti-fatigue' },
      { img: '/images/multivitamin.jpg', name: 'Vitamin C 1000mg — 20 Effervescent Tabs', detail: 'Refreshing orange-flavour drink format\n1,000mg Vitamin C · Antioxidant + immune' },
    ],
  },
  {
    title: 'Gut Health & Wellbeing',
    products: [
      { img: '/images/probiotics.jpeg', name: 'Probiotic — 60 Caps', detail: 'Bifidobacteria & Lactobacilli blend\nDigestive balance & immune support\nNo synthetically modified substances' },
      { img: '/images/probiotics.jpeg', name: 'Advanced Probiotic — 30 Caps', detail: 'Premium high-quality live bacteria strains\nGut wellbeing focus · Enhanced nutrient absorption' },
      { img: '/images/omega3.jpeg', name: 'CoQ10 — 60 Caps', detail: 'Premium Coenzyme Q10 + Vitamin E\nATP energy production · Antioxidant cell protection' },
      { img: '/images/omega3.jpeg', name: 'Melatonin — 90 Caps', detail: 'Supports healthy sleep routine\nNatural rest & daily rhythm balance' },
    ],
  },
  {
    title: 'Snacks & Functional Foods',
    products: [
      { img: '/images/proteinwafers.jpeg', name: 'Protein Wafers', detail: 'High-protein wafer snack\nShelf-ready · Multiple flavours' },
      { img: '/images/proteinwafers.jpeg', name: 'Protein Bars', detail: 'Functional snack bar\nHigh protein · Low sugar' },
    ],
  },
]

const gymRanges = [
  {
    title: 'Performance Protein',
    products: [
      { img: '/images/wheyprotein.jpeg', name: '100% Whey Concentrate 1kg', detail: 'Professional gym-size format\n23g+ protein/serving · Multiple flavours\nAnti-doping certified' },
      { img: '/images/veganprotein.jpeg', name: 'Vegan Protein 1kg', detail: '100% plant-based · Gym-size format\nPea protein · Multiple flavours' },
    ],
  },
  {
    title: 'Gym & Sport Range',
    products: [
      { img: '/images/gymrange.jpeg', name: 'Pre-Workout Formula', detail: 'Energy & focus blend\nCaffeine + B vitamins + beta-alanine\nFruit flavours' },
      { img: '/images/gymrange.jpeg', name: 'BCAA — Branch Chain Amino Acids', detail: '2:1:1 ratio · Leucine, Isoleucine, Valine\nMuscle recovery & performance' },
      { img: '/images/creatinemonohydrate.jpg', name: 'Creatine Monohydrate 500g', detail: '99.5% pure creatine\nStrength & power performance\nOfficially used by 25+ sports clubs' },
      { img: '/images/gymrange.jpeg', name: 'L-Glutamine — 500g', detail: 'Muscle recovery & immune support\nUnflavoured · Easy to mix' },
    ],
  },
]

export default function NutritionPage() {
  return (
    <>
      <PageHero
        label="Category"
        title="Sports Nutrition"
        titleEm="& Wellness"
        desc="Portugal's fastest-growing nutrition brand — lab-tested, anti-doping certified, present in 40+ countries. A complete range from performance protein to everyday wellness for Irish retail, health stores and gym channels."
      />

      {/* RETAIL */}
      <section className="supplier-section" id="retail">
        <div className="supplier-header">
          <div>
            <span className="section-label">Zumub · Retail & Wellness · Portugal</span>
            <h2 className="section-title"><em>Zumub</em> — Retail &amp; Wellness</h2>
            <p className="section-desc">
              A shelf-ready range built for supermarkets, health stores and pharmacies. Every product independently lab-tested and anti-doping certified. Strong brand recognition and real shelf presence across Portugal and 40+ markets.
            </p>
            <div className="stat-row">
              <div className="stat-item"><div className="stat-num">€39M</div><div className="stat-lbl">Revenue 2025</div></div>
              <div className="stat-item"><div className="stat-num">4.7M</div><div className="stat-lbl">Units 2025</div></div>
              <div className="stat-item"><div className="stat-num">40+</div><div className="stat-lbl">Countries</div></div>
            </div>
            <div className="supplier-meta">
              <span className="cert-badge">Lab Tested</span>
              <span className="cert-badge">Anti-Doping Certified</span>
              <span className="cert-badge">Retail-Ready</span>
              <span className="cert-badge">Top Portuguese Retailers</span>
            </div>
            <a href="https://www.zumub.com/en/" target="_blank" rel="noopener noreferrer" className="btn-primary" style={{ marginTop: '1rem', display: 'inline-block' }}>
              Visit Zumub
            </a>
          </div>
          <Image src="/images/multivitamin.jpg" alt="Zumub retail range" width={600} height={320} style={{ width: '100%', height: 320, objectFit: 'cover', filter: 'brightness(0.88)', border: '2px solid var(--border)' }} />
        </div>

        {retailRanges.map((range) => (
          <div key={range.title}>
            <div className="range-title">{range.title}</div>
            <div className="prod-grid">
              {range.products.map((p) => (
                <div key={p.name} className="prod-card">
                  <Image src={p.img} alt={p.name} width={300} height={150} style={{ width: '100%', height: 150, objectFit: 'cover', filter: 'brightness(0.88) saturate(1.05)' }} />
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

      {/* GYM */}
      <section className="supplier-section" id="gym">
        <div className="supplier-header">
          <div>
            <span className="section-label">Zumub · Sport & Performance · Portugal</span>
            <h2 className="section-title"><em>Zumub</em> — Gym &amp; Fitness</h2>
            <p className="section-desc">
              Official nutrition range for 25+ sports clubs and federations. Performance-grade protein, creatine, pre-workout and recovery products for gyms, sports clubs and health stores. All products anti-doping certified.
            </p>
            <div className="supplier-meta">
              <span className="cert-badge">Anti-Doping Certified</span>
              <span className="cert-badge">25+ Sports Clubs</span>
              <span className="cert-badge">B2B Support</span>
              <span className="cert-badge">Gym & Health Stores</span>
            </div>
          </div>
          <Image src="/images/gymrange.jpeg" alt="Zumub gym range" width={600} height={320} style={{ width: '100%', height: 320, objectFit: 'cover', filter: 'brightness(0.88)', border: '2px solid var(--border)' }} />
        </div>

        {gymRanges.map((range) => (
          <div key={range.title}>
            <div className="range-title">{range.title}</div>
            <div className="prod-grid">
              {range.products.map((p) => (
                <div key={p.name} className="prod-card">
                  <Image src={p.img} alt={p.name} width={300} height={150} style={{ width: '100%', height: 150, objectFit: 'cover', filter: 'brightness(0.88) saturate(1.05)' }} />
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

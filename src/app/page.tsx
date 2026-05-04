import Link from 'next/link'
import Image from 'next/image'

export const metadata = {
  title: 'KJB Consulting — The Finest Food, Wine & Nutrition from Europe',
}

const ArrowIcon = () => (
  <svg viewBox="0 0 24 24" style={{ width: 14, height: 14, stroke: 'currentColor', fill: 'none', strokeWidth: 2 }}>
    <path d="M5 12h14M12 5l7 7-7 7" />
  </svg>
)

const categories = [
  { href: '/food', img: '/images/carrots2.jpeg', label: 'Category', title: 'Fresh\nProduce', count: 'Carrots · Potatoes' },
  { href: '/ambient', img: '/images/naturalcureolives.jpg', label: 'Category', title: 'Olives &\nSpecialities', count: 'Olives · Lupins · Sauces' },
  { href: '/frozen', img: '/images/poultry.jpeg', label: 'Category', title: 'Frozen\nFoods', count: 'Meat · Fish · Ready Meals' },
  { href: '/seafood', img: '/images/squid.jpg', label: 'Category', title: 'Frozen\nSeafood', count: 'Shrimp · Squid · Fish' },
  { href: '/wine', img: '/images/redwinelisbon.jpg', label: 'Category', title: 'Wine &\nDrinks', count: 'Portuguese Wines · 10+ Regions' },
  { href: '/nutrition#retail', img: '/images/multivitamin.jpg', label: 'Category', title: 'Retail\nNutrition', count: 'Protein · Vitamins · Wellness' },
  { href: '/nutrition#gym', img: '/images/gymrange.jpeg', label: 'Category', title: 'Gym &\nFitness', count: 'Performance · Recovery · Supplements' },
  { href: '/eggs', img: '/images/liquidegwhite.jpeg', label: 'Category', title: 'Egg\nProducts', count: 'Liquid · Powder · Protein' },
]

const partners = [
  {
    href: '/frozen', img: '/images/poultry.jpeg', category: 'Frozen Foods · Portugal · HACCP Certified',
    name: 'Frozen Foods', desc: 'A complete range of frozen Portuguese foods — meats, fish, charcuterie, dairy, ready meals, pastry and vegetables. HACCP certified. Ideal for HORECA and retail buyers seeking authentic Portuguese flavour.',
    tags: ['HACCP', 'Frozen', 'HORECA', 'Retail'],
  },
  {
    href: '/seafood', img: '/images/shrimp.jpeg', category: 'Frozen Seafood · IQF · HACCP Certified',
    name: 'Frozen Seafood', desc: 'Premium frozen seafood — shrimp, squid, cuttlefish, mackerel and fin fish. IQF and blast-freeze processed, exported to 20+ countries. Three integrated processing plants with 250MT cold storage capacity.',
    tags: ['Shrimp', 'Squid', 'HACCP', 'IQF'],
  },
  {
    href: '/wine', img: '/images/redwinelisbon.jpg', category: 'Wine · Portugal · 40+ Countries',
    name: 'Portuguese Wine', desc: 'A curated selection of Portuguese wines from 10+ regional wineries. Home of Porta 6 — the No.1 selling Portuguese wine in the UK — and Eruptio from the Azores. Available for retail, wholesale and HORECA.',
    tags: ['Retail', 'Wholesale', 'HORECA', 'BRCGS'],
  },
  {
    href: '/ambient', img: '/images/naturalcureolives.jpg', category: 'Ambient & Specialities · Portugal · IFS Certified',
    name: 'Olives & Specialities', desc: "Portugal's finest table olives — one of Europe's largest industrial olive producers. Black, green, stuffed & natural cure olives, lupins, pickles, piri-piri sauce and culinary pastes. IFS certified. Retail and HORECA formats.",
    tags: ['IFS Certified', 'Retail', 'HORECA', 'Ambient'],
  },
  {
    href: '/food', img: '/images/carrots2.jpeg', category: 'Fresh Produce · Spain · Year-Round Supply',
    name: 'Fresh Carrots', desc: 'Premium Spanish carrots with year-round supply from two processing facilities. Category II & III, ready-to-eat sticks, IV Range cuts. Pack formats from 1kg retail bags to 1,000kg bulk. BRCGS, GlobalG.A.P. and IFS Food certified.',
    tags: ['BRCGS', 'GlobalG.A.P.', 'IFS Food', 'Year-Round'],
  },
  {
    href: '/food#hijolusa', img: '/images/potatoesallpurpose.jpeg', category: 'Fresh Produce · Spain · 50+ Years Expertise',
    name: 'Premium Potatoes', desc: 'Premium Spanish potatoes from León, processed in a state-of-the-art 23,500m² robotised facility with full cold chain. All-purpose, frying, boiling, roasting, purple & sweet. Available in retail bags and HORECA boxes.',
    tags: ['IFS Food', 'GlobalG.A.P.', 'ISO 9001', 'HORECA'],
  },
  {
    href: '/nutrition#retail', img: '/images/multivitamin.jpg', category: 'Nutrition · Portugal — Retail',
    name: 'Retail Nutrition', desc: "Portugal's fastest-growing nutrition range for retail. Lab-tested, anti-doping certified. Protein, vitamins and wellness snacks — shelf-ready for Irish retail. 4.7M units sold, available in 40+ countries.",
    tags: ['Retail-Ready', 'Lab Tested', '40+ Countries'],
  },
  {
    href: '/nutrition#gym', img: '/images/gymrange.jpeg', category: 'Nutrition · Portugal — Gym & Fitness',
    name: 'Gym & Fitness Nutrition', desc: 'Official nutrition range for 25+ sports clubs and federations. Performance-grade protein, creatine, pre-workout and recovery products for gyms, sports clubs and health stores. Anti-doping certified.',
    tags: ['Gym Supply', 'Anti-Doping', 'B2B Support'],
  },
  {
    href: '/eggs', img: '/images/eggpowder.jpg', category: 'Egg Products & Ingredients · Portugal & Spain',
    name: 'Egg Products', desc: "Europe's leading egg products range — 1 billion+ eggs processed per year with full vertical integration from breeding to distribution. Liquid, boiled, powder, spray and protein drinks — for food manufacturers, catering and retail.",
    tags: ['Food Industry', 'HORECA', 'Free Range', 'BIO'],
  },
]

export default function Home() {
  return (
    <>
      <style>{`
        #hero {
          min-height: 100vh;
          display: grid;
          grid-template-columns: 1fr 1fr;
          align-items: center;
          position: relative;
          overflow: hidden;
        }
        .hero-left { padding: 8rem 4rem 5rem 3rem; position: relative; z-index: 2; }
        .hero-right { position: relative; height: 100vh; overflow: hidden; }
        .hero-right img { width: 100%; height: 100%; object-fit: cover; filter: brightness(0.5) saturate(1.1); }
        .hero-right::after {
          content: '';
          position: absolute;
          inset: 0;
          background: linear-gradient(90deg, var(--black) 0%, transparent 45%);
        }
        .hero-bg-grid {
          position: absolute; inset: 0; z-index: 1;
          background-image: linear-gradient(var(--border) 1px, transparent 1px), linear-gradient(90deg, var(--border) 1px, transparent 1px);
          background-size: 60px 60px;
          opacity: 0.18;
          mask-image: linear-gradient(90deg, transparent 0%, black 30%, black 60%, transparent 100%);
        }
        .hero-eyebrow {
          font-family: 'Barlow Condensed', sans-serif;
          font-size: 0.73rem;
          letter-spacing: 0.35em;
          text-transform: uppercase;
          color: var(--accent);
          margin-bottom: 1.5rem;
          display: flex;
          align-items: center;
          gap: 0.75rem;
          animation: fadeUp 0.8s 0.2s both;
        }
        .hero-eyebrow::before { content: ''; display: block; width: 28px; height: 1px; background: var(--accent); }
        .hero-headline {
          font-family: 'Playfair Display', serif;
          font-size: clamp(3rem, 4.5vw, 4.8rem);
          font-weight: 700;
          line-height: 1.05;
          color: var(--white);
          margin-bottom: 1.5rem;
          animation: fadeUp 0.8s 0.35s both;
        }
        .hero-headline em { color: var(--accent); font-style: italic; }
        .hero-sub {
          font-size: 1.05rem;
          font-weight: 300;
          color: var(--text-mid);
          max-width: 440px;
          line-height: 1.75;
          margin-bottom: 2.5rem;
          animation: fadeUp 0.8s 0.5s both;
        }
        .hero-actions { display: flex; gap: 1rem; flex-wrap: wrap; animation: fadeUp 0.8s 0.65s both; }
        .hero-stats {
          display: flex;
          gap: 2.5rem;
          margin-top: 3.5rem;
          padding-top: 2rem;
          border-top: 1px solid var(--border);
          animation: fadeUp 0.8s 0.8s both;
        }
        .hero-stat-num { font-family: 'Playfair Display', serif; font-size: 2rem; font-weight: 700; color: var(--accent); line-height: 1; }
        .hero-stat-label { font-size: 0.73rem; color: var(--text-muted); text-transform: uppercase; letter-spacing: 0.1em; margin-top: 0.3rem; }

        /* CATEGORY STRIP */
        .cat-strip { display: grid; grid-template-columns: repeat(4, 1fr); }
        .cat-item { position: relative; height: 300px; overflow: hidden; text-decoration: none; display: block; }
        .cat-item img { width: 100%; height: 100%; object-fit: cover; filter: brightness(0.42) saturate(1.1); transition: transform 0.6s, filter 0.6s; }
        .cat-item:hover img { transform: scale(1.07); filter: brightness(0.58) saturate(1.3); }
        .cat-overlay {
          position: absolute; inset: 0;
          background: linear-gradient(180deg, transparent 25%, rgba(0,0,0,0.82) 100%);
          display: flex; flex-direction: column; justify-content: flex-end; padding: 1.8rem;
        }
        .cat-label { font-family: 'Barlow Condensed', sans-serif; font-size: 0.68rem; letter-spacing: 0.3em; text-transform: uppercase; color: var(--accent); margin-bottom: 0.35rem; }
        .cat-title { font-family: 'Playfair Display', serif; font-size: 1.4rem; font-weight: 700; color: var(--white); line-height: 1.15; white-space: pre-line; }
        .cat-count { font-size: 0.78rem; color: rgba(255,255,255,0.5); margin-top: 0.35rem; }
        .cat-arrow {
          position: absolute; top: 1.2rem; right: 1.2rem;
          width: 34px; height: 34px;
          background: var(--accent-dim);
          border: 1px solid var(--accent-mid);
          display: flex; align-items: center; justify-content: center;
          opacity: 0; transform: translateY(-5px); transition: opacity 0.3s, transform 0.3s;
        }
        .cat-arrow svg { width: 13px; height: 13px; stroke: var(--accent); fill: none; stroke-width: 2; }
        .cat-item:hover .cat-arrow { opacity: 1; transform: translateY(0); }

        /* PARTNERS */
        #partners { padding: 6rem 3rem; background: var(--black); }
        .partners-header { display: flex; justify-content: space-between; align-items: flex-end; margin-bottom: 3rem; flex-wrap: wrap; gap: 1.5rem; }
        .partners-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); gap: 1px; background: var(--border); border: 1px solid var(--border); }

        /* WHY KJB */
        #why { padding: 6rem 3rem; background: var(--dark); }
        .why-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 5rem; align-items: center; margin-top: 3rem; }
        .why-points { display: flex; flex-direction: column; gap: 2rem; }
        .why-point { display: flex; gap: 1.2rem; align-items: flex-start; }
        .why-icon {
          width: 42px; height: 42px; flex-shrink: 0;
          background: var(--accent-dim);
          border: 1px solid rgba(200,168,75,0.3);
          display: flex; align-items: center; justify-content: center;
          clip-path: polygon(6px 0%, 100% 0%, calc(100% - 6px) 100%, 0% 100%);
        }
        .why-icon svg { width: 18px; height: 18px; stroke: var(--accent); fill: none; stroke-width: 1.5; }
        .why-point h3 { font-family: 'Barlow Condensed', sans-serif; font-size: 1rem; font-weight: 700; letter-spacing: 0.06em; text-transform: uppercase; color: var(--white); margin-bottom: 0.3rem; }
        .why-point p { font-size: 0.88rem; color: var(--text-muted); line-height: 1.65; }
        .why-image-stack { position: relative; height: 460px; }
        .why-img-main { position: absolute; top: 0; left: 0; width: 75%; height: 78%; object-fit: cover; filter: brightness(0.85); border: 3px solid var(--border); }
        .why-img-accent { position: absolute; bottom: 0; right: 0; width: 55%; height: 50%; object-fit: cover; filter: brightness(0.85); border: 3px solid var(--border); }
        .why-badge {
          position: absolute; bottom: 50%; right: 24%; transform: translate(50%, 50%);
          background: var(--accent); color: var(--black);
          padding: 1rem 1.2rem;
          font-family: 'Playfair Display', serif; font-weight: 700; font-size: 0.82rem;
          text-align: center; line-height: 1.4; z-index: 2;
          clip-path: polygon(8px 0%, 100% 0%, calc(100% - 8px) 100%, 0% 100%);
        }

        /* CONTACT */
        #contact { padding: 5rem 3rem; background: var(--black); text-align: center; }
        .contact-inner { max-width: 600px; margin: 0 auto; }
        .contact-email {
          display: inline-block;
          font-family: 'Playfair Display', serif; font-size: 1.6rem;
          color: var(--accent); text-decoration: none;
          border-bottom: 1px solid rgba(200,168,75,0.3); padding-bottom: 0.2rem;
          margin: 1.5rem 0 2rem; transition: border-color 0.2s; letter-spacing: 0.04em;
        }
        .contact-email:hover { border-color: var(--accent); }

        @keyframes fadeUp { from { opacity: 0; transform: translateY(28px); } to { opacity: 1; transform: translateY(0); } }

        @media (max-width: 960px) {
          #hero { grid-template-columns: 1fr; min-height: auto; }
          .hero-right { height: 50vw; }
          .hero-right::after { background: linear-gradient(180deg, var(--black) 0%, transparent 40%); }
          .hero-left { padding: 7rem 1.5rem 3rem; }
          .cat-strip { grid-template-columns: 1fr 1fr; }
          .why-grid { grid-template-columns: 1fr; gap: 2.5rem; }
          .why-image-stack { height: 300px; }
          #partners, #why, #contact { padding: 4rem 1.5rem; }
          .partners-header { flex-direction: column; align-items: flex-start; }
        }
        @media (max-width: 600px) {
          .cat-strip { grid-template-columns: 1fr; }
        }
      `}</style>

      {/* HERO */}
      <section id="hero">
        <div className="hero-bg-grid" />
        <div className="hero-left">
          <p className="hero-eyebrow">European Products for the Irish Market</p>
          <h1 className="hero-headline">
            The Finest<br /><em>Food, Wine</em><br />&amp; Nutrition<br />from Europe
          </h1>
          <p className="hero-sub">
            KJB Consulting connects Irish retailers, wholesalers and foodservice buyers directly with outstanding European producers — quality products, transparent sourcing, and dedicated support.
          </p>
          <div className="hero-actions">
            <Link href="#categories" className="btn-primary">Explore Products</Link>
            <a href="mailto:commercial@kjbconsulting.ie" className="btn-secondary">Talk to Us</a>
          </div>
          <div className="hero-stats">
            <div><div className="hero-stat-num">8</div><div className="hero-stat-label">Categories</div></div>
            <div><div className="hero-stat-num">9+</div><div className="hero-stat-label">Suppliers</div></div>
            <div><div className="hero-stat-num">40+</div><div className="hero-stat-label">Countries Supplied</div></div>
          </div>
        </div>
        <div className="hero-right">
          <Image src="/images/poultry.jpeg" alt="European food products" fill style={{ objectFit: 'cover', filter: 'brightness(0.5) saturate(1.1)' }} priority />
        </div>
      </section>

      {/* CATEGORY STRIP */}
      <section id="categories">
        <div className="cat-strip">
          {categories.map((cat) => (
            <Link key={cat.href} href={cat.href} className="cat-item">
              <Image src={cat.img} alt={cat.title} fill style={{ objectFit: 'cover' }} />
              <div className="cat-overlay">
                <div className="cat-label">{cat.label}</div>
                <div className="cat-title">{cat.title}</div>
                <div className="cat-count">{cat.count}</div>
              </div>
              <div className="cat-arrow">
                <svg viewBox="0 0 24 24"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <hr className="divider" />

      {/* PARTNERS */}
      <section id="partners">
        <div className="partners-header">
          <div>
            <span className="section-label">Our Range</span>
            <h2 className="section-title">Premium<br /><em>European Products</em></h2>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', alignItems: 'flex-end' }}>
            <p className="section-desc" style={{ textAlign: 'right', maxWidth: 360 }}>
              Each product is hand-selected for quality, food safety credentials and proven track record.
            </p>
            <Link href="/products" className="btn-ghost">
              View all products <ArrowIcon />
            </Link>
          </div>
        </div>

        <div className="partners-grid">
          {partners.map((p) => (
            <Link key={p.href} href={p.href} className="partner-card">
              <div className="card-image-wrap">
                <Image src={p.img} alt={p.name} fill style={{ objectFit: 'cover' }} />
              </div>
              <div className="card-category">{p.category}</div>
              <div className="card-name">{p.name}</div>
              <p className="card-desc">{p.desc}</p>
              <div className="card-tags">
                {p.tags.map((t) => <span key={t} className="tag">{t}</span>)}
              </div>
              <span className="btn-ghost" style={{ marginTop: '0.5rem' }}>View range <ArrowIcon /></span>
            </Link>
          ))}
        </div>
      </section>

      <hr className="divider" />

      {/* WHY KJB */}
      <section id="why">
        <span className="section-label">Why KJB</span>
        <h2 className="section-title">Your direct route to<br /><em>Europe&apos;s best producers</em></h2>
        <div className="why-grid">
          <div className="why-points">
            {[
              {
                icon: <svg viewBox="0 0 24 24"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" /></svg>,
                title: 'Direct Supplier Relationships',
                text: 'We work directly with producers — no intermediaries, transparent pricing, and a clear chain from farm to your shelves.',
              },
              {
                icon: <svg viewBox="0 0 24 24"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /></svg>,
                title: 'Certified Quality',
                text: 'Every supplier holds internationally recognised food safety credentials — IFS Food, GlobalG.A.P., BRCGS, ISO 9001 and more.',
              },
              {
                icon: <svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" /><line x1="2" y1="12" x2="22" y2="12" /><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" /></svg>,
                title: 'Pan-European Sourcing',
                text: 'Wine from Portugal, produce from Spain, nutrition from Lisbon — the best food regions in Europe, curated for Irish buyers.',
              },
              {
                icon: <svg viewBox="0 0 24 24"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.4a2 2 0 0 1 1.98-2.18h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.96a16 16 0 0 0 6 6l.92-.92a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" /></svg>,
                title: 'Irish Market Focus',
                text: 'Based in Ireland, we understand local buyer needs, labelling requirements, and the retail and foodservice landscape from the inside.',
              },
            ].map((point) => (
              <div key={point.title} className="why-point">
                <div className="why-icon">{point.icon}</div>
                <div>
                  <h3>{point.title}</h3>
                  <p>{point.text}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="why-image-stack">
            <Image className="why-img-main" src="/images/abegoaria.jpg" alt="European food" fill={false} width={600} height={400} style={{ position: 'absolute', top: 0, left: 0, width: '75%', height: '78%', objectFit: 'cover', filter: 'brightness(0.85)', border: '3px solid var(--border)' }} />
            <Image className="why-img-accent" src="/images/naturalcureolives.jpg" alt="Quality products" fill={false} width={400} height={280} style={{ position: 'absolute', bottom: 0, right: 0, width: '55%', height: '50%', objectFit: 'cover', filter: 'brightness(0.85)', border: '3px solid var(--border)' }} />
            <div className="why-badge">Ireland&apos;s<br />European<br />Food Hub</div>
          </div>
        </div>
      </section>

      <hr className="divider" />

      {/* CONTACT */}
      <section id="contact">
        <div className="contact-inner">
          <span className="section-label">Get In Touch</span>
          <h2 className="section-title">Ready to stock<br /><em>something different?</em></h2>
          <p className="section-desc" style={{ margin: '1rem auto 0', textAlign: 'center' }}>
            Whether you&apos;re a retailer, wholesaler, or foodservice buyer — we&apos;d love to talk about what we can bring to your range.
          </p>
          <a href="mailto:commercial@kjbconsulting.ie" className="contact-email">
            commercial@kjbconsulting.ie
          </a>
          <br />
          <a href="mailto:commercial@kjbconsulting.ie" className="btn-primary">Send us an Email</a>
        </div>
      </section>
    </>
  )
}

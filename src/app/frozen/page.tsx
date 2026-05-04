import Image from 'next/image'
import PageHero from '@/components/PageHero'

export const metadata = { title: 'Frozen Foods — Macro-Frio — KJB Consulting' }

const meatCategories = [
  { img: '/images/poultry.jpeg', name: 'Poultry', items: ['Whole chicken', 'Chicken breast', 'Chicken legs', 'Chicken wings', 'Chicken gizzards', 'Free-range chicken', 'Chicken hearts', 'Turkey breast', 'Whole turkey', 'Turkey steak', 'Whole duck', 'Quail', 'Hen broth pieces', 'Pigeon'] },
  { img: '/images/beef.jpeg', name: 'Beef', items: ['Picanha', 'Beef sirloin', 'Topside', 'Shin (chambão)', 'Rump steak', 'Alcatra', 'Chuck (acém)', 'Beef rib', 'Beef steak', 'Beef shin', 'Ox tongue', 'Tripe (dobrada)', 'Oxtail', 'Ox hand'] },
  { img: '/images/pork.jpeg', name: 'Pork & Iberian', items: ['Suckling pig (leitão)', 'Pork belly', 'Pork chops', 'Spare ribs', 'Pork loin', 'Pork fillet', 'Pork skewers', 'Pork cheeks', 'Pork ear', 'Pork knuckle', 'Iberian pluma', 'Iberian secretos', 'Fêveras'] },
  { img: '/images/lamb.jpeg', name: 'Lamb, Goat & Game', items: ['Lamb shoulder', 'Lamb leg', 'Lamb chops', 'Whole lamb', 'Kid goat (cabrito)', 'Lamb stew pieces', 'Wild rabbit', 'Wild boar ribs', 'Partridge', 'Wild boar'] },
  { img: '/images/burgers.jpeg', name: 'Meat Preparations', items: ['Beef burger', 'Meatballs (almondegas)', 'Minced beef', 'BBQ marinated chicken'] },
]

const fishCategories = [
  { img: '/images/whitefish.jpeg', name: 'Fish', items: ['Hake (pescada)', 'Hake fillet', 'Hake medallions', 'Mackerel (carapau)', 'Swordfish', 'Sardines', 'Red fish', 'Monkfish', 'Salmon', 'Nile perch (perca)', 'Skate (raia)', 'Sole (solha)', 'Sea bream (dourada)', 'Sea bass (robalo)', 'Blue shark (tintureira)'] },
  { img: '/images/shrimp.jpeg', name: 'Shellfish & Cephalopods', items: ['Squid (lula)', 'Squid rings', 'Octopus (polvo)', 'Pota squid', 'Cuttlefish (choco)', 'Pota tentacles', 'Shrimp (camarão)', 'Mussel meat', 'Clam meat', 'Mussels', 'Crab (sapateira)', 'Seafood medley'] },
  { img: '/images/driedsaltedcod.jpeg', name: 'Bacalhau — Salted & Soaked Cod', items: ['Dried salted cod', 'Cod cheeks (caras)', 'Shredded cod (migas)', 'Pollock migas', 'Pollock fillet', 'Cod loin steak', 'Cod centre loin', 'Soaked ready-to-cook cod', 'Soaked cod loin'] },
]

const charcuterieCategories = [
  { img: '/images/presunto.jpg', name: 'Portuguese Charcuterie', items: ['Presunto (ham)', 'Presunto sliced', 'Bacon', 'Salpicão', 'Chouriça', 'Morcela (blood sausage)', 'Alheira', 'Farinheira', 'Chouriço de colorau', 'Chouriço de vinho', 'Linguiça', 'Paio York', 'Smoked pork shoulder', 'Mortadella', 'Ham (fiambre)', 'Salami', 'Torresmos'] },
  { img: '/images/cheese.jpeg', name: 'Cheese', items: ['Queijo Quinta dos Tapados', 'Queijo Prato', 'Queijo Bola', 'Edam (queijo Edamer)', "Goat's cheese", "Sheep's cheese"] },
]

const readyMealCategories = [
  {
    img: '/images/bacalhaunatas.jpg', name: 'Portuguese Ready Meals',
    items: ['Bacalhau com Natas', 'Bacalhau à Brás', 'Rotisserie chicken (BBQ)', 'Roast suckling pig', 'Tripe stew (dobrada)', 'Feijoada à Transmontana', 'Stewed gizzards', 'Duck rice (arroz de pato)', 'Francesinha', 'Caldo Verde', 'Vegetable cream soup', 'Bifanas à Portuguesa'],
  },
  {
    img: '/images/rissois.jpg', name: 'Pastry & Snacks',
    items: ['Rissóis — Full Range', 'Croquetes', 'Pataniscas de Bacalhau', 'Breaded fillets', 'Fish fingers', 'Pastel de nata', 'Portuguese pastry range'],
  },
  {
    img: '/images/frozenvegs.jpeg', name: 'Vegetables & Bread',
    items: ['Frozen vegetable range', 'Portuguese bread', 'Broa de milho (cornbread)', 'Tinned & ambient foods'],
  },
]

function CatGrid({ items }: { items: typeof meatCategories }) {
  return (
    <div className="cat-grid-supplier">
      {items.map((c) => (
        <div key={c.name} className="cat-card">
          <Image src={c.img} alt={c.name} width={400} height={180} style={{ width: '100%', height: 180, objectFit: 'cover', filter: 'brightness(0.82) saturate(1.1)' }} />
          <div className="cat-body">
            <div className="cat-name">{c.name}</div>
            <div className="cat-items">
              {c.items.map((i) => <span key={i}>{i}</span>)}
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}

export default function FrozenPage() {
  return (
    <>
      <PageHero
        label="Frozen & Foodservice"
        title="Portuguese Frozen"
        titleEm="Foods"
        desc="Portugal's trusted frozen food wholesaler since 1992 — meats, fish, charcuterie, dairy, ready meals, pastry and more. HACCP certified. Multiple PME Líder award winner. A complete supply solution for Irish HORECA, retail and foodservice buyers."
      />

      <section className="supplier-section" id="macrofrio">
        <div className="supplier-header">
          <div>
            <span className="section-label">Supplier · Tarouca, Viseu, Portugal · Est. 1992</span>
            <h2 className="section-title"><em>Macro-Frio</em></h2>
            <p className="section-desc">
              Macro-Frio S.A. is a Portuguese company dedicated to the production and commercialisation of food products. Founded in 1992 in Tarouca, Viseu — their offering spans meats, fish, charcuterie, dairy, pre-cooked ready meals, pastry, vegetables and ambient goods, making them a one-stop Portuguese food partner for HORECA and retail.
            </p>
            <div className="stat-row">
              <div className="stat-item"><div className="stat-num">1992</div><div className="stat-lbl">Est. Tarouca</div></div>
              <div className="stat-item"><div className="stat-num">5+</div><div className="stat-lbl">Product Categories</div></div>
              <div className="stat-item"><div className="stat-num">PME</div><div className="stat-lbl">Líder Award</div></div>
            </div>
            <div className="supplier-meta">
              <span className="cert-badge">HACCP</span>
              <span className="cert-badge">PME Líder</span>
              <span className="cert-badge">Fresh & Frozen</span>
              <span className="cert-badge">HORECA</span>
              <span className="cert-badge">Retail</span>
              <span className="cert-badge">International Export</span>
            </div>
            <a href="https://www.macro-frio.pt" target="_blank" rel="noopener noreferrer" className="btn-primary" style={{ marginTop: '1rem', display: 'inline-block' }}>
              Visit Macro-Frio
            </a>
          </div>
          <Image src="/images/poultry.jpeg" alt="Macro-Frio Portuguese food" width={600} height={340} style={{ width: '100%', height: 340, objectFit: 'cover', filter: 'brightness(0.85) saturate(1.1)', border: '2px solid var(--border)' }} />
        </div>

        <div className="range-title">Meats</div>
        <CatGrid items={meatCategories} />

        <Image src="/images/beef.jpeg" alt="Portuguese food spread" width={1600} height={300} className="fullwidth-img" />

        <div className="range-title">Fish &amp; Seafood</div>
        <CatGrid items={fishCategories} />

        <div className="range-title">Charcuterie &amp; Dairy</div>
        <CatGrid items={charcuterieCategories} />

        <div className="range-title">Pre-Cooked, Pastry &amp; Vegetables</div>
        <CatGrid items={readyMealCategories} />
      </section>
    </>
  )
}

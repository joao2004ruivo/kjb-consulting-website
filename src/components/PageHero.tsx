interface PageHeroProps {
  label: string
  title: string
  titleEm?: string
  desc: string
}

export default function PageHero({ label, title, titleEm, desc }: PageHeroProps) {
  return (
    <div className="page-hero">
      <div className="page-hero-bg" />
      <div className="page-hero-grid" />
      <div style={{ position: 'relative', zIndex: 1 }}>
        <span className="section-label">{label}</span>
        <h1 className="section-title">
          {title}
          {titleEm && <><br /><em>{titleEm}</em></>}
        </h1>
        <p className="section-desc">{desc}</p>
      </div>
    </div>
  )
}

export default function Hero() {
  return (
    <section className="hero" id="top">
      <video
        className="hero__video"
        src="/showreel.mp4"
        poster="/showreel-poster.jpg"
        autoPlay
        muted
        loop
        playsInline
      />
      <div className="hero__overlay" />

      <div className="container hero__content">
        <p className="kicker">Шоу-балет · корпоративы · выступления</p>
        <h1 className="hero__title">Chiks</h1>
        <p className="hero__lead">
          Профессиональный шоу-балет из Санкт-Петербурга. Яркие постановки,
          продуманные костюмы и живая энергия на вашем событии.
        </p>
        <div className="hero__actions">
          <a href="#price" className="btn">Смотреть прайс</a>
          <a href="#video" className="btn btn--ghost">Видео выступлений</a>
        </div>
        <p className="hero__note">Дуэты, трио и ансамбль до 7 танцовщиц</p>
      </div>

      <a href="#formats" className="hero__scroll" aria-label="Листать вниз" />
    </section>
  )
}

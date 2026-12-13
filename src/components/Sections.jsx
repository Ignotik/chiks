import { useEffect, useRef, useState } from "react";
import { FORMATS, PRICES, DANCERS, CLIPS, FULL_VIDEO_URL } from "../data";

function SectionHead({ kicker, title, text }) {
  return (
    <div className="section-head">
      {kicker && <p className="kicker">{kicker}</p>}
      <h2 className="section-title">{title}</h2>
      {text && <p className="section-text">{text}</p>}
    </div>
  );
}

export function Formats() {
  return (
    <section className="section" id="formats">
      <div className="container">
        <SectionHead kicker="Форматы" title="Выберите формат выступления" />
        <div className="formats">
          {FORMATS.map((f) => (
            <article
              key={f.title}
              className={`card format ${f.accent ? "format--accent" : ""}`}
            >
              <h3 className="format__title">{f.title}</h3>
              <p className="format__text">{f.text}</p>
              <div className="format__price">{f.price}</div>
              <a href="#contacts" className="btn btn--small btn--ghost">
                Забронировать
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Price() {
  return (
    <section className="section section--alt" id="price">
      <div className="container">
        <SectionHead
          kicker="Прайс"
          title="Фиксированные цены"
          text="Стоимость выступления на площадке. Репетиции, костюмы и постановка уже включены."
        />
        <div className="price-list">
          {PRICES.map((p) => (
            <div key={p.name} className="price-row">
              <div>
                <div className="price-row__name">{p.name}</div>
                <div className="price-row__note">{p.note}</div>
              </div>
              <div className="price-row__dots" />
              <div className="price-row__price">{p.price}</div>
              <a href="#contacts" className="btn btn--small">
                Заказать
              </a>
            </div>
          ))}
        </div>
        <p className="footnote">
          Цены указаны для выступлений в пределах города. Выезд в другие города,
          срочные даты и выступления после полуночи рассчитываются отдельно.
        </p>
      </div>
    </section>
  );
}

export function Dancers() {
  return (
    <section className="section" id="dancers">
      <div className="container">
        <SectionHead kicker="Состав" title="Наши танцовщицы" />
        <div className="dancers">
          {DANCERS.map((d) => (
            <figure key={d.name} className="dancer">
              <div className="dancer__photo">
                <img src={d.img} alt={d.name} loading="lazy" />
              </div>
              <figcaption>
                <div className="dancer__name">{d.name}</div>
                <div className="dancer__role">{d.role}</div>
              </figcaption>
            </figure>
          ))}
        </div>
        <div className="center">
          <a href="#contacts" className="btn">
            Собрать состав
          </a>
        </div>
      </div>
    </section>
  );
}

export function Videos() {
  const videoRef = useRef(null);
  const playerRef = useRef(null);
  const soundRef = useRef(false); // включать ли звук (после нажатия на карточку)
  const [current, setCurrent] = useState(CLIPS[0]);
  const [vertical, setVertical] = useState(false);

  const selectClip = (clip) => {
    soundRef.current = true;
    setCurrent(clip);
    playerRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  // при смене ролика — сразу загружаем и запускаем его
  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    v.load();
    v.muted = !soundRef.current;
    v.play().catch(() => {
      // если браузер не дал включить звук — запускаем без звука
      v.muted = true;
      v.play().catch(() => {});
    });
  }, [current]);

  return (
    <section className="section section--alt" id="video">
      <div className="container">
        <SectionHead
          kicker="Шоурил"
          title="Видео выступлений"
          text="Нажмите на номер, чтобы посмотреть превью. Полную запись отправим после заявки."
        />

        <div
          className={`player ${vertical ? "player--vertical" : ""}`}
          ref={playerRef}
        >
          <video
            ref={videoRef}
            src={current.video}
            autoPlay
            muted
            loop
            playsInline
            controls
            preload="auto"
            onLoadedMetadata={(e) =>
              setVertical(
                e.currentTarget.videoHeight > e.currentTarget.videoWidth,
              )
            }
          />
          <div className="player__caption">
            <span>{current.title}</span>
            <span className="player__caption-meta">{current.lineup}</span>
          </div>
        </div>

        <div className="clips">
          {CLIPS.map((c) => (
            <button
              key={c.id}
              type="button"
              className={`clip ${c.id === current.id ? "clip--active" : ""}`}
              onClick={() => selectClip(c)}
            >
              <div className="clip__img">
                <img src={c.img} alt={c.title} loading="lazy" />
                <span className="clip__badge">{c.duration}</span>
              </div>
              <div className="clip__title">{c.title}</div>
              <div className="clip__meta">{c.lineup}</div>
            </button>
          ))}
        </div>

        <div className="center">
          <a
            href={FULL_VIDEO_URL}
            className="btn btn--ghost"
            target="_blank"
            rel="noreferrer"
          >
            Полное видео
          </a>
        </div>
      </div>
    </section>
  );
}

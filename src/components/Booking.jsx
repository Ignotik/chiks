import { useState } from "react";
import { CONTACTS, FORMAT_OPTIONS, NAV } from "../data";

const EMPTY = {
  name: "",
  phone: "",
  format: FORMAT_OPTIONS[0],
  date: "",
  comment: "",
  agree: true,
};

const WEB3FORMS_KEY = "5f62b405-7e78-4d64-940e-df520aecd78b";

export function Booking() {
  const [form, setForm] = useState(EMPTY);
  const [status, setStatus] = useState("idle"); // idle | loading | ok | error

  const set = (key) => (e) =>
    setForm((f) => ({
      ...f,
      [key]: e.target.type === "checkbox" ? e.target.checked : e.target.value,
    }));

  const submit = async (e) => {
    e.preventDefault();
    setStatus("loading");
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          subject: `Новая заявка на шоу Chiks — ${form.format}`,
          from_name: "Сайт Chiks",
          Имя: form.name,
          Телефон: form.phone,
          Формат: form.format,
          "Дата мероприятия": form.date || "—",
          Комментарий: form.comment || "—",
        }),
      });
      const data = await res.json();
      if (!data.success) throw new Error(data.message);
      setStatus("ok");
      setForm(EMPTY);
    } catch {
      setStatus("error");
    }
  };

  return (
    <section className="section" id="contacts">
      <div className="container booking">
        <div className="booking__info">
          <p className="kicker">Заявка</p>
          <h2 className="section-title">Заказать шоу</h2>
          <p className="section-text">
            Оставьте контакты — подберём формат и состав под ваше событие и
            пришлём полное видео.
          </p>
          <ul className="contacts">
            <li>
              <span>Телефон</span>
              <a href={CONTACTS.phoneHref}>{CONTACTS.phone}</a>
            </li>
            <li>
              <span>Почта</span>
              <a href={`mailto:${CONTACTS.email}`}>{CONTACTS.email}</a>
            </li>
            <li>
              <span>Город</span>
              {CONTACTS.city}
            </li>
          </ul>
        </div>

        <form className="card form" onSubmit={submit}>
          <label>
            Имя
            <input
              required
              value={form.name}
              onChange={set("name")}
              placeholder="Как к вам обращаться"
            />
          </label>
          <label>
            Телефон
            <input
              required
              type="tel"
              value={form.phone}
              onChange={set("phone")}
              placeholder="+7 (___) ___-__-__"
            />
          </label>
          <div className="form__row">
            <label>
              Формат
              <select value={form.format} onChange={set("format")}>
                {FORMAT_OPTIONS.map((o) => (
                  <option key={o}>{o}</option>
                ))}
              </select>
            </label>
            <label>
              Дата мероприятия
              <input type="date" value={form.date} onChange={set("date")} />
            </label>
          </div>
          <label>
            Комментарий
            <textarea
              rows="3"
              value={form.comment}
              onChange={set("comment")}
              placeholder="Площадка, количество гостей, пожелания"
            />
          </label>
          <label className="form__check">
            <input
              type="checkbox"
              checked={form.agree}
              onChange={set("agree")}
              required
            />
            Согласен(на) на обработку персональных данных
          </label>
          <button
            className="btn btn--wide"
            type="submit"
            disabled={status === "loading"}
          >
            {status === "loading" ? "Отправляем…" : "Отправить заявку"}
          </button>
          {status === "ok" && (
            <p className="form__ok">
              Спасибо! Заявка отправлена, мы свяжемся с вами в ближайшее время.
            </p>
          )}
          {status === "error" && (
            <p className="form__ok form__err">
              Не удалось отправить. Позвоните нам:{" "}
              <a href={CONTACTS.phoneHref}>{CONTACTS.phone}</a>
            </p>
          )}
        </form>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <a href="#top" className="logo">
          Chiks
        </a>
        <nav className="footer__nav">
          {NAV.map((n) => (
            <a key={n.href} href={n.href}>
              {n.label}
            </a>
          ))}
        </nav>
        <p className="footer__copy">© 2025 Chiks</p>
      </div>
    </footer>
  );
}

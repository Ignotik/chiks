import { useState } from 'react'
import { CONTACTS, FORMAT_OPTIONS, NAV } from '../data'

const EMPTY = { name: '', phone: '', format: FORMAT_OPTIONS[0], date: '', comment: '', agree: true }

export function Booking() {
  const [form, setForm] = useState(EMPTY)
  const [sent, setSent] = useState(false)

  const set = (key) => (e) =>
    setForm((f) => ({ ...f, [key]: e.target.type === 'checkbox' ? e.target.checked : e.target.value }))

  const submit = (e) => {
    e.preventDefault()
    // Здесь можно отправить данные на свой бэкенд / в Telegram-бота.
    // Пока заявка открывается письмом на почту.
    const body = [
      `Имя: ${form.name}`,
      `Телефон: ${form.phone}`,
      `Формат: ${form.format}`,
      `Дата: ${form.date || '—'}`,
      `Комментарий: ${form.comment || '—'}`,
    ].join('\n')
    window.location.href = `mailto:${CONTACTS.email}?subject=${encodeURIComponent('Заявка на шоу Chiks')}&body=${encodeURIComponent(body)}`
    setSent(true)
    setForm(EMPTY)
  }

  return (
    <section className="section" id="contacts">
      <div className="container booking">
        <div className="booking__info">
          <p className="kicker">Заявка</p>
          <h2 className="section-title">Заказать шоу</h2>
          <p className="section-text">
            Оставьте контакты — подберём формат и состав под ваше событие и пришлём полное видео.
          </p>
          <ul className="contacts">
            <li><span>Телефон</span><a href={CONTACTS.phoneHref}>{CONTACTS.phone}</a></li>
            <li><span>Почта</span><a href={`mailto:${CONTACTS.email}`}>{CONTACTS.email}</a></li>
            <li><span>Город</span>{CONTACTS.city}</li>
          </ul>
        </div>

        <form className="card form" onSubmit={submit}>
          <label>
            Имя
            <input required value={form.name} onChange={set('name')} placeholder="Как к вам обращаться" />
          </label>
          <label>
            Телефон
            <input required type="tel" value={form.phone} onChange={set('phone')} placeholder="+7 (___) ___-__-__" />
          </label>
          <div className="form__row">
            <label>
              Формат
              <select value={form.format} onChange={set('format')}>
                {FORMAT_OPTIONS.map((o) => <option key={o}>{o}</option>)}
              </select>
            </label>
            <label>
              Дата мероприятия
              <input type="date" value={form.date} onChange={set('date')} />
            </label>
          </div>
          <label>
            Комментарий
            <textarea rows="3" value={form.comment} onChange={set('comment')} placeholder="Площадка, количество гостей, пожелания" />
          </label>
          <label className="form__check">
            <input type="checkbox" checked={form.agree} onChange={set('agree')} required />
            Согласен(на) на обработку персональных данных
          </label>
          <button className="btn btn--wide" type="submit">Отправить заявку</button>
          {sent && <p className="form__ok">Спасибо! Мы свяжемся с вами в ближайшее время.</p>}
        </form>
      </div>
    </section>
  )
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <a href="#top" className="logo">Chiks</a>
        <nav className="footer__nav">
          {NAV.map((n) => <a key={n.href} href={n.href}>{n.label}</a>)}
        </nav>
        <p className="footer__copy">© 2025 Chiks</p>
      </div>
    </footer>
  )
}

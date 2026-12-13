const CDN = "https://static.tildacdn.ink";

export const CONTACTS = {
  phone: "+7 (953) 344 20 48",
  phoneHref: "tel:+79533442048",
  email: "irealywanti@gmail.com",
  city: "Санкт-Петербург, выезд по всей России",
};

export const FULL_VIDEO_URL = "https://disk.yandex.ru/i/_vYRsz2iVITp7w";

export const NAV = [
  { href: "#price", label: "Прайс" },
  { href: "#dancers", label: "Танцовщицы" },
  { href: "#video", label: "Видео" },
  { href: "#contacts", label: "Контакты" },
];

export const FORMATS = [
  {
    title: "Соло / Дуэт",
    price: "15 000 ₽",
    text: "1–2 танцовщицы, 3–5 минут. Подходит для открытия вечера или яркого тизера.",
  },
  {
    title: "Трио",
    price: "20 000 ₽",
    text: "3 танцовщицы, 5–7 минут. Для камерных мероприятий.",
  },
  {
    title: "Ансамбль",
    price: "30 000 ₽",
    text: "7 танцовщиц, 5–7 минут. Полноценное танцевальное шоу.",
    accent: true,
  },
  {
    title: "Вечерняя программа",
    price: "от 70 000 ₽",
    text: "2–3 номера, интерактив с гостями и ведущий.",
  },
];

export const PRICES = [
  { name: "Соло", note: "1 танцовщица", price: "10 000 ₽" },
  { name: "Дуэт", note: "2 танцовщицы", price: "15 000 ₽" },
  { name: "Трио", note: "3 танцовщицы", price: "20 000 ₽" },
  {
    name: "Ансамбль",
    note: "7 танцовщиц, 8–10 минут",
    price: "30 000 ₽",
  },
  {
    name: "Вечерняя программа",
    note: "2–3 номера + интерактив",
    price: "от 70 000 ₽",
  },
  {
    name: "Индивидуальная постановка",
    note: "номер под ваше событие",
    price: "от 100 000 ₽",
  },
];

export const DANCERS = [
  {
    name: "Валерия",
    role: "Солистка · народный танец",
    img: `${CDN}/tila3739-6665-4665-b364-623830383130/c1WaL77usIC53jNkRIDc.jpg`,
  },
  {
    name: "Карина",
    role: "Дуэты · high heels",
    img: `${CDN}/tila6639-3133-4634-b262-323235653730/wv7rF0isOuGWgTrldX01.jpg`,
  },
  {
    name: "Анна",
    role: "Дуэты · jazz funk",
    img: `${CDN}/tila3333-3839-4632-b861-653638383330/lLy0AmFzD89y1VTQu2Pd.jpg`,
  },
  {
    name: "Полина",
    role: "Ансамбль · джаз-модерн",
    img: `${CDN}/tila3332-3537-4636-a131-393263346435/aEirK3YOIjquWvvq7qPa.jpg`,
  },
  {
    name: "Олеся",
    role: "Ансамбль · современная хореография",
    img: `${CDN}/tila3864-3739-4061-a336-336662646135/RLyNVE86Ow_yVeRnH7yk.jpg`,
  },
  {
    name: "Кристина",
    role: "Ансамбль · contemporary",
    img: `${CDN}/tila6131-3264-4335-b439-376131386161/2QIUHF4na2kfVhqN_XwC.jpg`,
  },
  {
    name: "Елизавета",
    role: "Ансамбль · эстрадный танец",
    img: `/liza.jpg`,
  },
];

export const CLIPS = [
  {
    id: "kiss",
    title: "Kiss",
    duration: "3 мин",
    lineup: "Ансамбль · 7",
    img: `${CDN}/tila6234-6663-4130-b166-353965313462/Hklj0wNok49dca9pv55Q.jpg`,
    video: "/showreel.mp4",
    poster: "/showreel-poster.jpg",
  },
  {
    id: "vyuga",
    title: "Вьюга",
    duration: "3 мин",
    lineup: "Ансамбль · 7",
    img: `${CDN}/tila3039-6334-4734-b462-623265653232/Be0nhIUFxO6CEDmS_PYu.jpg`,
    video: "/vyuga.mp4",
    poster: "/vyuga.jpg",
  },
  {
    id: "predprinimatel",
    title: "Предприниматель",
    duration: "3 мин",
    lineup: "Ансамбль · 7",
    img: `${CDN}/tila6632-3431-4431-a464-313236633366/hJI_UqBUgxmk_6IqQFix.jpg`,
    video: "/predprinimatel.mp4",
    poster: "/predprinimatel.jpg",
  },
  {
    id: "money",
    title: "Money",
    duration: "3 мин",
    lineup: "Трио · 3",
    img: `${CDN}/tila3366-6338-4462-a332-316232336332/D7z2Bx5vTsfkGub8uHUW.jpg`,
    video: "/money.mp4",
    poster: "/money.jpg",
  },
  {
    id: "spektakl",
    title: "Спектакль окончен",
    duration: "2 мин",
    lineup: "Дуэт · 2",
    img: `${CDN}/tila6165-3333-4137-a432-666562363036/skCwmFYDtNPgYHVvody0.jpg`,
    video: "/spektakl.mp4",
    poster: "/spektakl.jpg",
  },
];

export const FORMAT_OPTIONS = [
  "Соло",
  "Дуэт",
  "Трио",
  "Ансамбль",
  "Вечерняя программа",
  "Другое",
];

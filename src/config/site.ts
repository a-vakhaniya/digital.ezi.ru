// Единое место для данных сайта: название, контакты, меню.
// Меняете здесь — обновляется шапка, подвал, SEO-разметка на всех страницах.

export const SITE = {
  name: "digital.ezi",
  url: "https://digital.ezi.ru",
  locale: "ru_RU",
  defaultTitle: "digital.ezi — готовые ИИ-решения для бизнеса и экспертов",
  defaultDescription:
    "Студия digital.ezi: готовые ИИ-решения под ваши процессы — помощник по документам компании, автоматизация заявок, интеграции. Пилот — от нескольких дней.",
  legalName: "ИП Вахания Александр Петрович",
  inn: "504410052123",
  email: "digital.ezi.ru@gmail.com",
  phone: "+79266636641",
  phoneDisplay: "+7 926 663-66-41",
  whatsapp: "https://wa.me/79266636641",
  telegram: "https://t.me/avakhaniya",
};

// Пункт меню: либо якорь на главной (anchor), либо ссылка на страницу (href).
export type NavItem = { label: string; anchor?: string; href?: string };

export const NAV: NavItem[] = [
  { label: "Готовые решения", href: "/solutions/" },
  { label: "Услуги", anchor: "services" },
  { label: "Кейсы", anchor: "portfolio" },
  { label: "Контакты", anchor: "contact" },
];

// Единое место для данных сайта: название, контакты, меню.
// Меняете здесь — обновляется шапка, подвал, SEO-разметка на всех страницах.

export const SITE = {
  name: "digital.ezi",
  url: "https://digital.ezi.ru",
  locale: "ru_RU",
  defaultTitle: "digital.ezi — ИИ и автоматизация для бизнеса",
  defaultDescription:
    "Студия digital.ezi: находим узкие места в процессах и выстраиваем порядок через ИИ и автоматизацию. Готовые решения, внедрение и поддержка.",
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
  { label: "Кейсы", anchor: "portfolio" },
  { label: "Для кого", anchor: "for-who" },
  { label: "Контакты", anchor: "contact" },
];

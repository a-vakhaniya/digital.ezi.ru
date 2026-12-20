// Коллекции контента. Каждое готовое решение — один файл в src/content/solutions/.
// Схема проверяет файл при сборке: пропущенное поле или ошибка — сборка остановится с понятным сообщением.
import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const step = z.object({ title: z.string(), text: z.string() });
/** Карточка с необязательными значком, крупной ценой и выделением (для «Что вы получаете» и «Сколько стоит»). */
const featureItem = step.extend({
  icon: z.enum(["book", "card", "spark"]).optional(),
  price: z.string().optional(),
  featured: z.boolean().optional(),
});

const table = z.object({
  title: z.string(),
  lead: z.string().optional(),
  headers: z.array(z.string()),
  rows: z.array(z.array(z.string())),
  /** Номер колонки (с 0), которую подсветить, например «наше решение». */
  highlightColumn: z.number().optional(),
  note: z.string().optional(),
});

const solutions = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/solutions" }),
  schema: ({ image }) =>
    z.object({
      /** Короткое название: карточка в списке, хлебные крошки. */
      title: z.string(),
      /** Заголовок для поисковиков, если нужен отличный от title. */
      seoTitle: z.string().optional(),
      /** Описание для поисковиков и превью ссылок: 120–160 символов. */
      description: z.string().min(80).max(200),
      /** Текст карточки в списке решений. */
      summary: z.string(),
      /** Порядок в списке: меньше — выше. */
      order: z.number().default(100),
      /** Черновик: виден только локально, на сайт не публикуется. */
      draft: z.boolean().default(false),
      accent: z.enum(["mint", "terracotta", "lavender", "sand"]).default("mint"),
      /** Обложка: первый экран, карточка, превью ссылки. */
      cover: image().optional(),
      coverAlt: z.string().optional(),

      hero: z.object({
        eyebrow: z.string(),
        title: z.string(),
        lead: z.string(),
        note: z.string().optional(),
        primaryCta: z.string().default("Обсудить пилот"),
        secondaryCta: z.object({ label: z.string(), href: z.string() }).optional(),
        ctaNote: z.string().optional(),
        /** Тихая ссылка под кнопками, например для IT-специалистов на блок «под капотом». */
        techLink: z.object({ label: z.string(), href: z.string() }).optional(),
        /** Короткие плашки под подзаголовком. */
        chips: z.array(z.string()).optional(),
        /** Вместо снимка показать макет телефона кодом (карточка выдуманного клиента эксперта). */
        mock: z.boolean().default(false),
        /** Фоновая иллюстрация под макетом телефона (ниша в центре под телефон). */
        mockBg: image().optional(),
        /** Картинка первого экрана, если нужна другая, чем обложка (cover идёт в карточки и превью ссылок). full — полный снимок для увеличения. */
        image: z
          .object({ src: image(), full: image().optional(), alt: z.string(), /** Снимок с телефона: показать в рамке телефона. */ phone: z.boolean().default(false) })
          .optional(),
      }),
      pains: z
        .object({
          title: z.string(),
          saysLabel: z.string().default("Руководитель говорит"),
          doesLabel: z.string().default("Мы делаем"),
          pairs: z.array(z.object({ says: z.string(), does: z.string() })),
          /** Итог блока: наше предложение одной фразой (УТП). */
          conclusion: z.string().optional(),
        })
        .optional(),
      /** «Что вы получаете»: карточки сразу после блока болей. */
      gets: z.object({ title: z.string(), lead: z.string().optional(), items: z.array(featureItem), note: z.string().optional() }).optional(),
      how: z
        .object({
          id: z.string().default("how"),
          title: z.string(),
          steps: z.array(step),
          /** Шаги без белых карточек: крупные номера и линия сверху. */
          flat: z.boolean().default(false),
          callout: z.string().optional(),
          /** Скриншоты рядом с плашкой, например экраны телефона. */
          images: z.array(z.object({ src: image(), alt: z.string(), caption: z.string().optional() })).optional(),
        })
        .optional(),
      /** Пример «было → стало»: голосовое/заметка и запись в карточке. */
      beforeAfter: z
        .object({
          title: z.string(),
          lead: z.string().optional(),
          before: z.object({ label: z.string(), text: z.string() }),
          after: z.object({ label: z.string(), rows: z.array(z.object({ label: z.string(), text: z.string() })) }),
          note: z.string().optional(),
        })
        .optional(),
      /** Тонкая полоса-доказательство со ссылкой, например на кейс. */
      proof: z.object({ text: z.string(), label: z.string(), href: z.string() }).optional(),
      /** Границы и данные: схема из узлов (первый — «у вас», последний — решение человека) и пояснения. */
      boundaries: z
        .object({
          title: z.string(),
          lead: z.string().optional(),
          nodes: z.array(step),
          /** Подпись пунктирной рамки вокруг средних узлов (всё, кроме первого и последнего). */
          frameLabel: z.string().optional(),
          points: z.array(z.string()),
        })
        .optional(),
      /** Польза для бизнеса: карточки с главными преимуществами. */
      benefits: z.object({ title: z.string(), lead: z.string().optional(), items: z.array(step) }).optional(),
      /** Карточки без номеров: «Не только документы», «Под ваш бизнес» и т. п. */
      models: z.object({ title: z.string(), lead: z.string().optional(), items: z.array(step), note: z.string().optional() }).optional(),
      /** Блок «Сколько стоит»: карточки с ориентирами цены и примечание. */
      pricing: z
        .object({
          title: z.string(),
          lead: z.string().optional(),
          items: z.array(featureItem),
          note: z.string().optional(),
          /** Короткий список «что можно добавить к базе» под карточками. */
          extras: z.object({ title: z.string(), items: z.array(step) }).optional(),
        })
        .optional(),
      /** Промежуточный призыв после диалогов: строка и кнопка к форме. */
      midCta: z.object({ text: z.string(), button: z.string().default("Обсудить пилот") }).optional(),
      /** Частые вопросы: раскрывающиеся ответы. */
      faq: z.object({ title: z.string(), items: z.array(z.object({ q: z.string(), a: z.string() })) }).optional(),
      fits: z
        .object({
          title: z.string(),
          lead: z.string().optional(),
          items: z.array(step),
          note: z.string().optional(),
          /** Ссылка под карточками: «Это решение для одного специалиста… смотрите …». */
          link: z.object({ text: z.string(), label: z.string(), href: z.string() }).optional(),
        })
        .optional(),
      examples: z
        .object({
          title: z.string(),
          lead: z.string().optional(),
          items: z.array(
            z.object({
              title: z.string(),
              question: z.string(),
              answer: z.string().optional(),
              answers: z.array(z.object({ who: z.string(), text: z.string() })).optional(),
              sources: z.string().optional(),
              value: z.string(),
              /** Скриншоты к диалогу: по клику открываются в полном размере (full — если превью обрезано). При 2+ картинках — ряд под текстом. */
              images: z
                .array(z.object({ src: image(), full: image().optional(), alt: z.string(), caption: z.string().optional() }))
                .optional(),
            }),
          ),
          insight: z
            .object({ title: z.string(), points: z.array(z.string()), conclusion: z.string().optional() })
            .optional(),
        })
        .optional(),
      tables: z.array(table).default([]),
      process: z.object({ title: z.string(), steps: z.array(step), note: z.string().optional(), flat: z.boolean().default(false) }).optional(),
      limits: z.object({ title: z.string(), points: z.array(z.string()) }).optional(),
      tech: z
        .object({ title: z.string(), points: z.array(z.object({ label: z.string(), text: z.string() })) })
        .optional(),
      cta: z.object({
        title: z.string(),
        text: z.string(),
        formTitle: z.string().default("Обсудить пилот"),
        /** Кто делает: пара строк от автора рядом с формой. */
        author: z.string().optional(),
      }),
    }),
});

export const collections = { solutions };

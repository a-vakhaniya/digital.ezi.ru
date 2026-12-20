// Коллекции контента. Каждое готовое решение — один файл в src/content/solutions/.
// Схема проверяет файл при сборке: пропущенное поле или ошибка — сборка остановится с понятным сообщением.
import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const step = z.object({ title: z.string(), text: z.string() });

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
      }),
      pains: z
        .object({
          title: z.string(),
          saysLabel: z.string().default("Руководитель говорит"),
          doesLabel: z.string().default("Мы делаем"),
          pairs: z.array(z.object({ says: z.string(), does: z.string() })),
        })
        .optional(),
      how: z
        .object({
          id: z.string().default("how"),
          title: z.string(),
          steps: z.array(step),
          callout: z.string().optional(),
          image: image().optional(),
          imageAlt: z.string().optional(),
        })
        .optional(),
      /** Польза для бизнеса: карточки с главными преимуществами. */
      benefits: z.object({ title: z.string(), lead: z.string().optional(), items: z.array(step) }).optional(),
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
              /** Скриншоты к диалогу: по клику открываются в полном размере. */
              images: z.array(z.object({ src: image(), alt: z.string() })).optional(),
            }),
          ),
          insight: z
            .object({ title: z.string(), points: z.array(z.string()), conclusion: z.string().optional() })
            .optional(),
        })
        .optional(),
      tables: z.array(table).default([]),
      process: z.object({ title: z.string(), steps: z.array(step) }).optional(),
      limits: z.object({ title: z.string(), points: z.array(z.string()) }).optional(),
      tech: z
        .object({ title: z.string(), points: z.array(z.object({ label: z.string(), text: z.string() })) })
        .optional(),
      cta: z.object({
        title: z.string(),
        text: z.string(),
        formTitle: z.string().default("Обсудить пилот"),
      }),
    }),
});

export const collections = { solutions };

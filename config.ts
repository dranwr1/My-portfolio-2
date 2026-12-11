import { defineCollection, z } from 'astro:content';

const siteConfig = defineCollection({
  type: 'data',
  schema: z.object({
    name: z.string(),
    title: z.string(),
    tagline: z.string(),
    bio: z.string(),
    email: z.string().email(),
    phone: z.string().optional(),
    whatsapp: z.string().optional(),
    location: z.string().optional(),
    avatar: z.string().optional(),

    seo: z.object({
      title: z.string(),
      description: z.string(),
      ogImage: z.string().optional(),
      twitterHandle: z.string().optional(),
    }),

    social: z.array(
      z.object({
        label: z.string(),
        href: z.string(),
        icon: z.string(),
        ariaLabel: z.string().optional(),
      })
    ),

    nav: z.array(
      z.object({
        label: z.string(),
        href: z.string(),
      })
    ),

    skills: z.array(
      z.object({
        category: z.string(),
        items: z.array(
          z.object({
            name: z.string(),
            icon: z.string().optional(),
            proficiency: z.number().min(1).max(5).optional(),
          })
        ),
      })
    ),

    theme: z
      .object({
        primaryHue: z.number().min(0).max(360).optional(),
        darkModeDefault: z.boolean().default(true),
      })
      .optional(),
  }),
});

const projects = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    tagline: z.string(),
    heroImage: z.string(),
    images: z.array(z.string()).optional(),

    status: z.enum(['live', 'wip', 'archived', 'private']).default('live'),
    featured: z.boolean().default(false),
    draft: z.boolean().default(false),
    startDate: z.string().optional(),
    endDate: z.string().optional(),

    tech: z.array(z.string()),
    role: z.string().optional(),

    links: z
      .object({
        live: z.string().url().optional(),
        repo: z.string().url().optional(),
        caseStudy: z.string().url().optional(),
      })
      .default({}),

    seo: z
      .object({
        title: z.string().optional(),
        description: z.string().optional(),
      })
      .optional(),
  }),
});

export const collections = { siteConfig, projects };

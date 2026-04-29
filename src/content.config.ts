import { defineCollection } from 'astro:content';
import { z } from 'astro/zod'
import { glob } from 'astro/loaders';

const navLink = z.object({
  key: z.string(),
  label: z.string(),
  href: z.string(),
});

const footerLink = z.object({ label: z.string(), href: z.string() });

const site = defineCollection({
  loader: glob({ pattern: 'site.yaml', base: 'src/content' }),
  schema: z.object({
    brand: z.object({
      name: z.string(),
      fullName: z.string(),
      tagline: z.string(),
      defaultTitle: z.string(),
    }),
    organization: z.object({
      legalName: z.string(),
      url: z.string().url(),
      logo: z.string(),
      email: z.string().email(),
      telephone: z.string().optional(),
      foundingDate: z.string().optional(),
      address: z.object({
        streetAddress: z.string(),
        addressLocality: z.string(),
        addressRegion: z.string(),
        postalCode: z.string(),
        addressCountry: z.string(),
      }),
      geo: z.object({
        latitude: z.number(),
        longitude: z.number(),
      }),
      areaServed: z.array(z.string()),
      knowsAbout: z.array(z.string()),
      sameAs: z.array(z.string().url()),
    }),
    nav: z.object({
      links: z.array(navLink),
      cta: z.object({ label: z.string(), href: z.string() }),
    }),
    footer: z.object({
      brand: z.object({
        title: z.string(),
        description: z.string(),
        coords: z.string(),
      }),
      columns: z.array(
        z.object({
          title: z.string(),
          links: z.array(footerLink),
        })
      ),
      contact: z.object({
        title: z.string(),
        lines: z.array(z.string()),
        cta: footerLink,
      }),
      bottom: z.object({
        copyright: z.string(),
        rights: z.string(),
      }),
    }),
  }),
});

const home = defineCollection({
  loader: glob({ pattern: 'home.yaml', base: 'src/content/pages' }),
  schema: z.object({
    title: z.string(),
    hero: z.object({
      eyebrow: z.string(),
      headingTop: z.string(),
      headingBottom: z.string(),
      lead: z.string(),
      ctaPrimary: z.object({ label: z.string(), href: z.string() }),
      ctaSecondary: z.object({ label: z.string(), href: z.string() }),
      stats: z.array(z.object({ num: z.string(), label: z.string() })),
    }),
    pipelineSection: z.object({
      eyebrow: z.string(),
      headingTop: z.string(),
      headingBottom: z.string(),
      description: z.string(),
      steps: z.array(z.string()),
    }),
    capabilitiesSection: z.object({
      eyebrow: z.string(),
      headingTop: z.string(),
      headingBottom: z.string(),
      description: z.string(),
      items: z.array(
        z.object({
          title: z.string(),
          items: z.array(z.string()),
        })
      ),
    }),
    whySection: z.object({
      eyebrow: z.string(),
      headingTop: z.string(),
      headingBottom: z.string(),
      description: z.string(),
      items: z.array(z.string()),
    }),
    internationalSection: z.object({
      eyebrow: z.string(),
      headingTop: z.string(),
      headingBottom: z.string().optional(),
      description: z.string(),
      items: z.array(
        z.object({
          title: z.string(),
          items: z.array(z.string()),
        })
      ),
    }),
    deliverySection: z.object({
      eyebrow: z.string(),
      headingTop: z.string(),
      headingBottom: z.string().optional(),
      description: z.string(),
      steps: z.array(z.string()),
    }),
    partnershipSection: z.object({
      eyebrow: z.string(),
      headingTop: z.string(),
      headingBottom: z.string().optional(),
      description: z.string(),
    }),
    ctaSection: z.object({
      eyebrow: z.string(),
      headingTop: z.string(),
      headingBottom: z.string(),
      description: z.string(),
      primary: z.object({ label: z.string(), href: z.string() }),
      secondary: z.object({ label: z.string(), href: z.string() }),
    }),
  }),
});

const about = defineCollection({
  loader: glob({ pattern: 'about.yaml', base: 'src/content/pages' }),
  schema: z.object({
    title: z.string(),
    head: z.object({
      crumbPrefix: z.string(),
      crumbCurrent: z.string(),
      headingTop: z.string(),
      headingBottom: z.string(),
      kicker: z.string(),
    }),
    intro: z.object({
      eyebrow: z.string(),
      headingLines: z.array(z.string()),
      paragraphs: z.array(z.string()),
    }),
    vision: z.object({
      label: z.string(),
      heading: z.string(),
      body: z.string(),
    }),
    mission: z.object({
      label: z.string(),
      heading: z.string(),
      items: z.array(z.string()),
    }),
    principles: z.object({
      eyebrow: z.string(),
      heading: z.string(),
      items: z.array(z.object({ title: z.string(), description: z.string() })),
    }),
  }),
});

const services = defineCollection({
  loader: glob({ pattern: 'services.yaml', base: 'src/content/pages' }),
  schema: z.object({
    title: z.string(),
    head: z.object({
      crumbPrefix: z.string(),
      crumbCurrent: z.string(),
      headingTop: z.string(),
      headingBottom: z.string(),
      kicker: z.string(),
    }),
    services: z.array(
      z.object({
        icon: z.enum(['globe', 'layers', 'cube', 'link', 'chip', 'spark']),
        title: z.string(),
        desc: z.string(),
      })
    ),
    phasesSection: z.object({
      eyebrow: z.string(),
      heading: z.string(),
      description: z.string(),
      phases: z.array(z.object({ title: z.string(), description: z.string() })),
    }),
  }),
});

const solutions = defineCollection({
  loader: glob({ pattern: 'solutions.yaml', base: 'src/content/pages' }),
  schema: z.object({
    title: z.string(),
    head: z.object({
      crumbPrefix: z.string(),
      crumbCurrent: z.string(),
      headingTop: z.string(),
      headingBottom: z.string(),
      kicker: z.string(),
    }),
    solutions: z.array(
      z.object({ title: z.string(), description: z.string(), href: z.string() })
    ),
    bottom: z.object({
      eyebrow: z.string(),
      heading: z.string(),
      body: z.string(),
      cta: z.object({ label: z.string(), href: z.string() }),
      matrixLabel: z.string(),
      matrix: z.array(z.object({ need: z.string(), start: z.string() })),
    }),
  }),
});

const industries = defineCollection({
  loader: glob({ pattern: 'industries.yaml', base: 'src/content/pages' }),
  schema: z.object({
    title: z.string(),
    head: z.object({
      crumbPrefix: z.string(),
      crumbCurrent: z.string(),
      headingTop: z.string(),
      headingBottom: z.string(),
      kicker: z.string(),
    }),
    industries: z.array(z.object({ name: z.string(), description: z.string() })),
    focusSection: z.object({
      eyebrow: z.string(),
      headingTop: z.string(),
      headingBottom: z.string(),
      description: z.string(),
      items: z.array(z.object({ title: z.string(), description: z.string() })),
    }),
  }),
});

const contact = defineCollection({
  loader: glob({ pattern: 'contact.yaml', base: 'src/content/pages' }),
  schema: z.object({
    title: z.string(),
    head: z.object({
      crumbPrefix: z.string(),
      crumbCurrent: z.string(),
      headingTop: z.string(),
      headingBottom: z.string(),
      kicker: z.string(),
    }),
    info: z.object({
      eyebrow: z.string(),
      headingTop: z.string(),
      headingBottom: z.string(),
      rows: z.array(
        z.object({
          label: z.string(),
          type: z.enum(['text', 'email', 'tel']).default('text'),
          value: z.union([z.string(), z.array(z.string())]),
          href: z.string().optional(),
        })
      ),
    }),
    form: z.object({
      eyebrow: z.string(),
      heading: z.string(),
      submitLabel: z.string(),
      success: z.object({
        heading: z.string(),
        body: z.string(),
        resetLabel: z.string(),
      }),
    }),
  }),
});

export const collections = { site, home, about, services, solutions, industries, contact };

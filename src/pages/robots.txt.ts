import type { APIRoute } from 'astro';

const aiBots = [
  'GPTBot',
  'ChatGPT-User',
  'OAI-SearchBot',
  'ClaudeBot',
  'Claude-Web',
  'anthropic-ai',
  'CCBot',
  'Google-Extended',
  'Applebot-Extended',
  'PerplexityBot',
  'Perplexity-User',
  'Bytespider',
  'Amazonbot',
  'Meta-ExternalAgent',
  'FacebookBot',
  'cohere-ai',
  'Diffbot',
  'ImagesiftBot',
  'Omgilibot',
  'Omgili',
  'YouBot',
  'AI2Bot',
  'Timpibot',
];

const getRobotsTxt = (sitemapURL: URL) => {
  const aiBlock = aiBots
    .map((agent) => `User-agent: ${agent}\nDisallow: /`)
    .join('\n\n');

  return `\
${aiBlock}

User-agent: *
Allow: /

Sitemap: ${sitemapURL.href}
`;
};

export const GET: APIRoute = ({ site }) => {
  const sitemapURL = new URL('sitemap-index.xml', site);
  return new Response(getRobotsTxt(sitemapURL));
};

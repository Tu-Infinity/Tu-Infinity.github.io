// Privacy policies live as Markdown in src/content/privacy/<app-slug>.md.
import type { AstroComponentFactory } from 'astro/runtime/server/index.js';

interface PolicyModule {
  frontmatter: { app: string; title: string; effective: string };
  Content: AstroComponentFactory;
}

const modules = import.meta.glob<PolicyModule>('/src/content/privacy/*.md', { eager: true });

export const policies = Object.values(modules).map((module) => ({
  ...module.frontmatter,
  Content: module.Content,
}));

export const getPolicy = (slug: string) => policies.find((policy) => policy.app === slug);

export const formatDate = (iso: string) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  });

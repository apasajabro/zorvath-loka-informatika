import type { MarkdownInstance } from 'astro';

interface Metadata {
  appName: string;
  description: string;
  effectiveDate: string;
}

export const policies = Object.entries(import.meta.glob<MarkdownInstance<Metadata>>('./policies/*.md', { eager: true }))
  .map(([path, policy]) => {
    const slug = path.slice('./policies/'.length, -'.md'.length);
    const { appName, description, effectiveDate } = policy.frontmatter;
    const date = new Date(effectiveDate);
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug) || typeof appName !== 'string' || !appName.trim()
      || typeof description !== 'string' || !description.trim() || typeof effectiveDate !== 'string'
      || !/^\d{4}-\d{2}-\d{2}$/.test(effectiveDate) || Number.isNaN(date.getTime())
      || date.toISOString().slice(0, 10) !== effectiveDate) {
      throw new Error('Invalid app policy metadata in ' + path);
    }
    return { slug, appName, description, effectiveDate, Content:policy.Content };
  })
  .sort((a,b) => a.appName.localeCompare(b.appName, 'en'));

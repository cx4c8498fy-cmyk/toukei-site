import type { APIRoute } from 'astro';
import { archiveOverview, archivePath, articlePath, getArchives, getPublishedArticles } from '../lib/articles';
import { getQuizGroups, quizPath } from '../lib/quiz';
import { catalogPath, corePaths, sections } from '../lib/site';

interface SitemapEntry {
  path: string;
  lastmod?: string;
}

export const GET: APIRoute = async ({ site }) => {
  const [articles, groups] = await Promise.all([getPublishedArticles(), getQuizGroups()]);
  const catalogPaths = sections
    .filter((section) => section !== 'past-exams' || articles.some((entry) => entry.collection === section))
    .map(catalogPath);
  const archivePaths = getArchives(articles).filter((archive) => !archiveOverview(archive)).map(archivePath);
  const entries: SitemapEntry[] = [
    ...[...corePaths, ...catalogPaths, ...archivePaths, '/quiz/', ...groups.map((group) => quizPath(group.id))].map((path) => ({ path })),
    ...articles.map((entry) => ({
      path: articlePath(entry),
      lastmod: entry.data.updatedDate ?? entry.data.publishedDate,
    })),
  ];
  const urls = entries.map(({ path, lastmod }) => {
    const loc = new URL(path, site).href.replaceAll('&', '&amp;');
    return `  <url><loc>${loc}</loc>${lastmod ? `<lastmod>${lastmod}</lastmod>` : ''}</url>`;
  });
  return new Response(
    ['<?xml version="1.0" encoding="UTF-8"?>', '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">', ...urls, '</urlset>', ''].join('\n'),
    { headers: { 'Content-Type': 'application/xml; charset=utf-8' } },
  );
};

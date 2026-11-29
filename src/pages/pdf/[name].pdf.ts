import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import type { APIRoute, GetStaticPaths } from 'astro';
import { getPublishedArticles } from '../../lib/articles';

export const getStaticPaths = (async () => {
  const articles = await getPublishedArticles();
  const filenames = new Set(articles.flatMap(({ data }) => data.pdf ? [data.pdf] : []));
  return [...filenames].map((filename) => ({
    params: { name: filename.slice(0, -'.pdf'.length) },
    props: { filename },
  }));
}) satisfies GetStaticPaths;

export const GET: APIRoute = async ({ props }) => {
  const path = resolve('src/materials', props.filename);
  const pdf = await readFile(path);
  return new Response(pdf, { headers: { 'Content-Type': 'application/pdf' } });
};

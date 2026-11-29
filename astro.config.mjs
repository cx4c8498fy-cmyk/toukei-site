import { defineConfig } from 'astro/config';
import { unified } from '@astrojs/markdown-remark';
import mdx from '@astrojs/mdx';
import rehypeKatex from 'rehype-katex';
import remarkMath from 'remark-math';
import { loadEnv } from 'vite';

const env = loadEnv(process.env.NODE_ENV ?? 'development', process.cwd(), ['SITE_URL', 'CF_PAGES_URL']);
const pagesHost = env.CF_PAGES_URL ? new URL(env.CF_PAGES_URL).hostname : '';
const pagesDomain = pagesHost.endsWith('.pages.dev')
  ? pagesHost.split('.').slice(-3).join('.')
  : 'toukei-site.pages.dev';
const site = new URL(env.SITE_URL || `https://${pagesDomain}`);
const mathPlugins = {
  remarkPlugins: [remarkMath],
  rehypePlugins: [rehypeKatex],
};

if (!['https:', 'http:'].includes(site.protocol) || site.href !== `${site.origin}/`) {
  throw new Error('SITE_URL にはパスを含まないサイトのオリジンを指定してください。');
}

export default defineConfig({
  site: site.origin,
  output: 'static',
  trailingSlash: 'always',
  integrations: [mdx(mathPlugins)],
  markdown: { processor: unified(mathPlugins) },
});

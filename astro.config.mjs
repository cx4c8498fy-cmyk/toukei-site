import { defineConfig } from 'astro/config';
import { unified } from '@astrojs/markdown-remark';
import mdx from '@astrojs/mdx';
import rehypeKatex from 'rehype-katex';
import remarkDirective from 'remark-directive';
import remarkMath from 'remark-math';
import { rehypeFailOnMathError, remarkReveal, remarkSolutionNotes } from './src/lib/markdown.mjs';
import { siteUrl } from './src/lib/site.ts';

const contentPlugins = {
  remarkPlugins: [remarkMath, remarkDirective, remarkSolutionNotes, remarkReveal],
  rehypePlugins: [rehypeKatex, rehypeFailOnMathError],
};

export default defineConfig({
  site: siteUrl,
  output: 'static',
  trailingSlash: 'always',
  integrations: [mdx(contentPlugins)],
  markdown: { processor: unified(contentPlugins) },
});

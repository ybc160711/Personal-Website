import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import { unified } from '@astrojs/markdown-remark';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';

const base = '/' + (process.env.BASE_PATH || '').split('/').filter(Boolean).join('/');
export default defineConfig({
  output: 'static',
  devToolbar: { enabled: false },
  site: process.env.SITE_URL || 'https://example.github.io',
  base: base === '/' ? '/' : base + '/',
  trailingSlash: 'always',
  integrations: [mdx(), sitemap({
    filter: (page) => {
      const path = new URL(page).pathname;
      return !/\/(?:about|achievements)\/$/.test(path)
        && !/\/projects\/(?:category\/.*|chemical-engineering|machine-learning|scientific-computing)?\/?$/.test(path);
    },
  })],
  vite: { plugins: [tailwindcss()] },
  markdown: {
    processor: unified({ remarkPlugins: [remarkMath], rehypePlugins: [rehypeKatex] }),
    shikiConfig: { theme: 'github-light' },
  },
});

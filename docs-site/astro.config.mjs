import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';

export default defineConfig({
  site: 'https://stillwater-sc.github.io',
  base: '/mp-spice',
  markdown: {
    remarkPlugins: [remarkMath],
    rehypePlugins: [rehypeKatex],
  },
  integrations: [
    starlight({
      title: 'Mixed-Precision SPICE',
      description: 'Mixed-precision SPICE modernization: MTL5 linear algebra + Universal number systems',
      customCss: [
        'katex/dist/katex.min.css',
      ],
      social: [
        { icon: 'github', label: 'GitHub', href: 'https://github.com/stillwater-sc/mp-spice' },
      ],
      editLink: {
        baseUrl: 'https://github.com/stillwater-sc/mp-spice/edit/main/docs-site/',
      },
      sidebar: [
        {
          label: 'Getting Started',
          autogenerate: { directory: 'getting-started' },
        },
        {
          label: 'Studies',
          autogenerate: { directory: 'studies' },
        },
        {
          label: 'Roadmap',
          autogenerate: { directory: 'roadmap' },
        },
        {
          label: 'Related',
          items: [
            { label: 'MTL5', link: 'https://stillwater-sc.github.io/mtl5/' },
            { label: 'Universal', link: 'https://stillwater-sc.github.io/universal/' },
            { label: 'mp-numerics', link: 'https://stillwater-sc.github.io/mp-numerics/' },
          ],
        },
      ],
    }),
  ],
});

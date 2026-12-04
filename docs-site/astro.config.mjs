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
        baseUrl: 'https://github.com/stillwater-sc/mp-spice/edit/main/docs/',
      },
      sidebar: [
        {
          label: 'Getting Started',
          autogenerate: { directory: 'getting-started' },
        },
        // Studies and Roadmap are synced from docs/*.md, whose H1 (the page
        // title) is longer than the sidebar needs; the labels keep it short.
        {
          label: 'Studies',
          items: [
            { slug: 'studies/mixed-precision-klu', label: 'Mixed-Precision Native-KLU Study' },
          ],
        },
        {
          label: 'Roadmap',
          items: [{ slug: 'roadmap/milestones', label: 'Milestones' }],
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

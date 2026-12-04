import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

export default defineConfig({
  site: 'https://stillwater-sc.github.io',
  base: '/mp-spice',
  integrations: [
    starlight({
      title: 'mp-spice -- Mixed-Precision SPICE Modernization',
      description:
        'SPICE circuit-simulation solvers under custom arithmetic, composing MTL5 and Universal',
      social: [
        {
          icon: 'github',
          label: 'GitHub',
          href: 'https://github.com/stillwater-sc/mp-spice',
        },
      ],
      editLink: {
        // Turns the edit link on. Every page sets its own editUrl (from
        // sync-content.mjs, or in a docs/site/*.mdx frontmatter), because
        // this base would be joined with the generated src/content/docs/ path.
        baseUrl:
          'https://github.com/stillwater-sc/mp-spice/edit/main/docs/',
      },
      customCss: ['./src/styles/custom.css'],
      sidebar: [
        {
          label: 'Getting Started',
          autogenerate: { directory: 'getting-started' },
        },
        {
          label: 'Studies',
          items: [{ slug: 'studies/mixed-precision-klu' }],
        },
        { slug: 'roadmap' },
        {
          label: 'Related',
          items: [
            {
              label: 'MTL5 documentation',
              link: 'https://stillwater-sc.github.io/mtl5/',
            },
            {
              label: 'Universal documentation',
              link: 'https://stillwater-sc.github.io/universal/',
            },
            {
              label: 'mp-numerics documentation',
              link: 'https://stillwater-sc.github.io/mp-numerics/',
            },
          ],
        },
      ],
    }),
  ],
});

import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

export default defineConfig({
  // Set this to the real address once there is one. It turns on canonical links and the sitemap.
  // site: 'https://example.org',
  integrations: [
    starlight({
      title: 'Adamite',
      description: 'A bootable Fedora image for handhelds and controllers, with three Noctalia desktops and Gaming Mode.',
      logo: {
        light: './src/assets/adamite-wordmark.svg',
        dark: './src/assets/adamite-wordmark-dark.svg',
        alt: 'Adamite',
        replacesTitle: true,
      },
      customCss: ['./src/styles/fonts.css', './src/styles/docs.css'],
      social: [{ icon: 'github', label: 'GitHub', href: 'https://github.com/AdamiteLinux/adamite' }],
      sidebar: [
        {
          label: 'Start here',
          items: ['docs', 'docs/start/install', 'docs/start/update', 'docs/start/differences'],
        },
        {
          label: 'Desktop',
          items: [
            'docs/desktop/sessions',
            'docs/desktop/shortcuts',
            'docs/desktop/configure',
            'docs/desktop/appearance',
            'docs/desktop/wayland-tools',
          ],
        },
        {
          label: 'Software',
          items: [
            'docs/software/apps',
            'docs/software/homebrew',
            'docs/software/nix',
            'docs/software/netbird',
            'docs/software/shell',
          ],
        },
        {
          label: 'Build your own',
          items: ['docs/build/customize', 'docs/build/github-actions', 'docs/build/desktops'],
        },
        {
          label: 'Reference',
          items: ['docs/reference/package-sources', 'docs/reference/faq'],
        },
      ],
    }),
  ],
});

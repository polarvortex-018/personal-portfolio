import { defineConfig } from 'vite';

// Actions supplies the repository name. Local builds use relative asset URLs.
const repository = process.env.GITHUB_REPOSITORY?.split('/')[1];
const base = repository
  ? (repository.endsWith('.github.io') ? '/' : '/' + repository + '/')
  : './';

const owner = process.env.GITHUB_REPOSITORY?.split('/')[0];
const siteUrl = (process.env.SITE_URL || (owner ? 'https://' + owner + '.github.io' + (base === '/' ? '/' : base) : '')).replace(/\/?$/, '/');

export default defineConfig({
  base,
  plugins: [{
    name: 'portfolio-sharing',
    transformIndexHtml(html) {
      if (!siteUrl || siteUrl === '/') return html;
      return html
        .replaceAll('./images/social-preview.png', siteUrl + 'images/social-preview.png')
        .replace('</head>', '<link rel="canonical" href="' + siteUrl + '" />\n    <meta property="og:url" content="' + siteUrl + '" />\n  </head>');
    },
    generateBundle() {
      if (!siteUrl || siteUrl === '/') return;
      this.emitFile({
        type: 'asset', fileName: 'sitemap.xml',
        source: '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>' + siteUrl.replaceAll('&', '&amp;') + '</loc></url></urlset>\n'
      });
    }
  }]
});

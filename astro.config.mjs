import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://victorkaillo.github.io',
  // `public/` ainda é a pasta de CSS do Jekyll antigo.
  publicDir: './static',
  trailingSlash: 'always',
  redirects: {
    '/about/': '/',
    '/contact/': '/#contato',
    '/resume/': '/cv/',
    '/blog/': '/',
    // O currículo antigo tem link público; leva ao atual.
    '/files/cv.pdf': '/cv/',
  },
});

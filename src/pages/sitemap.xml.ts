const paginas = ['/', '/en/', '/ekklesia/', '/en/ekklesia/', '/agent/', '/en/agent/', '/evals/', '/en/evals/', '/quality/', '/en/quality/', '/jayro/', '/en/jayro/', '/cv/', '/en/cv/'];
export const GET = ({ site }: { site: URL }) =>
  new Response(
    `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${paginas
      .map((p) => `<url><loc>${new URL(p, site)}</loc></url>`)
      .join('')}</urlset>`,
    { headers: { 'Content-Type': 'application/xml' } },
  );

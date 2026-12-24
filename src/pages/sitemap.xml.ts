// sitemap.xml dibuat otomatis dari halaman di src/pages.
// Halaman berawalan _ (ditahan), 404, dan halaman draf tidak dimasukkan.
import type { APIRoute } from 'astro';

const halaman = Object.keys(import.meta.glob('./*.astro'))
  .map((f) => f.replace(/^\.\//, '').replace(/\.astro$/, ''))
  .filter((n) => !n.startsWith('_') && n !== '404')
  .map((n) => (n === 'index' ? '/' : `/${n}`))
  .sort();

export const GET: APIRoute = ({ site }) => {
  const dasar = site ?? new URL('https://servermikro.com');
  const isi = halaman.map((h) => `  <url><loc>${new URL(h, dasar).href}</loc></url>`).join('\n');
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${isi}\n</urlset>\n`, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};

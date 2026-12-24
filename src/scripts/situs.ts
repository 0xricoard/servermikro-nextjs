import Lenis from 'lenis';
import { pasangCahaya } from './cahaya';

const gerakMinim = matchMedia('(prefers-reduced-motion: reduce)');

// Scroll halus hanya untuk mouse dan trackpad. Sentuhan, keyboard, dan scrollbar tetap bawaan browser.
let lenis: Lenis | undefined;
function aturScroll() {
  if (gerakMinim.matches) { lenis?.destroy(); lenis = undefined; return; }
  lenis ??= new Lenis({
    autoRaf: true, lerp: 0.12, smoothWheel: true, syncTouch: false,
    // Geser ke samping dibiarkan ke slider.
    virtualScroll: ({ deltaX, deltaY }) => Math.abs(deltaX) <= Math.abs(deltaY),
  });
}
aturScroll();
gerakMinim.addEventListener('change', aturScroll);

// Latar menu baru muncul setelah halaman digulir.
const kepala = document.querySelector<HTMLElement>('.halaman > .kepala');
if (kepala) {
  const lekat = () => kepala.toggleAttribute('data-lekat', scrollY > 8);
  addEventListener('scroll', lekat, { passive: true });
  lekat();
}

// Panel menu di HP: isi di belakangnya dimatikan selama panel terbuka.
const panel = document.getElementById('panel-menu');
if (panel) {
  const belakang = document.querySelectorAll<HTMLElement>('.lompat, main, .kaki, .penutup, .kepala > :not(.panel)');
  const tombol = document.querySelector<HTMLElement>('.kepala > .buka-menu');
  panel.addEventListener('beforetoggle', (e) => {
    if ((e as ToggleEvent).newState === 'closed') belakang.forEach((b) => (b.inert = false));
  });
  panel.addEventListener('toggle', (e) => {
    const buka = (e as ToggleEvent).newState === 'open';
    belakang.forEach((b) => (b.inert = buka));
    if (buka) { lenis?.stop(); panel.querySelector<HTMLElement>('button')?.focus(); }
    else { lenis?.start(); if (tombol?.offsetParent) tombol.focus(); }
  });
  matchMedia('(min-width: 61.25em)').addEventListener('change', (e) => { if (e.matches && panel.matches(':popover-open')) panel.hidePopover(); });
}

pasangCahaya(gerakMinim);

// Kotak beranda: bergerak hanya selama kelihatan, angka dihitung naik sekali, dan cahaya kecil mengikuti kursor.
const bento = document.querySelector<HTMLElement>('[data-bento]');
if (bento) {
  const lihat = new IntersectionObserver((d) => d.forEach((k) => k.target.toggleAttribute('data-lihat', k.isIntersecting)), { rootMargin: '-5% 0px' });
  bento.querySelectorAll(':scope > .kotak').forEach((k) => lihat.observe(k));

  const hitung = new IntersectionObserver((d) => d.forEach(({ isIntersecting, target }) => {
    if (!isIntersecting) return;
    hitung.unobserve(target);
    if (gerakMinim.matches || document.documentElement.hasAttribute('data-henti')) return;
    const el = target as HTMLElement, akhir = el.textContent!;
    const [, angka, sisa] = akhir.match(/^([\d,]+)(.*)$/)!;
    const nilai = Number(angka.replace(',', '.')), koma = angka.includes(',') ? 1 : 0;
    const awal = koma ? nilai - 9.9 : 0, mulai = performance.now();
    el.style.minWidth = `${el.offsetWidth}px`;
    const maju = (kini: number) => {
      const p = Math.min(Math.max((kini - mulai) / 1400, 0), 1);
      el.textContent = p < 1 ? (awal + (nilai - awal) * (1 - (1 - p) ** 3)).toFixed(koma).replace('.', ',') + sisa : akhir;
      if (p < 1) requestAnimationFrame(maju); else el.style.minWidth = '';
    };
    requestAnimationFrame(maju);
  }), { threshold: 1 });
  bento.querySelectorAll('[data-hitung]').forEach((e) => hitung.observe(e));

  if (matchMedia('(hover: hover) and (pointer: fine)').matches) bento.addEventListener('pointermove', (e) => {
    const k = (e.target as Element).closest<HTMLElement>('.bento > .kotak');
    if (!k) return;
    const r = k.getBoundingClientRect();
    k.style.setProperty('--x', `${e.clientX - r.left}px`); k.style.setProperty('--y', `${e.clientY - r.top}px`);
  }, { passive: true });
}

// Kartu muncul bergiliran saat digulir. Yang sudah kelihatan waktu halaman dibuka dibiarkan.
if (!gerakMinim.matches && !document.documentElement.hasAttribute('data-henti')) {
  const muncul = new IntersectionObserver((d) => d.filter((x) => x.isIntersecting).forEach(({ target }, i) => {
    const k = target as HTMLElement;
    muncul.unobserve(k);
    k.style.setProperty('--tunda', `${i * 0.09}s`);
    k.removeAttribute('data-tunggu'); k.setAttribute('data-masuk', '');
    k.addEventListener('animationend', (e) => { if (e.target === k && e.animationName === 'masuk') { k.removeAttribute('data-masuk'); k.style.animation = 'none'; } });
  }), { rootMargin: '0px 0px -8% 0px' });
  document.querySelectorAll<HTMLElement>('main .kotak').forEach((k) => {
    if (k.parentElement!.closest('.kotak, .muncul, .alur, form') || k.matches('.muncul, .alur, .kosongan, form') || k.getBoundingClientRect().top < innerHeight) return;
    k.setAttribute('data-tunggu', ''); muncul.observe(k);
  });
}

// Slider contoh website
document.querySelectorAll<HTMLElement>('[data-slider]').forEach((slider) => {
  const rel = slider.querySelector<HTMLElement>('[data-rel]')!;
  const kartu = [...rel.querySelectorAll<HTMLElement>('[data-kartu]')];
  const teks = slider.querySelector<HTMLElement>('[data-teks]')!;
  const [mundur, maju] = ['mundur', 'maju'].map((n) => slider.querySelector<HTMLButtonElement>(`[data-${n}]`)!);
  let aktif = -1;
  const pusat = (i: number) => kartu[i].offsetLeft + kartu[i].offsetWidth / 2 - rel.clientWidth / 2;
  const tandai = () => {
    let dekat = 0;
    kartu.forEach((_, i) => { if (Math.abs(pusat(i) - rel.scrollLeft) < Math.abs(pusat(dekat) - rel.scrollLeft)) dekat = i; });
    if (dekat === aktif) return;
    aktif = dekat;
    teks.textContent = kartu[aktif].dataset.kartu!;
    kartu.forEach((k, i) => k.toggleAttribute('data-aktif', i === aktif));
    mundur.setAttribute('aria-disabled', String(aktif === 0));
    maju.setAttribute('aria-disabled', String(aktif === kartu.length - 1));
  };
  const ke = (i: number) => { if (kartu[i]) rel.scrollTo({ left: pusat(i), behavior: gerakMinim.matches ? 'auto' : 'smooth' }); };
  rel.scrollTo({ left: pusat(1), behavior: 'instant' });
  tandai();
  rel.addEventListener('scroll', tandai, { passive: true });
  mundur.addEventListener('click', () => ke(aktif - 1));
  maju.addEventListener('click', () => ke(aktif + 1));
  let lebar = rel.clientWidth;
  new ResizeObserver(() => { if (rel.clientWidth !== lebar) { lebar = rel.clientWidth; rel.scrollTo({ left: pusat(aktif), behavior: 'instant' }); } }).observe(rel);
});

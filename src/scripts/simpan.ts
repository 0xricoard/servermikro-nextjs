// Simpanan di browser pengunjung. Yang disimpan cuma pilihan layanan, tidak pernah data diri atau kata sandi.
const KUNCI = 'servermikro-keranjang';
export function bacaMentah(): unknown[] {
  try { const d = JSON.parse(localStorage.getItem(KUNCI) ?? '[]'); return Array.isArray(d) ? d : []; } catch { return []; }
}
export function tulisMentah(isi: unknown[]): boolean {
  try { localStorage.setItem(KUNCI, JSON.stringify(isi)); return true; } catch { return false; }
}

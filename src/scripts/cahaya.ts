// Cahaya latar yang bergerak pelan. Gambar cahaya desain dipakai sebagai tekstur, lalu alirannya digeser.
// Warna dibatasi maksimal #1F4BFF, jadi kontras teks tidak pernah lebih buruk dari warna itu.
const VS = 'attribute vec2 p;varying vec2 u;void main(){u=vec2(p.x*.5+.5,.5-p.y*.5);gl_Position=vec4(p,0.,1.);}';
const FS = `precision highp float;varying vec2 u;uniform sampler2D g;uniform float t,v,k;uniform vec2 m,l;
void main(){
  float x=u.x,y=u.y*v;
  float a=sin(x*3.1+t*.42)*.5+sin(x*5.3-t*.31+y*4.)*.3+sin(x*1.7-t*.23+1.3)*.4;
  float b=sin(y*7.+t*.27+x*2.)*.5+sin(y*3.1-t*.36)*.5;
  float dekat=exp(-pow((x-m.x)*2.6,2.));
  float s=smoothstep(.02,.3,y);
  vec2 q=vec2(x+b*.09,y+(a*.075+dekat*m.y)*s*k);
  q=clamp(q,vec2(.004),vec2(.996));
  vec3 c=texture2D(g,q).rgb;
  // Pita aurora: ukurannya ikut piksel layar (l), jadi di HP dan laptop sama-sama terbaca sebagai aliran.
  vec2 w=u*l;
  for(int i=0;i<3;i++){float n=float(i);w+=.55*vec2(sin(w.y*1.3+t*.5+n*1.7),cos(w.x*1.1-t*.42+n*2.3));}
  float pita=.5+.5*sin(w.x*1.3+w.y*1.7-t*.45+dekat*m.y*8.);
  float turun=smoothstep(.03,.26,y);
  c*=1.-.5*(1.-pita)*turun;
  c=mix(c,vec3(31.,75.,255.)/255.,smoothstep(.45,1.,pita)*.6*turun);
  gl_FragColor=vec4(min(c,vec3(31.,75.,255.)/255.),1.);
}`;

export function pasangCahaya(gerakMinim: MediaQueryList) {
  const wadah = [...document.querySelectorAll<HTMLElement>('[data-cahaya]')];
  const kontrol = document.querySelector<HTMLButtonElement>('[data-gerak]');
  let henti = false;
  try { henti = sessionStorage.getItem('gerak-latar') === 'henti'; } catch {}

  // Tombol yang sama juga menghentikan gerak di kotak beranda (lihat CSS).
  const tandaiHenti = () => document.documentElement.toggleAttribute('data-henti', henti);
  tandaiHenti();

  const gambar = new Image();
  gambar.src = '/cahaya.webp';
  gambar.decode().then(() => {
    type Satu = NonNullable<Awaited<ReturnType<typeof pasangSatu>>>;
    const semua: Satu[] = [];
    const terlihat = new Set<Element>();
    let raf = 0, lalu = 0, waktu = 0;
    const bolehJalan = () => !henti && !gerakMinim.matches && !document.hidden && semua.some((s) => terlihat.has(s.el));
    const putar = (kini: number) => {
      raf = 0;
      if (!bolehJalan()) return;
      const d = Math.min(kini - lalu, 100);
      // 30 gambar per detik cukup untuk gerak pelan dan lebih irit baterai.
      if (d >= 30) { waktu += d / 1000; lalu = kini; semua.forEach((s) => terlihat.has(s.el) && s.gambar(waktu)); }
      raf = requestAnimationFrame(putar);
    };
    const nyalakan = () => {
      if (!raf && bolehJalan()) { lalu = performance.now(); raf = requestAnimationFrame(putar); }
      wadah.forEach((w) => w.toggleAttribute('data-diam', gerakMinim.matches));
      if (kontrol) {
        kontrol.closest<HTMLElement>('[data-gerak-wadah]')!.hidden = gerakMinim.matches;
        kontrol.textContent = henti ? 'Jalankan gerak' : 'Hentikan gerak';
      }
    };
    const pantau = new IntersectionObserver((daftar) => {
      daftar.forEach((d) => { if (d.isIntersecting) terlihat.add(d.target); else terlihat.delete(d.target); });
      nyalakan();
    });
    // Tiap cahaya baru disiapkan saat bagiannya hampir kelihatan, supaya halaman cepat bisa dipakai.
    const siapkan = new IntersectionObserver((daftar) => daftar.forEach(async (d) => {
      if (!d.isIntersecting) return;
      siapkan.unobserve(d.target);
      const s = await pasangSatu(d.target as HTMLElement, gambar);
      if (!s) return;
      s.gambar(waktu); s.el.setAttribute('data-hidup', '');
      semua.push(s);
      nyalakan();
    }), { rootMargin: '600px 0px' });
    wadah.forEach((w) => { pantau.observe(w); siapkan.observe(w); });
    document.addEventListener('visibilitychange', nyalakan);
    gerakMinim.addEventListener('change', nyalakan);
    kontrol?.addEventListener('click', () => {
      henti = !henti;
      tandaiHenti();
      try { sessionStorage.setItem('gerak-latar', henti ? 'henti' : 'jalan'); } catch {}
      nyalakan();
    });
    nyalakan();
  }).catch(() => {});
}

async function pasangSatu(el: HTMLElement, sumber: HTMLImageElement) {
  const kanvas = el.querySelector('canvas')!;
  // Cahayanya kabur, jadi cukup digambar kecil lalu dibesarkan browser.
  kanvas.width = 200; kanvas.height = 180;
  const gl = kanvas.getContext('webgl', { alpha: false, antialias: false, powerPreference: 'low-power' });
  if (!gl) return null;
  const prog = gl.createProgram()!;
  for (const [jenis, isi] of [[gl.VERTEX_SHADER, VS], [gl.FRAGMENT_SHADER, FS]] as const) {
    const s = gl.createShader(jenis)!;
    gl.shaderSource(s, isi); gl.compileShader(s); gl.attachShader(prog, s);
  }
  gl.linkProgram(prog);
  // Tunggu kartu grafis selesai menyiapkan tanpa menahan halaman.
  const paralel = gl.getExtension('KHR_parallel_shader_compile');
  if (paralel) while (!gl.isContextLost() && !gl.getProgramParameter(prog, paralel.COMPLETION_STATUS_KHR)) await new Promise((ok) => setTimeout(ok, 30));
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return null;
  gl.useProgram(prog);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const p = gl.getAttribLocation(prog, 'p');
  gl.enableVertexAttribArray(p); gl.vertexAttribPointer(p, 2, gl.FLOAT, false, 0, 0);
  gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, sumber);
  for (const [k, n] of [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR]]) gl.texParameteri(gl.TEXTURE_2D, k, n);
  const v = Number(el.dataset.cahaya);
  const u = (n: string) => gl.getUniformLocation(prog, n);
  const ut = u('t'), um = u('m');
  gl.uniform1f(u('v'), v); gl.uniform1f(u('k'), v < 1 ? 0.8 : 1);
  // Satu gelombang kira-kira selebar 230 px di HP dan 420 px di laptop.
  const ul = u('l');
  const ukur = () => {
    const satuan = Math.min(420, 150 + kanvas.clientWidth * 0.22);
    gl.uniform2f(ul, kanvas.clientWidth / satuan, kanvas.clientHeight / satuan);
  };
  ukur();
  new ResizeObserver(ukur).observe(kanvas);
  // Cahaya ikut condong pelan ke arah kursor.
  let mx = 0.7, tx = 0.7, my = 0, ty = 0;
  if (matchMedia('(hover: hover) and (pointer: fine)').matches) {
    addEventListener('pointermove', (e) => { tx = e.clientX / innerWidth; ty = 0.06; }, { passive: true });
    document.documentElement.addEventListener('pointerleave', () => (ty = 0));
  }
  kanvas.addEventListener('webglcontextlost', () => el.removeAttribute('data-hidup'));
  return {
    el,
    gambar(t: number) {
      mx += (tx - mx) * 0.035; my += (ty - my) * 0.035;
      gl.uniform1f(ut, t); gl.uniform2f(um, mx, my); gl.drawArrays(gl.TRIANGLES, 0, 3);
    },
  };
}

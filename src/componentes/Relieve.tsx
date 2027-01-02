'use client';
import { useEffect, useRef, useState } from 'react';

// Relieve andino de la marca: tres cordilleras de curvas de nivel que se desplazan despacio.
const CAPAS = [
  { base: .50, amp: .115, largo: 1.25, fase: .2, vel: .050, fondo: '#193449', linea: '237,199,141' },
  { base: .64, amp: .085, largo: 1.05, fase: 2.5, vel: -.040, fondo: '#102839', linea: '149,199,201' },
  { base: .76, amp: .120, largo: 1.45, fase: 4.3, vel: .032, fondo: '#0a1a28', linea: '237,199,141' },
];

export default function Relieve() {
  const lienzo = useRef<HTMLCanvasElement>(null);
  const [pausado, setPausado] = useState(false);
  const [puedeMover, setPuedeMover] = useState(false);
  const tiempo = useRef(0);

  useEffect(() => {
    const q = matchMedia('(prefers-reduced-motion: reduce)');
    const aplicar = () => setPuedeMover(!q.matches);
    aplicar(); q.addEventListener('change', aplicar);
    return () => q.removeEventListener('change', aplicar);
  }, []);

  useEffect(() => {
    const c = lienzo.current!, g = c.getContext('2d');
    if (!g) return;
    let w = 0, h = 0, cuadro = 0, previo = 0, visible = true;
    const mover = puedeMover && !pausado;
    const dibujar = () => {
      g.clearRect(0, 0, w, h);
      const t = tiempo.current, paso = Math.max(12, w / 90), sep = Math.max(6, h / 110);
      for (const k of CAPAS) {
        const ys: number[] = [];
        for (let x = 0; x <= w + paso; x += paso) {
          const u = x / Math.max(w, 700) * k.largo * Math.PI;
          ys.push(h * (k.base - k.amp * (Math.sin(u + k.fase + t * k.vel) + .38 * Math.sin(u * 2.1 - k.fase + t * k.vel * 1.7))));
        }
        const trazar = (d: number) => { g.beginPath(); ys.forEach((y, i) => i ? g.lineTo(i * paso, y + d) : g.moveTo(0, y + d)); };
        trazar(0); g.lineTo(w + paso, h); g.lineTo(0, h); g.closePath(); g.fillStyle = k.fondo; g.fill();
        g.lineWidth = 1;
        for (let j = 0; j < 40; j++) {
          // Las curvas se abren con la profundidad, como en un mapa topográfico.
          trazar(j * sep * (1 + j * .012));
          g.strokeStyle = `rgba(${k.linea},${(.62 * (1 - j / 40) ** 1.3).toFixed(3)})`; g.stroke();
        }
      }
    };
    const ciclo = (ahora: number) => {
      cuadro = requestAnimationFrame(ciclo);
      if (ahora - previo < 32) return; // unos 30 cuadros por segundo
      tiempo.current += Math.min(ahora - previo, 100) / 1000; previo = ahora; dibujar();
    };
    const estado = () => {
      cancelAnimationFrame(cuadro);
      if (mover && visible && !document.hidden) { previo = performance.now(); cuadro = requestAnimationFrame(ciclo); }
    };
    const medida = new ResizeObserver(() => {
      const r = c.getBoundingClientRect(), dpr = Math.min(devicePixelRatio, 1.5);
      w = r.width; h = r.height; c.width = w * dpr; c.height = h * dpr; g.setTransform(dpr, 0, 0, dpr, 0, 0); dibujar();
    });
    const vista = new IntersectionObserver(([e]) => { visible = e.isIntersecting; estado(); });
    medida.observe(c); vista.observe(c); document.addEventListener('visibilitychange', estado);
    return () => { cancelAnimationFrame(cuadro); medida.disconnect(); vista.disconnect(); document.removeEventListener('visibilitychange', estado); };
  }, [puedeMover, pausado]);

  return <>
    <div className="relieve" aria-hidden="true"><span className="sol" /><canvas ref={lienzo} /></div>
    {puedeMover && <button type="button" className="pausa" onClick={() => setPausado(p => !p)}>{pausado ? 'Reanudar fondo' : 'Pausar fondo'}</button>}
  </>;
}

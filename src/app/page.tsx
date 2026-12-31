function Landscape() {
  return (
    <svg aria-hidden="true" viewBox="0 0 900 800" className="absolute bottom-0 right-0 w-full md:w-[65%] md:mask-l-from-65% md:mask-l-to-100%">
      <defs>
        <linearGradient id="sun" x2="0" y2="1">
          <stop stopColor="#ffdf9f" />
          <stop offset="1" stopColor="#bb7444" />
        </linearGradient>
      </defs>
      <circle cx="565" cy="350" r="176" fill="url(#sun)" />
      <circle cx="565" cy="350" r="204" fill="none" stroke="#f9cb88" opacity=".35" />
      {[
        'M0 610 C420 720 530 230 930 325',
        'M0 530 C420 410 460 710 930 430',
        'M0 770 C360 740 570 430 930 580',
      ].map((curve, i) => (
        <g key={curve}>
          <path d={curve + ' V820 H0 Z'} fill={['#193449','#102839','#0a1a28'][i]} />
          {Array.from({length: 46}, (_, j) => (
            <path key={j} d={curve} transform={`translate(0 ${j * 6})`}
              stroke={i === 1 ? '#95c7c9' : '#edc78d'} fill="none" opacity={0.78 - j / 60} />
          ))}
        </g>
      ))}
    </svg>
  );
}

export default function Home() {
  return (
    <main className="relative isolate flex min-h-svh flex-col overflow-hidden bg-[#0a1a28] px-[7vw] py-8 md:py-12">
      <Landscape />
      <header className="relative flex items-center gap-3">
        <svg aria-hidden="true" width="40" height="44" viewBox="0 0 40 44" fill="#efc68a">
          <path d="M2 42V2h21L2 23M9 42l25-25v10L19 42M26 42l12-12v12"/>
        </svg>
        <div className="font-serif text-3xl leading-none">Bravera
          <span className="mt-1 block font-sans text-[10px] tracking-[.48em] uppercase">Capital</span>
        </div>
      </header>
      <section className="relative my-auto pt-12 pb-[68vw] md:py-16">
        <h1 className="font-serif text-[clamp(2.6rem,10vw,7.5rem)] leading-[.99] tracking-[-.05em] md:text-[6.4vw]">
          Construyendo<br/>nuevas<br/><em className="text-[#f3ce98]">oportunidades.</em>
        </h1>
        <p className="mt-7 max-w-[26ch] text-lg leading-relaxed text-slate-300">Nuestro sitio corporativo está en preparación.</p>
      </section>
    </main>
  );
}

import type { ReactNode } from 'react';

// Dibujos lineales propios de cada actividad. Los números coinciden con los pasos del texto.
type P = [number, number];
const pts = (...p: P[]) => p.map(q => q.join()).join(' ');
function Caja({ x, y, s = 60, marca }: { x: number; y: number; s?: number; marca?: boolean }) {
  const h = s * .5, k = s * .9;
  return <g><polygon className="cara" points={pts([x, y], [x + s, y - h], [x + 2 * s, y], [x + s, y + h])} />
    <polygon points={pts([x, y], [x + s, y + h], [x + s, y + h + k], [x, y + k])} /><polygon points={pts([x + 2 * s, y], [x + s, y + h], [x + s, y + h + k], [x + 2 * s, y + k])} />
    {marca && <polyline className="oro-l" points={pts([x + s * .2, y + k * .62], [x + s * .45, y + k * .9], [x + s * .75, y + k * .72])} />}</g>;
}
const Marca = ({ n, x, y }: { n: number; x: number; y: number }) => <g className="marca" data-marca={n}><circle cx={x} cy={y} r="17" /><text x={x} y={y + 6}>{n}</text></g>;
const Auto = () => <g>
  <path d="M70 292V254l22-22 96-16 70-52h142l62 52 84 14 24 22v40h-44a42 42 0 0 0-84 0H206a42 42 0 0 0-84 0z" />
  <path d="M206 214l58-40h58v40zM336 174h58l46 40H336zM329 174v112M350 236h24" /><circle cx="164" cy="292" r="32" /><circle cx="164" cy="292" r="12" /><circle cx="484" cy="292" r="32" /><circle cx="484" cy="292" r="12" />
  <path d="M40 326h560" /></g>;

const DIBUJOS: Record<string, ReactNode> = {
  motors: <><Auto /><path className="oro-l" d="M92 232l96-16M206 292h236M258 164h142" />
    <path d="M384 40h74l22 22v74h-96zM458 40v22h22M402 78h56M402 96h56M402 114h34" />
    <g className="oro-l"><circle cx="556" cy="84" r="22" /><circle cx="556" cy="76" r="5" /><path d="M556 106v66l12-10-12-10" /></g>
    <Marca n={1} x={120} y={180} /><Marca n={2} x={384} y={40} /><Marca n={3} x={590} y={56} /></>,
  supply: <><path d="M40 40v300M240 40v300M40 130h200M40 230h200M40 330h200M40 40h200" />
    <path d="M58 130V82h48v48M118 130V66h56v64M188 130V94h36v36M58 230v-60h64v60M138 230v-44h40v44M58 330v-72h46v72M118 330v-52h76v52" /><path className="oro-l" d="M118 84h56M58 190h64M118 298h76" />
    <path className="punteada" d="M262 230h74" /><path className="oro-l" d="M326 222l12 8-12 8" />
    <Caja x={430} y={130} s={54} /><Caja x={376} y={206} s={54} /><Caja x={484} y={206} s={54} marca /><path d="M360 262l124 62 124-62M360 262v14l124 62 124-62v-14" />
    <Marca n={1} x={146} y={66} /><Marca n={2} x={298} y={198} /><Marca n={3} x={592} y={166} /></>,
  technology: <><path d="M46 60h120v270H46zM60 78h92v34H60zM60 124h92v34H60zM60 170h92v34H60zM60 216h92v34H60zM60 262h92v34H60z" /><path className="oro-l" d="M72 95h30M72 141h44M72 187h22M72 233h38M72 279h30" />
    <path className="oro-l" d="M166 141h94v-60h84M166 187h178M166 233h94v62h84" /><path d="M344 62h60v38h-60zM344 168h60v38h-60zM344 276h60v38h-60z" />
    <path className="punteada" d="M404 81h74M404 187h74M404 295h74" /><path d="M478 46h108v66H478zM514 128h36M532 112v16M478 152h108v66H478zM514 234h36M532 218v16M478 260h108v66H478zM514 342h36M532 326v16" />
    <path className="oro-l" d="M512 78l14 14 28-28M512 184l14 14 28-28M512 292l14 14 28-28" /><Marca n={1} x={46} y={60} /><Marca n={2} x={260} y={187} /><Marca n={3} x={586} y={46} /></>,
  transportes: <><g className="tenue"><path d="M20 120l90-40 80 34 96-66 92 48 110-52 132 40M20 160l90-40 80 34 96-66 92 48 110-52 132 40M20 200l90-40 80 34 96-66 92 48 110-52 132 40M20 240l90-40 80 34 96-66 92 48 110-52 132 40M20 360l120-34 110 24 130-44 110 22 130-36" /></g>
    <path className="oro-l ancha" d="M76 300l92-46 84 30 76-84 104 26 62-86 60-10" /><path d="M64 288h24v24H64zM316 188h24v24h-24z" /><path d="M554 130l0-60 34 14-34 14" />
    <g><path d="M196 322h74v-44h-74zM270 294h24l18 16v12h-42z" /><circle cx="214" cy="326" r="9" /><circle cx="294" cy="326" r="9" /></g>
    <Marca n={1} x={76} y={260} /><Marca n={2} x={328} y={160} /><Marca n={3} x={592} y={140} /></>,
  ingenieria: <><path className="ancha" d="M90 90h440v230H400M340 320H90V90M290 90v120M290 260v60M290 210h-76M160 210H90M400 90v90M400 230v90" /><path d="M400 320v-60a60 60 0 0 0-60 60M290 210h50a50 50 0 0 1-50 50M160 210v54a54 54 0 0 0 54-54" />
    <path className="oro-l" d="M90 56h440M90 46v20M530 46v20M290 50v12M400 50v12M56 90v230M46 90h20M46 320h20" /><path className="tenue" d="M300 190l90-90M300 150l50-50M320 200l70-70M350 200l40-40M300 110l10-10" />
    <path className="punteada" d="M370 350v-60l80-20v-120h40" /><Marca n={1} x={190} y={56} /><Marca n={2} x={345} y={146} /><Marca n={3} x={492} y={150} /></>,
  inmobiliaria: <><path className="ancha" d="M40 70l240-30 20 130-246 32zM320 36l250-26 24 122-256 34zM60 242l246-32 20 138H76zM346 206l254-34 10 176H366z" /><path d="M120 60l18 130M200 50l20 130M404 28l20 128M488 18l22 126M144 231l12 117M226 220l12 128M432 194l8 154M518 183l6 165" />
    <path className="punteada" d="M30 222l300-38 290-38M310 30l38 330" /><path className="cara oro-l" d="M432 194l86-11 6 165h-84z" /><path className="oro-l" d="M452 290v-44l24-20 24 20v44zM470 290v-24h12v24" />
    <path className="oro-l" d="M200 40l80-10M200 32v14M280 24v14" /><Marca n={1} x={240} y={108} /><Marca n={2} x={338} y={190} /><Marca n={3} x={478} y={186} /></>,
  finance: <><g transform="translate(-14 76) scale(.56)"><Auto /></g><path d="M420 40h120l32 32v128H420zM540 40v32h32M444 86h76M444 108h104M444 130h104" /><path className="oro-l" d="M444 172l16-16 12 18 14-22 14 20h24" />
    <path className="punteada" d="M330 130c30-44 50-50 78-50M410 180c-40 44-60 40-82 26" /><path d="M60 350h540" /><path className="oro-l" d="M150 350v-64h40v64M226 350v-52h40v52M302 350v-40h40v40M378 350v-28h40v28M454 350v-16h40v16" /></>,
};
export default function Dibujo({ slug }: { slug: string }) {
  return <svg className="dibujo" viewBox="0 0 640 370" aria-hidden="true">{DIBUJOS[slug]}</svg>;
}

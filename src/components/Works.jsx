import { useId, useRef, useState } from 'react';
import varanda from '../assets/casamento_isabele/IMG_1670.JPG.jpeg';
import veu from '../assets/casamento_isabele/IMG_1676.JPG.jpeg';
import casal from '../assets/casamento_isabele/IMG_1582.JPG.jpeg';
import brinde from '../assets/casamento_isabele/IMG_1359.JPG.jpeg';
import buque from '../assets/casamento_isabele/IMG_1666.JPG.jpeg';
import jardim from '../assets/casamento_bianca/IMG_9296.JPG.jpeg';
import porta from '../assets/casamento_bianca/IMG_9369.JPG.jpeg';
import perfil from '../assets/casamento_bianca/IMG_9312.JPG.jpeg';
import carro from '../assets/casamento_bianca/IMG_9413.JPG.jpeg';
import escada from '../assets/casamento_bianca/IMG_9203.JPG.jpeg';

import folhagem from '../assets/ensaio_anajulia/IMG_7217.JPG.jpeg';
import estrada from '../assets/ensaio_anajulia/IMG_7055.JPG.jpeg';
import trilha from '../assets/ensaio_anajulia/IMG_7388.JPG.jpeg';
import campo from '../assets/ensaio_anajulia/IMG_6222.JPG.jpeg';
import espelho from '../assets/ensaio_anajulia/IMG_6644.JPG.jpeg';
import detalhe from '../assets/ensaio_anajulia/IMG_7029.JPG.jpeg';

import altar from '../assets/casamento_mariaclara/IMG_5665.JPG.jpeg';
import corredor from '../assets/casamento_mariaclara/IMG_5135.JPG.jpeg';
import robe from '../assets/casamento_mariaclara/IMG_5082.JPG.jpeg';
import piscina from '../assets/casamento_mariaclara/IMG_4936.JPG.jpeg';
import orquideas from '../assets/casamento_mariaclara/IMG_5235.JPG.jpeg';

const luaNovaPhotos = [
  { src: orquideas, alt: 'Noiva segurando um buquê de orquídeas roxas e rosas' },
  { src: altar, alt: 'Noivos abraçados diante do altar entre arranjos de flores', blurredBackground: true },
  { src: corredor, alt: 'Noiva sorrindo de costas em um corredor de madeira' },
  { src: robe, alt: 'Noiva de robe branco junto à porta de madeira' },
  { src: piscina, alt: 'Noiva sorrindo ao lado da piscina ao entardecer' },
];

const ritualPhotos = [
  { src: folhagem, alt: 'Mulher de camisa branca diante da folhagem' },
  { src: estrada, alt: 'Mulher sentada em um banco na estrada de terra' },
  { src: trilha, alt: 'Retrato junto às árvores à beira da trilha' },
  { src: campo, alt: 'Retrato em preto e branco no campo com a mão no cabelo', blurredBackground: true },
  { src: espelho, alt: 'Reflexo da mulher de vestido bordado em um espelho na grama' },
  { src: detalhe, alt: 'Detalhe em preto e branco do colar e da tatuagem memento mori' },
];

const horizontePhotos = [
  { src: casal, alt: 'Casal ao pôr do sol com o véu iluminado', position: 'object-[50%_35%]' },
  { src: varanda, alt: 'Noiva de robe sorrindo ao sol junto à varanda', position: 'object-[50%_10%]' },
  { src: veu, alt: 'Retrato em preto e branco da noiva com véu entre flores', position: 'object-[50%_25%]' },
  { src: brinde, alt: 'Noiva e madrinhas brindando ao ar livre' },
  { src: buque, alt: 'Noiva sorrindo com um buquê de flores brancas', position: 'object-[50%_15%]' },
];

const biancaPhotos = [
  { src: jardim, alt: 'Noiva com buquê de rosas brancas no jardim' },
  { src: porta, alt: 'Noiva na entrada, entre a porta de madeira e a parede de tijolos' },
  { src: perfil, alt: 'Retrato em preto e branco da noiva de perfil com véu' },
  { src: carro, alt: 'Noiva sentada no carro com o buquê no colo' },
  { src: escada, alt: 'Noiva apoiada no corrimão da escada' },
];

function PhotoCarousel({ photos, number, title, caption, className, fitPhoto = false }) {
  const titleId = useId();
  const [current, setCurrent] = useState(0);
  const start = useRef(null);

  function move(step) {
    setCurrent(index => (index + step + photos.length) % photos.length);
  }

  function endSwipe(event) {
    if (!start.current) return;
    const dx = event.clientX - start.current.x;
    const dy = event.clientY - start.current.y;
    start.current = null;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) {
      move(dx < 0 ? 1 : -1);
    }
  }

  return (
    <div
      role="group" aria-roledescription="carrossel" aria-labelledby={titleId}
      className={`relative overflow-hidden bg-brand-dark group reveal touch-pan-y touch-pinch-zoom text-brand-offwhite ${className}`}
      onPointerDown={event => {
        if (event.isPrimary && event.button === 0) {
          start.current = { x: event.clientX, y: event.clientY };
        }
      }}
      onPointerUp={endSwipe}
      onPointerCancel={() => { start.current = null; }}
      onKeyDown={event => {
        if (event.key === 'ArrowLeft') move(-1);
        if (event.key === 'ArrowRight') move(1);
      }}
    >
      {photos.map(({ src, alt, position = 'object-center', blurredBackground }, index) => (
        <div key={src} aria-hidden={index !== current}
          className={`absolute inset-0 motion-safe:transition-opacity duration-500 ${index === current ? 'opacity-100' : 'opacity-0'}`}>
          {blurredBackground && (
            <img src={src} alt="" draggable={false} loading="lazy"
              className="absolute inset-0 size-full object-cover scale-125 blur-xl" />
          )}
          <img src={src} alt={alt} draggable={false} loading="lazy"
            className={`relative size-full ${fitPhoto ? 'object-contain' : 'object-cover'} ${position}`}
          />
        </div>
      ))}
      <span className="absolute top-5 left-6 font-mono text-[10px] tracking-widest drop-shadow-md">{number}</span>
      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-brand-black/85 to-transparent px-5 pt-16 pb-5">
        <div className="opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 motion-safe:transition-opacity">
          <p className="font-mono text-[10px] tracking-[0.2em] uppercase mb-1">{caption}</p>
          <h3 id={titleId} className="font-display text-2xl font-light">{title}</h3>
        </div>
        <div className="flex items-center justify-between mt-2">
          <span aria-live="polite" aria-atomic="true" className="font-mono text-xs tracking-widest">
            <span className="sr-only">Foto </span>0{current + 1} / 0{photos.length}
          </span>
          <div className="flex gap-2">
            {[-1, 1].map(step => (
              <button key={step} type="button" aria-label={step === -1 ? 'Foto anterior' : 'Próxima foto'}
                onClick={() => move(step)}
                className="grid size-11 place-items-center rounded-full border border-white/60 bg-black/20 hover:bg-brand-offwhite hover:text-brand-black transition-colors focus-visible:outline-2 focus-visible:outline-offset-2">
                <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className={step === -1 ? 'rotate-180' : ''}>
                  <path d="M3 12h18m-7-7 7 7-7 7" />
                </svg>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Works() {
  return (
    <section className="py-[120px] px-6 lg:px-14" id="works">
      <div className="flex items-end justify-between mb-20 reveal">
        <div>
          <p className="font-mono text-[10px] tracking-[0.2em] uppercase text-brand-mid flex items-center gap-3 before:content-[''] before:block before:w-6 before:h-[1px] before:bg-brand-mid">
            Portfólio
          </p>
          <h2 className="font-display text-[clamp(40px,4vw,64px)] font-light leading-[1.1] tracking-[-0.01em] mt-4">
            Trabalhos<br/><em className="italic font-light">selecionados</em>
          </h2>
        </div>
        <a href="#" className="font-mono text-[11px] tracking-[0.12em] uppercase text-brand-mid flex items-center gap-2 border-b border-brand-border pb-[2px] transition-all hover:text-brand-black hover:gap-3">
          Ver todos <span className="text-sm">→</span>
        </a>
      </div>

      {/* Grelha (Grid) Assimétrica */}
      <div className="@container grid grid-cols-1 md:grid-cols-12 gap-6">
        
        <PhotoCarousel
          number="01"
          photos={horizontePhotos}
          title={<em>Isabele &amp; Matheus</em>}
          caption="Cobertura de casamento · 2026"
          className="md:col-span-7 aspect-[4/5] md:aspect-[16/10]"
        />

        <PhotoCarousel
          number="02"
          photos={biancaPhotos}
          title={<em>Bianca &amp; Rafael</em>}
          caption="Cobertura de casamento · 2026"
          className="md:col-span-5 aspect-[4/5] reveal-delay-1"
        />

        <PhotoCarousel
          number="03"
          photos={luaNovaPhotos}
          title={<em>Maria Clara &amp; Winicius</em>}
          caption="Cobertura de casamento · 2026"
          fitPhoto
          className="md:col-span-4 w-full md:w-[34cqw] aspect-[1080/1616] self-center reveal-delay-2"
        />

        <PhotoCarousel
          number="04"
          photos={ritualPhotos}
          title={<em>Ana Júlia</em>}
          caption="Ensaio fotográfico · 2026"
          fitPhoto
          className="md:col-span-8 w-full aspect-[1080/1616] max-w-[80%] md:max-w-[34cqw] place-self-center reveal-delay-3"
        />

      </div>
    </section>
  );
}

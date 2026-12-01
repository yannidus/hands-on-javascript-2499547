import { useEffect, useState } from 'react';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import Eyebrow from './components/Eyebrow.jsx';
import Button from './components/Button.jsx';
import Img from './components/Img.jsx';
import BeanWatermark from './components/BeanWatermark.jsx';
import { LogoArt } from './components/Logo.jsx';
import { STORY } from './data/content.js';
import useReveal from './useReveal.js';
import url from './url.js';

/** Thin gold bar under the header showing how far through the story the reader is. Decorative. */
function ReadingProgress() {
  const [p, setP] = useState(0);
  useEffect(() => {
    const on = () => {
      const h = document.documentElement;
      const max = h.scrollHeight - h.clientHeight;
      setP(max > 0 ? Math.min(1, h.scrollTop / max) : 0);
    };
    on();
    window.addEventListener('scroll', on, { passive: true });
    window.addEventListener('resize', on);
    return () => {
      window.removeEventListener('scroll', on);
      window.removeEventListener('resize', on);
    };
  }, []);
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[3px]">
      <div className="h-full origin-left bg-gradient-to-r from-gold via-[#E6D3A3] to-gold" style={{ transform: `scaleX(${p})` }} />
    </div>
  );
}

function Stats({ items, light }) {
  return (
    <dl className={`mt-10 grid gap-px overflow-hidden rounded-2xl border ${light ? 'border-fg/20 bg-fg/15' : 'border-accent/30 bg-accent/25'} ${items.length > 1 ? 'grid-cols-1 sm:grid-cols-3' : 'grid-cols-1'}`}>
      {items.map(([value, label]) => (
        <div key={label} className={`${light ? 'bg-bg' : 'bg-bg/95'} px-5 py-5`}>
          <dt className="sr-only">{label}</dt>
          <dd>
            <span className={`block font-display text-[clamp(2rem,3.6vw,2.75rem)] font-semibold leading-none ${light ? 'text-hi' : 'emph'}`}>{value}</span>
            <span className="mt-2 block text-sm text-fg/80">{label}</span>
          </dd>
        </div>
      ))}
    </dl>
  );
}

function Quote({ text }) {
  return (
    <div className="tone-dark bean-bg lux relative overflow-hidden border-y border-accent/20 py-20 md:py-28">
      <figure className="container-site reveal relative text-center">
        <span aria-hidden="true" className="block font-display text-7xl leading-none text-accent/60 md:text-8xl">&ldquo;</span>
        <blockquote className="mx-auto -mt-4 max-w-4xl text-balance font-display text-[clamp(1.75rem,4vw,3.25rem)] font-light uppercase leading-tight tracking-[-0.01em] text-head">
          {text}
        </blockquote>
        <div aria-hidden="true" className="gold-line mx-auto mt-10 max-w-xs" />
      </figure>
    </div>
  );
}

export default function Story() {
  useReveal();
  const home = url('/');
  return (
    <>
      <ReadingProgress />
      <Header base={home} />
      <main id="main" tabIndex={-1} className="outline-none">
        {/* Hero: full screen over the hills */}
        <section aria-labelledby="story-title" className="tone-dark relative isolate flex min-h-[100svh] flex-col overflow-hidden">
          <Img src="/img/highlands" alt="" priority sizes="100vw" width={1024} height={1820} position="center 35%" className="absolute inset-0 -z-20 h-full w-full" />
          <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgb(18_33_28/0.72)_0%,rgb(18_33_28/0.55)_40%,rgb(18_33_28/0.92)_78%,#12211C_100%)]" />
          <div className="container-site relative flex flex-1 flex-col justify-center pb-16 text-center" style={{ paddingTop: 'calc(env(safe-area-inset-top) + 8rem)' }}>
            <Eyebrow className="reveal justify-center">Our story</Eyebrow>
            <h1 id="story-title" className="display reveal mx-auto mt-6 max-w-5xl text-[clamp(2.6rem,7vw,6rem)]">
              Great coffee begins <span className="emph block">with great people.</span>
            </h1>
            <div className="gold-line reveal mx-auto mt-10 max-w-md" />
            <div className="reveal mx-auto mt-10 max-w-2xl space-y-5 text-lg leading-relaxed text-fg/90 md:text-xl" style={{ '--reveal-delay': '120ms' }}>
              <p>
                Every great cup of coffee has a beginning. Ours begins in the green hills of Rwanda, where the morning sun
                touches the mountains, where coffee trees flourish, and where women are cultivating something far greater
                than coffee.
              </p>
              <p className="font-display text-2xl font-medium text-accent md:text-3xl">
                They are cultivating opportunity. Independence. A future.
              </p>
              <p>This is their story, and it is the story behind every Bean Box cup.</p>
            </div>
            <a href="#chapter-01" className="reveal mx-auto mt-12 inline-flex min-h-11 flex-col items-center gap-2 text-xs font-semibold uppercase tracking-eyebrow text-fg/80 hover:text-accent" style={{ '--reveal-delay': '240ms' }}>
              Begin the story
              <span aria-hidden="true" className="grid h-11 w-11 place-items-center rounded-full border border-accent/60 text-accent">↓</span>
            </a>
          </div>

          {/* Chapter index */}
          <nav aria-label="Chapters" className="relative border-t border-accent/25 bg-bg/70 backdrop-blur">
            <ol className="container-site no-scrollbar flex gap-1 overflow-x-auto py-3 lg:grid lg:grid-cols-7 lg:overflow-visible" tabIndex={0}>
              {STORY.map((c) => (
                <li key={c.n} className="shrink-0 lg:shrink">
                  <a href={`#chapter-${c.n}`} className="flex min-h-11 items-center gap-2 rounded-full px-3 text-xs font-medium uppercase tracking-[0.12em] text-fg/80 hover:bg-accent/10 hover:text-accent lg:flex-col lg:items-start lg:gap-1 lg:rounded-xl lg:py-2">
                    <span className="font-display text-sm font-semibold text-accent">{c.n}</span>
                    <span className="whitespace-nowrap lg:whitespace-normal lg:leading-snug">{c.title}</span>
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        </section>

        {STORY.map((c, i) => {
          const light = i % 2 === 1;
          const paras = Array.isArray(c.text) ? c.text : [c.text];
          return (
            <div key={c.n}>
              <section
                id={`chapter-${c.n}`}
                aria-labelledby={`chapter-${c.n}-title`}
                className={`${light ? 'tone-light bean-bg lux' : 'tone-dark bean-bg lux'} relative overflow-hidden py-24 md:py-32`}
              >
                {/* Oversized numeral behind the chapter */}
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute -top-6 select-none font-display text-[clamp(12rem,30vw,26rem)] font-extralight leading-none text-accent/[0.07] ${i % 2 ? 'left-[-2vw]' : 'right-[-2vw]'}`}
                >
                  {c.n}
                </span>
                <div className="container-site relative grid items-center gap-14 lg:grid-cols-[1fr_1.05fr] lg:gap-20">
                  <div className={`reveal relative ${i % 2 ? 'lg:order-2' : ''}`}>
                    <div aria-hidden="true" className={`absolute -inset-3 border border-accent/50 md:-inset-4 ${i % 2 ? 'translate-x-3 translate-y-3 md:translate-x-5 md:translate-y-5' : '-translate-x-3 translate-y-3 md:-translate-x-5 md:translate-y-5'}`} />
                    <div className="relative overflow-hidden shadow-[0_40px_80px_-30px_rgb(0_0_0/0.65)]">
                      <Img
                        src={c.image.src}
                        alt={c.image.alt}
                        label={c.image.label}
                        position={c.image.position}
                        sizes="(min-width: 1024px) 45vw, 100vw"
                        width={1440}
                        height={1800}
                        className={`aspect-[4/5] ${c.image.contain ? 'bg-[radial-gradient(circle_at_50%_40%,#2a4a3d,#12211C)]' : ''}`}
                        imgClassName={c.image.contain ? 'h-full w-full object-contain p-8' : 'h-full w-full object-cover'}
                      />
                    </div>
                    <span className={`absolute -bottom-6 ${i % 2 ? '-left-2' : '-right-2'} grid h-20 w-20 place-items-center rounded-full border border-accent/60 bg-bg font-display text-2xl font-light text-accent shadow-lg md:h-24 md:w-24 md:text-3xl`} aria-hidden="true">
                      {c.n}
                    </span>
                  </div>

                  <div className="reveal" style={{ '--reveal-delay': '120ms' }}>
                    <p className="flex items-center gap-4 text-xs font-semibold uppercase tracking-eyebrow text-accent">
                      <span aria-hidden="true" className="h-px w-10 bg-accent" />
                      Chapter {c.n}
                    </p>
                    <h2 id={`chapter-${c.n}-title`} className="mt-5 text-balance font-display text-[clamp(1.9rem,3.6vw,3rem)] font-bold uppercase leading-[1.05] text-head">
                      {c.title}
                    </h2>
                    <div className="my-8 h-px w-24 bg-accent" />
                    <div className="max-w-xl space-y-5 leading-relaxed text-fg/90">
                      {paras.map((t, k) => (
                        <p key={t} className={k === 0 ? 'text-xl font-medium text-fg md:text-[1.4rem] md:leading-relaxed' : 'text-lg'}>
                          {t}
                        </p>
                      ))}
                    </div>
                    {c.stats && <Stats items={c.stats} light={light} />}
                  </div>
                </div>
              </section>
              {c.quote && <Quote text={c.quote} />}
            </div>
          );
        })}

        {/* Closing, over the hand-picking photo */}
        <section aria-labelledby="legacy-title" className="tone-dark relative isolate overflow-hidden py-28 md:py-40">
          <Img src="/img/story-women-picking" alt="" sizes="100vw" width={716} height={428} position="40% 55%" className="absolute inset-0 -z-20 h-full w-full" />
          <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,rgb(18_33_28/0.78)_0%,rgb(18_33_28/0.93)_60%,#12211C_100%)]" />
          <BeanWatermark className="-left-24 top-16 hidden w-[22rem] lg:block" />
          <div className="container-site relative">
            <div className="reveal mx-auto max-w-3xl text-center">
              <Eyebrow className="justify-center">A legacy in every cup</Eyebrow>
              <h2 id="legacy-title" className="display mt-6 text-[clamp(2.4rem,5.4vw,4.5rem)]">
                More than coffee. <span className="emph block">A legacy in every cup.</span>
              </h2>
              <div className="gold-line mx-auto my-10 max-w-sm" />
            </div>
            <div className="reveal mx-auto max-w-2xl space-y-6 text-center text-lg leading-relaxed text-fg/90 md:text-xl" style={{ '--reveal-delay': '120ms' }}>
              <p>
                Our ambition reaches beyond serving great coffee. We want to celebrate Rwanda&rsquo;s coffee heritage,
                recognise the people behind it and use innovation to bring their stories to the world. Technology should
                create opportunities, progress should include people, and success should be shared.
              </p>
              <p>
                From the hills of Rwanda to coffee lovers around the world, every bean carries a story, and every cup is a
                connection.
              </p>
            </div>
            <div className="reveal mx-auto mt-16 max-w-xl text-center">
              <LogoArt variant="full" className="mx-auto w-[180px] text-head" />
              <p className="mt-6 font-display text-lg font-medium uppercase tracking-[0.14em] text-accent md:text-xl">
                Rooted in Rwanda. Powered by innovation. Inspired by people.
              </p>
            </div>
          </div>
        </section>

        <section aria-labelledby="story-cta" className="tone-light bean-bg lux py-20 text-center md:py-28">
          <div className="container-site reveal">
            <h2 id="story-cta" className="display mx-auto max-w-3xl text-[clamp(2.2rem,4.8vw,3.75rem)]">
              Taste the story <span className="emph">for yourself.</span>
            </h2>
            <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Button href={`${home}#menu`} size="lg">See the menu</Button>
              <Button href={`${home}#programs`} variant="white" size="lg">Become a Partner</Button>
            </div>
          </div>
        </section>
      </main>
      <Footer base={home} />
    </>
  );
}

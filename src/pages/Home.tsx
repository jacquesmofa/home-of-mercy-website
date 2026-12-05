import { Link } from 'react-router-dom';
import home from '../content/pages/home.json';
import services from '../content/pages/services.json';
import gallery from '../content/gallery.json';
import Img from '../components/Img';
import Kicker from '../components/Kicker';
import Doorway from '../components/Doorway';

function Hero() {
  const h = home.hero;
  return (
    <section className="relative overflow-hidden bg-porcelain pt-20">
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-2 bg-cobalt" />
      <div className="wrap relative grid items-center gap-12 pb-16 pt-8 lg:grid-cols-12 lg:pb-24">
        <div className="lg:col-span-6">
          <Kicker className="rise">{h.kicker}</Kicker>
          <h1 className="rise rise-2 mt-6 text-[clamp(3rem,7vw,5.6rem)]">
            {h.title} <em>{h.titleAccent}</em>
          </h1>
          <p className="rise rise-3 mt-7 max-w-lg text-lg leading-relaxed text-slate">{h.text}</p>
          <div className="rise rise-4 mt-9 flex flex-wrap gap-3">
            <Link to={h.primary.to} className="btn-cobalt">{h.primary.label} <i className="ri-arrow-right-line" aria-hidden="true" /></Link>
            <Link to={h.secondary.to} className="btn-soft">{h.secondary.label}</Link>
          </div>
        </div>
        <div className="relative mx-auto w-full max-w-md lg:col-span-6 lg:max-w-none">
          <Doorway size={600} className="-bottom-4 left-1/2 -translate-x-1/2" />
          <div className="relative mx-auto aspect-[3/4] w-full max-w-[26rem]">
            <div className="door absolute inset-0 bg-cobalt-pale shadow-[0_40px_80px_-40px_rgba(22,28,44,.7)]">
              <Img src={h.image} alt={h.imageAlt} priority width={900} ratio={1.33} sizes="(min-width: 1024px) 34vw, 80vw" className="h-full w-full object-cover" />
            </div>
            {/* Signature: the door swings open once on arrival (skipped for reduced motion) */}
            <div aria-hidden="true" className="door-leaf door absolute inset-0 z-10 bg-cobalt">
              <span className="absolute right-6 top-1/2 h-4 w-4 rounded-full bg-marigold shadow" />
              <span className="absolute inset-x-8 top-14 h-[38%] rounded-t-[1.5rem] border-2 border-white/20" />
              <span className="absolute inset-x-8 bottom-10 h-[30%] rounded border-2 border-white/20" />
            </div>
          </div>
          <p className="relative mx-auto -mt-1 w-fit rounded-b-xl bg-marigold px-6 py-2.5 font-serif text-lg font-bold text-ink">{h.mat}</p>
        </div>
      </div>
      <div aria-hidden="true" className="h-px bg-hairline" />
    </section>
  );
}

function Promise() {
  const p = home.promise;
  return (
    <section className="bg-porcelain py-16">
      <div className="wrap">
        <h2 className="sr-only">{p.heading}</h2>
        <ul className="grid gap-10 md:grid-cols-3 md:gap-0 md:divide-x md:divide-hairline">
          {p.items.map((it, i) => (
            <li key={it.title} data-reveal data-reveal-delay={String(i + 1)} className="md:px-10 md:first:pl-0">
              <span className="plate text-cobalt">No. {String(i + 1).padStart(2, '0')}</span>
              <p className="mt-3 font-serif text-3xl font-bold">{it.title}</p>
              <p className="mt-2 text-slate">{it.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Food() {
  const f = home.food;
  return (
    <section className="relative overflow-hidden bg-ink py-24 text-porcelain">
      <div aria-hidden="true" className="absolute -right-40 top-1/2 h-[34rem] w-[34rem] -translate-y-1/2 rounded-full bg-cobalt/25 blur-3xl" />
      <div className="wrap relative grid items-center gap-14 lg:grid-cols-12">
        <div className="lg:col-span-5" data-reveal>
          <div className="door relative mx-auto aspect-[4/5] max-w-md border-[6px] border-ink-2 bg-ink-2">
            <Img src={f.image} alt={f.imageAlt} width={900} ratio={1.25} sizes="(min-width: 1024px) 36vw, 90vw" className="h-full w-full object-cover" />
          </div>
        </div>
        <div className="lg:col-span-7" data-reveal data-reveal-delay="1">
          <Kicker light>{f.kicker}</Kicker>
          <h2 className="mt-5 text-[clamp(2.4rem,5vw,4rem)] text-porcelain">{f.heading}</h2>
          <p className="mt-5 max-w-xl text-lg text-porcelain/75">{f.text}</p>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2">
            {f.points.map((p) => (
              <li key={p} className="flex items-start gap-3 rounded-2xl bg-white/5 p-4"><i className="ri-home-heart-fill mt-0.5 text-marigold" aria-hidden="true" /><span>{p}</span></li>
            ))}
          </ul>
          <Link to={f.cta.to} className="btn-marigold mt-9">{f.cta.label} <i className="ri-arrow-right-line" aria-hidden="true" /></Link>
        </div>
      </div>
    </section>
  );
}

function Services() {
  const s = home.services;
  return (
    <section className="bg-porcelain-2 py-24">
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-6" data-reveal>
          <div>
            <Kicker>{s.kicker}</Kicker>
            <h2 className="mt-5 max-w-2xl text-[clamp(2.4rem,5vw,4rem)]">{s.heading}</h2>
          </div>
          <Link to="/programs" className="btn-soft">{s.link} <i className="ri-arrow-right-line" aria-hidden="true" /></Link>
        </div>
        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.items.map((it, i) => (
            <li key={it.id} data-reveal data-reveal-delay={String((i % 3) + 1)}>
              <Link to={it.link || `/programs#${it.id}`} className="soft-zoom group flex h-full flex-col overflow-hidden rounded-2xl border-2 border-hairline bg-white transition-colors hover:border-cobalt">
                <div className="door-sm m-3 mb-0 aspect-[16/10] bg-cobalt-pale">
                  <Img src={it.image} alt="" width={600} ratio={0.62} sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 90vw" className="h-full w-full object-cover" />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-center justify-between gap-3"><span className="plate text-cobalt">No. {String(i + 1).padStart(2, '0')}</span><span className="kicker !text-slate">{it.area}</span></div>
                  <h3 className="mt-4 text-2xl transition-colors group-hover:text-cobalt">{it.title}</h3>
                  <p className="mt-2 text-slate">{it.text}</p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Quote() {
  const q = home.story;
  return (
    <section className="relative overflow-hidden bg-cobalt py-24 text-white">
      <Doorway size={700} className="-bottom-2 left-1/2 -translate-x-1/2 opacity-40" />
      <figure className="wrap relative max-w-4xl text-center" data-reveal>
        <span aria-hidden="true" className="block font-serif text-8xl leading-none text-marigold">{q.quoteMark}</span>
        <blockquote className="font-serif text-[clamp(1.8rem,3.6vw,2.9rem)] font-semibold leading-snug">{q.text}</blockquote>
        <figcaption className="kicker mt-8 !text-marigold-pale">{q.attribution}</figcaption>
      </figure>
    </section>
  );
}

function GalleryRow() {
  const g = home.gallery;
  const photos = gallery.albums.flatMap((a) => a.photos.map((p) => ({ ...p, album: a.slug }))).slice(0, 5);
  return (
    <section className="bg-porcelain py-24">
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-6" data-reveal>
          <div>
            <Kicker>{g.kicker}</Kicker>
            <h2 className="mt-5 text-[clamp(2.4rem,5vw,4rem)]">{g.heading}</h2>
          </div>
          <Link to="/gallery" className="btn-soft">{g.link} <i className="ri-arrow-right-line" aria-hidden="true" /></Link>
        </div>
        <ul className="mt-12 grid grid-cols-2 items-end gap-4 md:grid-cols-5">
          {photos.map((p, i) => (
            <li key={p.src} data-reveal data-reveal-delay={String((i % 3) + 1)} className={i === 4 ? 'hidden md:block' : ''}>
              <Link to={`/gallery/${p.album}`} className={`soft-zoom door block bg-cobalt-pale ${i % 2 ? 'aspect-[3/4]' : 'aspect-[3/5]'}`}>
                <Img src={p.src} alt={p.alt} width={500} sizes="(min-width: 768px) 20vw, 50vw" className="h-full w-full object-cover" />
              </Link>
            </li>
          ))}
        </ul>
        {gallery.note && <p className="mt-5 text-xs text-slate">{gallery.note}</p>}
      </div>
    </section>
  );
}

function Invite() {
  const v = home.invite;
  return (
    <section className="relative overflow-hidden bg-marigold py-24 text-ink">
      <Doorway size={640} className="-bottom-1 left-1/2 -translate-x-1/2 opacity-30" />
      <div className="wrap relative text-center" data-reveal>
        <h2 className="mx-auto max-w-3xl text-[clamp(2.5rem,5.5vw,4.4rem)] text-ink">{v.heading}</h2>
        <p className="mx-auto mt-5 max-w-xl text-lg text-ink/80">{v.text}</p>
        <div className="mt-9 flex flex-wrap justify-center gap-3">
          <Link to={v.primary.to} className="btn-cobalt">{v.primary.label} <i className="ri-arrow-right-line" aria-hidden="true" /></Link>
          <Link to={v.secondary.to} className="btn-soft">{v.secondary.label}</Link>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <Hero />
      <Promise />
      <Food />
      <Services />
      <Quote />
      <GalleryRow />
      <Invite />
    </>
  );
}

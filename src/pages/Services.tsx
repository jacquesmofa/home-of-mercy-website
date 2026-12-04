import { Link } from 'react-router-dom';
import page from '../content/pages/services.json';
import PageHero from '../components/PageHero';
import Img from '../components/Img';

/** Programs as a building directory: a numbered plate, a doorway photo and what happens inside. */
export default function Services() {
  return (
    <>
      <PageHero {...page.hero} />
      <nav aria-label={page.hero.kicker} className="sticky top-[72px] z-30 border-b border-hairline bg-porcelain/95 backdrop-blur">
        <ul className="wrap flex gap-2 overflow-x-auto py-3 [mask-image:linear-gradient(to_right,#000_88%,transparent)]">
          {page.items.map((it, i) => (
            <li key={it.id} className="shrink-0"><a href={`#${it.id}`} className="inline-flex items-center gap-2 rounded-lg px-3 py-1.5 text-sm font-bold hover:bg-cobalt-pale"><span className="text-cobalt">{String(i + 1).padStart(2, '0')}</span>{it.title}</a></li>
          ))}
        </ul>
      </nav>
      <section className="bg-porcelain py-16 md:py-24">
        <ol className="wrap divide-y-2 divide-hairline">
          {page.items.map((it, i) => (
            <li key={it.id} id={it.id} className="grid scroll-mt-36 gap-8 py-12 md:grid-cols-12 md:items-center" data-reveal>
              <div className="md:col-span-1"><span className="plate text-cobalt">No. {String(i + 1).padStart(2, '0')}</span></div>
              <div className="soft-zoom door-sm aspect-[4/3] bg-cobalt-pale md:col-span-4">
                <Img src={it.image} alt={it.imageAlt} width={700} ratio={0.75} sizes="(min-width: 768px) 33vw, 90vw" className="h-full w-full object-cover" />
              </div>
              <div className="md:col-span-7 md:pl-6">
                <p className="kicker">{it.area}</p>
                <h2 className="mt-2 text-[clamp(2rem,3.6vw,3rem)]">{it.title}</h2>
                <p className="mt-3 max-w-2xl text-lg text-slate">{it.text}</p>
                <ul className="mt-5 grid gap-2 sm:grid-cols-2">
                  {it.points.map((p) => (
                    <li key={p} className="flex items-start gap-2.5"><i className="ri-door-open-line mt-0.5 text-marigold" aria-hidden="true" /><span>{p}</span></li>
                  ))}
                </ul>
                {it.link && <Link to={it.link} className="btn-cobalt mt-6">{it.title} <i className="ri-arrow-right-line" aria-hidden="true" /></Link>}
              </div>
            </li>
          ))}
        </ol>
        <p className="wrap mt-10 text-slate" data-reveal>{page.note}</p>
      </section>
    </>
  );
}

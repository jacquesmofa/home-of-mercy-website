import page from '../content/pages/food.json';
import PageHero from '../components/PageHero';
import Kicker from '../components/Kicker';
import Img from '../components/Img';
import { contact, mailHref, telHref } from '../lib/contact';

export default function Food() {
  const f = page;
  return (
    <>
      <PageHero {...f.hero} />
      <section className="bg-porcelain pb-24">
        <div className="wrap">
          <Kicker>{f.receive.heading}</Kicker>
          <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {f.receive.items.map((r, i) => (
              <li key={r.title} data-reveal data-reveal-delay={String((i % 3) + 1)} className="rounded-[2rem] bg-white p-7 shadow-[0_20px_50px_-35px_rgba(43,32,52,.5)]">
                <span className="flex h-14 w-12 items-end justify-center rounded-t-full bg-marigold-pale pb-2 text-2xl text-cobalt"><i className={r.icon} aria-hidden="true" /></span>
                <h3 className="mt-5 text-2xl">{r.title}</h3>
                <p className="mt-2 text-slate">{r.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section className="bg-ink py-24 text-porcelain">
        <div className="wrap grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-4" data-reveal>
            <h2 className="text-[clamp(2.4rem,5vw,3.6rem)] text-porcelain">{f.visit.heading}</h2>
            <p className="mt-5 rounded-2xl bg-white/5 p-5 text-porcelain/80">{f.visit.note}</p>
            {(contact.phone || contact.email) && (
              <div className="mt-6 flex flex-col gap-2">
                {contact.phone && <a className="btn-marigold self-start" href={telHref(contact.phone)}><i className="ri-phone-fill" aria-hidden="true" />{contact.phone}</a>}
                {contact.email && <a className="link !text-marigold" href={mailHref(contact.email)}>{contact.email}</a>}
              </div>
            )}
          </div>
          <ol className="relative space-y-10 border-l border-white/15 pl-10 lg:col-span-7 lg:col-start-6">
            {f.visit.steps.map((s, i) => (
              <li key={s.title} data-reveal data-reveal-delay={String(i + 1)} className="relative">
                <span className="absolute -left-[3.55rem] top-0 flex h-9 w-9 items-center justify-center rounded-full bg-marigold font-serif text-lg text-ink">{i + 1}</span>
                <h3 className="text-3xl text-porcelain">{s.title}</h3>
                <p className="mt-2 text-porcelain/75">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <section className="bg-porcelain py-24">
        <div className="wrap grid items-center gap-12 lg:grid-cols-2">
          <div className="door mx-auto aspect-[4/5] w-full max-w-md bg-cobalt-pale" data-reveal>
            <Img src={f.seniors.image} alt={f.seniors.imageAlt} width={800} ratio={1.25} sizes="(min-width: 1024px) 40vw, 90vw" className="h-full w-full object-cover" />
          </div>
          <div data-reveal data-reveal-delay="1">
            <h2 className="text-[clamp(2.4rem,5vw,3.8rem)]">{f.seniors.heading}</h2>
            <p className="mt-5 text-lg text-slate">{f.seniors.text}</p>
            <div className="mt-12 rounded-[2rem] bg-marigold-pale p-8">
              <h2 className="text-3xl">{f.donate.heading}</h2>
              <ul className="mt-5 grid gap-2 sm:grid-cols-2">
                {f.donate.items.map((d) => <li key={d} className="flex gap-2"><i className="ri-heart-3-fill mt-0.5 text-cobalt" aria-hidden="true" />{d}</li>)}
              </ul>
              <p className="mt-5 text-slate">{f.donate.text}</p>
            </div>
          </div>
        </div>
      </section>
      <section className="bg-porcelain-2 py-24" aria-labelledby="partners-heading">
        <div className="wrap">
          <div className="max-w-3xl" data-reveal>
            <Kicker>{f.partners.kicker}</Kicker>
            <h2 id="partners-heading" className="mt-5 text-[clamp(2.2rem,4.6vw,3.4rem)]">{f.partners.heading}</h2>
            <p className="mt-5 text-lg text-slate">{f.partners.text}</p>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {f.partners.featured.map((p, i) => (
              <figure key={p.src} className="m-0" data-reveal data-reveal-delay={String(i + 1)}>
                <div className="door-sm aspect-[16/10] overflow-hidden bg-cobalt-pale">
                  <Img src={p.src} alt={p.alt} width={1200} sizes="(min-width: 768px) 45vw, 92vw" className="h-full w-full object-cover" />
                </div>
                <figcaption className="mt-4 flex items-start gap-3 text-lg font-semibold text-ink"><span className="plate shrink-0">No. {String(i + 1).padStart(2, '0')}</span>{p.caption}</figcaption>
              </figure>
            ))}
          </div>
          <ul className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {f.partners.items.map((p) => (
              <li key={p.src}>
                <figure className="m-0">
                  <div className="aspect-[4/3] overflow-hidden rounded-xl bg-cobalt-pale">
                    <Img src={p.src.replace(/\.jpg$/, '-800.jpg')} alt={p.alt} width={600} sizes="(min-width: 1024px) 22vw, 45vw" className="h-full w-full object-cover" />
                  </div>
                  <figcaption className="mt-2 text-sm text-slate">{p.caption}</figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section className="bg-porcelain pb-24">
        <div className="wrap grid grid-cols-3 items-end gap-4">
          {f.photos.map((p, i) => (
            <div key={p.src} className={`door bg-cobalt-pale ${i === 1 ? 'aspect-[3/5]' : 'aspect-[3/4]'}`} data-reveal data-reveal-delay={String(i + 1)}>
              <Img src={p.src} alt={p.alt} width={600} sizes="33vw" className="h-full w-full object-cover" />
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

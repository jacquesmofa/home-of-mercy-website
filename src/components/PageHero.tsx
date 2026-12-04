import Img from './Img';
import Kicker from './Kicker';
import Doorway from './Doorway';

/** Inner-page opener: porcelain light, bold grotesque title, photo in a doorway with lamplight behind it. */
export default function PageHero({ kicker, title, text, image, imageAlt }: { kicker?: string; title: string; text?: string; image?: string; imageAlt?: string }) {
  return (
    <section className="relative overflow-hidden bg-porcelain pt-20">
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-2 bg-cobalt" />
      <div className={`wrap relative grid items-end gap-12 pb-14 pt-10 md:pb-20 ${image ? 'lg:grid-cols-12' : ''}`}>
        <div className={image ? 'lg:col-span-7 lg:pb-10' : 'max-w-3xl'}>
          {kicker && <Kicker className="rise">{kicker}</Kicker>}
          <h1 className="rise rise-2 mt-5 text-[clamp(2.6rem,6vw,4.8rem)]">{title}</h1>
          {text && <p className="rise rise-3 mt-6 max-w-xl text-lg text-slate">{text}</p>}
        </div>
        {image && (
          <div className="relative lg:col-span-5">
            <Doorway size={440} className="-bottom-6 left-1/2 -translate-x-1/2" />
            <div className="rise rise-3 door relative mx-auto aspect-[4/5] max-w-sm bg-cobalt-pale shadow-[0_30px_60px_-30px_rgba(22,28,44,.55)]">
              <Img src={image} alt={imageAlt || ''} priority width={800} ratio={1.25} sizes="(min-width: 1024px) 30vw, 80vw" className="h-full w-full object-cover" />
            </div>
          </div>
        )}
      </div>
      <div aria-hidden="true" className="h-px bg-hairline" />
    </section>
  );
}

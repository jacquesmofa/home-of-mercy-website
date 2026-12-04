import { Link } from 'react-router-dom';
import page from '../content/pages/notfound.json';
import Doorway from '../components/Doorway';

export default function NotFound() {
  return (
    <section className="relative flex min-h-[80vh] items-center overflow-hidden bg-gradient-to-b from-marigold-pale to-porcelain pt-20">
      <Doorway size={620} className="-bottom-1 left-1/2 -translate-x-1/2 opacity-60" />
      <div className="wrap relative text-center">
        <p className="kicker">404</p>
        <h1 className="mt-4 text-[clamp(2.6rem,7vw,5rem)]">{page.title}</h1>
        <p className="mx-auto mt-4 max-w-lg text-lg text-slate">{page.text}</p>
        <Link to="/" className="btn-cobalt mt-8">{page.home}</Link>
      </div>
    </section>
  );
}

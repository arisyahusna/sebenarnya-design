import Link from 'next/link';
import FlipCard from './FlipCard';
import { articles, articleStatus } from '@/data/content';
import { agencyParts, articleHref } from '@/lib/articles';

// The 4 newest articles, shaped for the flip card
const latest = [...articles]
  .sort((a, b) => b.date.localeCompare(a.date))
  .slice(0, 4)
  .map((a) => ({
    title: a.title,
    summary: a.lead,
    image: a.image,
    alt: a.alt,
    tag: articleStatus[a.status],
    source: agencyParts(a.agency.name).short,
    href: articleHref(a),
  }));

export default function Latest() {
  return (
    <section className="popular container">
      <div className="section-head">
        <small className="section-label big-title"><span>Semakan Fakta Terkini</span></small>
      </div>
      <div className="popular-grid">
        {latest.map((post) => (
          <FlipCard key={post.href} post={post} />
        ))}
      </div>
      <div className="popular-more">
        <Link className="btn" href="/article">Lihat lagi</Link>
      </div>
    </section>
  );
}

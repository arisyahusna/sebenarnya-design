'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';

// Full-bleed photo card that flips to show the article summary and a "Read More" link.
// Mouse: flips on hover. Touch, click or keyboard: tap/click/Enter toggles it.
// `post` = { title, summary, image, alt, tag: { label, color }, source, href }
export default function FlipCard({ post }) {
  const [flipped, setFlipped] = useState(false);
  const frontBtnRef = useRef(null);
  const readRef = useRef(null);
  const byKeyboard = useRef(false);

  // Hover only for a real mouse, so a tap on a phone doesn't flip twice
  const hover = (on) => (e) => {
    if (e.pointerType === 'mouse') setFlipped(on);
  };

  const toggle = (e) => {
    if (e.target.closest('a')) return; // "Read More" just opens the article
    byKeyboard.current = e.detail === 0; // keyboard "clicks" have no click count
    setFlipped((f) => !f);
  };

  // Keyboard users: move focus to the side that is now showing
  useEffect(() => {
    if (!byKeyboard.current) return;
    byKeyboard.current = false;
    (flipped ? readRef : frontBtnRef).current?.focus();
  }, [flipped]);

  return (
    <article
      className={`flip-card card-popular${flipped ? ' flipped' : ''}`}
      onPointerEnter={hover(true)}
      onPointerLeave={hover(false)}
      onClick={toggle}
    >
      <div className="flip-inner">
        {/* Front: photo, verdict tag top-right, title over the bottom of the photo */}
        <div className="flip-face flip-front" inert={flipped}>
          <img className="flip-photo" src={post.image} alt={post.alt} loading="lazy" />
          <span className="flip-tag">
            <i style={{ background: post.tag.color }} />
            {post.tag.label}
          </span>
          <h3 className="flip-title">{post.title}</h3>
          <button
            ref={frontBtnRef}
            type="button"
            className="flip-toggle"
            aria-label={`Show summary: ${post.title}`}
          />
        </div>

        {/* Back: same photo with a frosted panel holding the source, summary and link */}
        <div className="flip-face flip-back" inert={!flipped}>
          <img className="flip-photo" src={post.image} alt="" loading="lazy" />
          <button type="button" className="flip-close" aria-label="Show front of card">
            <svg width="12" height="12" viewBox="0 0 14 14" aria-hidden="true">
              <path d="M1 1l12 12M13 1L1 13" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            </svg>
          </button>
          <div className="flip-panel">
            <small className="flip-source">{post.source}</small>
            <p className="flip-summary">{post.summary}</p>
            <Link ref={readRef} className="flip-read" href={post.href} aria-label={`Baca lebih lanjut: ${post.title}`}>
              <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true">
                <path d="M2 10L10 2M4 2h6v6" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}

import { useEffect, useState } from 'react';
import { RECRUITMENT } from '../../data/recruitment.js';

// Thin bar above the navbar. Content lives in src/data/recruitment.js
// (announcement). Closing it is remembered per term in localStorage.
export default function AnnouncementBar() {
  const a = RECRUITMENT.announcement;
  const url = RECRUITMENT.open && RECRUITMENT.applyUrl ? RECRUITMENT.applyUrl : RECRUITMENT.interestUrl;
  const key = `b4p-announcement-closed:${RECRUITMENT.term}`;
  const [closed, setClosed] = useState(true);

  useEffect(() => {
    try { setClosed(localStorage.getItem(key) === '1'); } catch { setClosed(false); }
  }, [key]);

  if (!a?.show || !url || closed) return null;

  const close = () => {
    setClosed(true);
    try { localStorage.setItem(key, '1'); } catch { /* private mode */ }
  };

  return (
    <div className="announce" role="region" aria-label="Announcement">
      <div className="announce__inner">
        <p className="announce__text">
          <span className="announce__long">{a.text}</span>
          <span className="announce__short">{a.short || a.text}</span>{' '}
          <a href={url} target="_blank" rel="noreferrer" className="announce__link">
            {RECRUITMENT.open ? 'Apply now' : a.linkText} <span aria-hidden="true">→</span>
          </a>
        </p>
        <button type="button" className="announce__close" onClick={close} aria-label="Close announcement">×</button>
      </div>
    </div>
  );
}

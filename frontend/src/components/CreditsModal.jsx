import { useEffect } from 'react';
import { ExternalLink, X } from 'lucide-react';
import { PHOTO_CREDITS } from '../credits.js';

export default function CreditsModal({ onClose }) {
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal" role="dialog" aria-modal="true" aria-labelledby="credits-title" onClick={(e) => e.stopPropagation()}>
        <header className="modal-head">
          <h3 id="credits-title">Photo credits</h3>
          <button className="icon-btn" onClick={onClose} aria-label="Close"><X size={18} /></button>
        </header>
        <p className="muted">All photos are from Wikimedia Commons and are used under the licenses below.</p>
        <ul className="credits">
          {PHOTO_CREDITS.map((c) => (
            <li key={c.subject}>
              <div>
                <strong>{c.subject}</strong>
                <span className="muted">{c.author} · {c.license}</span>
              </div>
              <a href={c.source} target="_blank" rel="noreferrer" aria-label={`Source for ${c.subject}`}>
                Source <ExternalLink size={14} />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

import { useEffect } from 'react';
import { AlertCircle, CheckCircle2, X } from 'lucide-react';

export default function Toast({ type = 'success', title, message, onClose }) {
  useEffect(() => {
    const timer = setTimeout(onClose, 4000);
    return () => clearTimeout(timer);
  }, [title, message, onClose]);

  const Icon = type === 'success' ? CheckCircle2 : AlertCircle;

  return (
    <div className={`toast toast-${type}`} role="status" aria-live="polite">
      <Icon size={22} className="toast-icon" />
      <div className="toast-text">
        <strong>{title}</strong>
        {message && <span>{message}</span>}
      </div>
      <button className="icon-btn" onClick={onClose} aria-label="Dismiss"><X size={16} /></button>
    </div>
  );
}

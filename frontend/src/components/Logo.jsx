export default function Logo({ light = false }) {
  return (
    <div className={`logo ${light ? 'logo-light' : ''}`}>
      <svg className="logo-mark" viewBox="0 0 40 40" aria-hidden="true">
        <rect width="40" height="40" rx="11" fill="currentColor" />
        <path d="M12 17h14v6a7 7 0 0 1-7 7 7 7 0 0 1-7-7v-6Z" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinejoin="round" />
        <path d="M26 19h1.5a3 3 0 0 1 0 6H26" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" />
        <path d="M16 9.5c-1 1.2 1 2.3 0 3.5M20 9.5c-1 1.2 1 2.3 0 3.5" fill="none" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
      <span className="logo-text">İTÜ <em>Café</em></span>
    </div>
  );
}

import Logo from './Logo.jsx';

export default function Footer({ onShowCredits }) {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <Logo light />
        <p>© {new Date().getFullYear()} İTÜ Café · Demo app for the talk “Building Production-Ready Software with AI Agents”.</p>
        <button className="link-btn" onClick={onShowCredits}>Photo credits</button>
      </div>
    </footer>
  );
}

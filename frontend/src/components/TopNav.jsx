import { LogOut, Star } from 'lucide-react';
import Logo from './Logo.jsx';
import { initials } from '../format.js';

export default function TopNav({ user, stars, onLogout }) {
  return (
    <header className="topnav">
      <div className="container topnav-inner">
        <a href="#top" className="topnav-brand" aria-label="İTÜ Café home"><Logo /></a>

        <nav className="topnav-links" aria-label="Main">
          <a href="#menu">Menu</a>
          <a href="#orders">Orders</a>
        </nav>

        <div className="topnav-right">
          <span className="star-pill" title="Your stars">
            <Star size={16} className="star-icon" /> {stars}
          </span>
          <div className="user-chip">
            <span className="avatar" aria-hidden="true">{initials(user.displayName)}</span>
            <span className="user-name">{user.displayName}</span>
          </div>
          <button className="btn btn-ghost btn-sm" onClick={onLogout}>
            <LogOut size={16} /> <span className="hide-sm">Sign out</span>
          </button>
        </div>
      </div>
    </header>
  );
}

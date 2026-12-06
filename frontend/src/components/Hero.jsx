import { ArrowDown, Receipt, Star, Wallet } from 'lucide-react';
import { firstName, formatPrice, greeting } from '../format.js';

export default function Hero({ user, stars, orderCount, totalSpent }) {
  return (
    <section className="hero" id="top">
      <img className="hero-img" src="/images/hero.jpg" alt="" />
      <div className="container hero-inner">
        <div className="hero-copy">
          <span className="eyebrow eyebrow-light">Freshly roasted · Made to order</span>
          <h1>{greeting()}, {firstName(user.displayName)}.</h1>
          <p>What are we brewing today? Pick your favourite and collect a star with every cup.</p>
          <div className="hero-actions">
            <a href="#menu" className="btn btn-primary btn-lg">Browse the menu <ArrowDown size={18} /></a>
            <a href="#orders" className="btn btn-glass btn-lg">My orders</a>
          </div>
        </div>

        <aside className="rewards-card" aria-label="Your rewards">
          <div className="rewards-head">
            <span>Your stars</span>
            <Star size={20} className="star-icon" />
          </div>
          <div className="rewards-count">
            <span data-testid="star-count">{stars}</span>
            <small>{stars === 1 ? 'star' : 'stars'}</small>
          </div>
          <p className="rewards-note">Every coffee earns 1 star.</p>
          <div className="rewards-stats">
            <div>
              <Receipt size={16} />
              <span><strong>{orderCount}</strong> {orderCount === 1 ? 'order' : 'orders'}</span>
            </div>
            <div>
              <Wallet size={16} />
              <span><strong>{formatPrice(totalSpent)}</strong> spent</span>
            </div>
          </div>
        </aside>
      </div>
      <span className="hero-credit">Photo: Frettie · Wikimedia Commons · CC BY 3.0</span>
    </section>
  );
}

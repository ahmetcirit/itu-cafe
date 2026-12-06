import { Coffee, Star } from 'lucide-react';
import { formatOrderDate, formatPrice } from '../format.js';

export default function PurchaseHistory({ purchases, loading }) {
  if (loading) {
    return <div className="orders card"><div className="order"><div className="line shimmer" style={{ width: '40%' }} /></div></div>;
  }

  if (purchases.length === 0) {
    return (
      <div className="empty card">
        <span className="empty-icon"><Coffee size={28} /></span>
        <h3>No orders yet</h3>
        <p className="muted">Your orders will show up here. Pick something from the menu to get started.</p>
        <a href="#menu" className="btn btn-primary btn-sm">Browse the menu</a>
      </div>
    );
  }

  return (
    <ul className="orders card">
      {purchases.map((p) => (
        <li key={p.id} className="order">
          {p.coffeeImageUrl
            ? <img className="order-thumb" src={p.coffeeImageUrl} alt="" />
            : <span className="order-thumb order-thumb-empty"><Coffee size={20} /></span>}
          <div className="order-main">
            <strong>{p.coffeeName}</strong>
            <span className="muted">{formatOrderDate(p.purchasedAt)} · Order #{p.id}</span>
          </div>
          <span className="star-badge"><Star size={13} className="star-icon" /> +{p.starsEarned}</span>
          <span className="order-price">{formatPrice(p.price)}</span>
        </li>
      ))}
    </ul>
  );
}

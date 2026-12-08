import { useState } from 'react';
import { Coffee, Loader2, Plus, Star } from 'lucide-react';
import { formatPrice } from '../format.js';

export default function CoffeeCard({ coffee, ordering, disabled, onOrder }) {
  const [imageFailed, setImageFailed] = useState(false);
  const showImage = coffee.imageUrl && !imageFailed;

  return (
    <article className="coffee-card">
      <div className="coffee-media">
        {showImage
          ? <img src={coffee.imageUrl} alt={coffee.name} loading="lazy" onError={() => setImageFailed(true)} />
          : <div className="coffee-placeholder"><Coffee size={40} /></div>}
        <span className="price-tag">{formatPrice(coffee.price)}</span>
      </div>

      <div className="coffee-body">
        <h3>{coffee.name}</h3>
        <p>{coffee.description}</p>
        <div className="coffee-foot">
          <span className="earn"><Star size={14} className="star-icon" /> +1 star</span>
          <button
            className="btn btn-primary btn-sm"
            onClick={() => onOrder(coffee)}
            disabled={disabled}
            aria-label={`Order ${coffee.name}`}
          >
            {ordering
              ? <><Loader2 size={16} className="spin" /> Ordering…</>
              : <><Plus size={16} /> Order</>}
          </button>
        </div>
      </div>
    </article>
  );
}

export function CoffeeCardSkeleton() {
  return (
    <div className="coffee-card skeleton" aria-hidden="true">
      <div className="coffee-media shimmer" />
      <div className="coffee-body">
        <div className="line shimmer" style={{ width: '55%', height: 20 }} />
        <div className="line shimmer" style={{ width: '90%' }} />
        <div className="line shimmer" style={{ width: '70%' }} />
      </div>
    </div>
  );
}

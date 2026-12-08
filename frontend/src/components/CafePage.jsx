import { useCallback, useEffect, useState } from 'react';
import { RefreshCw } from 'lucide-react';
import { api } from '../api.js';
import TopNav from './TopNav.jsx';
import Hero from './Hero.jsx';
import CoffeeCard, { CoffeeCardSkeleton } from './CoffeeCard.jsx';
import PurchaseHistory from './PurchaseHistory.jsx';
import Toast from './Toast.jsx';
import CreditsModal from './CreditsModal.jsx';
import Footer from './Footer.jsx';

export default function CafePage({ user, onLogout }) {
  const [menu, setMenu] = useState([]);
  const [stars, setStars] = useState(user.stars);
  const [purchases, setPurchases] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState('');
  const [orderingId, setOrderingId] = useState(null);
  const [toast, setToast] = useState(null);
  const [showCredits, setShowCredits] = useState(false);

  const refresh = useCallback(async () => {
    try {
      const [menuData, userData, purchaseData] = await Promise.all([
        api.getMenu(),
        api.getUser(user.id),
        api.getPurchases(user.id),
      ]);
      setMenu(menuData);
      setStars(userData.stars);
      setPurchases(purchaseData);
      setLoadError('');
    } catch (err) {
      setLoadError(err.message);
    } finally {
      setLoading(false);
    }
  }, [user.id]);

  useEffect(() => {
    refresh();
  }, [refresh]);

  const handleOrder = async (coffee) => {
    setOrderingId(coffee.id);
    try {
      const result = await api.buy(user.id, coffee.id);
      setStars(result.totalStars);
      setToast({
        id: Date.now(),
        type: 'success',
        title: `Enjoy your ${result.coffeeName}!`,
        message: `+${result.starsEarned} star · you now have ${result.totalStars}`,
      });
      await refresh();
    } catch (err) {
      setToast({ id: Date.now(), type: 'error', title: 'Order failed', message: err.message });
    } finally {
      setOrderingId(null);
    }
  };

  const closeToast = useCallback(() => setToast(null), []);
  const closeCredits = useCallback(() => setShowCredits(false), []);

  const totalSpent = purchases.reduce((sum, p) => sum + Number(p.price), 0);

  return (
    <div className="app">
      <TopNav user={user} stars={stars} onLogout={onLogout} />

      <Hero user={user} stars={stars} orderCount={purchases.length} totalSpent={totalSpent} />

      <main className="container">
        {loadError && (
          <div className="alert alert-error alert-row" role="alert">
            <span>Could not load the café: {loadError}</span>
            <button className="btn btn-ghost btn-sm" onClick={refresh}><RefreshCw size={16} /> Try again</button>
          </div>
        )}

        <section id="menu" className="section">
          <header className="section-head">
            <div>
              <span className="eyebrow">Menu</span>
              <h2>Handcrafted coffee</h2>
              <p className="muted">Made to order with freshly roasted beans. Every cup earns you a star.</p>
            </div>
          </header>

          {loading ? (
            <div className="menu-grid">
              {Array.from({ length: 6 }, (_, i) => <CoffeeCardSkeleton key={i} />)}
            </div>
          ) : menu.length === 0 ? (
            <div className="empty card">
              <h3>The menu is empty</h3>
              <p className="muted">Check the insert scripts in <code>db/scripts/dml</code>.</p>
            </div>
          ) : (
            <div className="menu-grid">
              {menu.map((coffee) => (
                <CoffeeCard
                  key={coffee.id}
                  coffee={coffee}
                  ordering={orderingId === coffee.id}
                  disabled={orderingId !== null}
                  onOrder={handleOrder}
                />
              ))}
            </div>
          )}
        </section>

        <section id="orders" className="section">
          <header className="section-head">
            <div>
              <span className="eyebrow">Orders</span>
              <h2>Order history</h2>
              <p className="muted">Everything you have ordered, newest first.</p>
            </div>
            {purchases.length > 0 && (
              <span className="count-pill">{purchases.length} {purchases.length === 1 ? 'order' : 'orders'}</span>
            )}
          </header>
          <PurchaseHistory purchases={purchases} loading={loading} />
        </section>
      </main>

      <Footer onShowCredits={() => setShowCredits(true)} />

      {toast && <Toast key={toast.id} {...toast} onClose={closeToast} />}
      {showCredits && <CreditsModal onClose={closeCredits} />}
    </div>
  );
}

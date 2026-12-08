import { useState } from 'react';
import { ArrowRight, Clock3, Coffee, Eye, EyeOff, Loader2, Lock, Star, User } from 'lucide-react';
import { api } from '../api.js';
import Logo from './Logo.jsx';

export default function LoginPage({ onLogin }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');
    setLoading(true);
    try {
      onLogin(await api.login(username.trim(), password));
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth">
      <aside className="auth-visual">
        <img className="auth-visual-img" src="/images/login.jpg" alt="" />
        <div className="auth-visual-content">
          <Logo light />
          <div>
            <h1>Great coffee,<br />right on campus.</h1>
            <p>Order your favourite drink in seconds and collect a star with every cup.</p>
            <ul className="auth-perks">
              <li><Star size={18} /> A star with every coffee</li>
              <li><Clock3 size={18} /> Order ahead, skip the queue</li>
              <li><Coffee size={18} /> Freshly made by our baristas</li>
            </ul>
          </div>
          <span className="auth-visual-credit">Photo: Takeaway · Wikimedia Commons · CC BY-SA 3.0</span>
        </div>
      </aside>

      <main className="auth-panel">
        <form className="auth-form" onSubmit={handleSubmit} noValidate>
          <div className="auth-form-logo"><Logo /></div>
          <h2>Welcome back</h2>
          <p className="muted">Sign in to your İTÜ Café account.</p>

          <label className="field">
            <span className="field-label">Username</span>
            <span className="field-control">
              <User size={18} aria-hidden="true" />
              <input
                id="username"
                autoComplete="username"
                placeholder="Enter your username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                autoFocus
              />
            </span>
          </label>

          <label className="field">
            <span className="field-label">Password</span>
            <span className="field-control">
              <Lock size={18} aria-hidden="true" />
              <input
                id="password"
                type={showPassword ? 'text' : 'password'}
                autoComplete="current-password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
              <button
                type="button"
                className="icon-btn"
                onClick={() => setShowPassword((v) => !v)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </span>
          </label>

          {error && <div className="alert alert-error" role="alert">{error}</div>}

          <button type="submit" className="btn btn-primary btn-lg btn-block" disabled={loading || !username || !password}>
            {loading
              ? <><Loader2 size={18} className="spin" /> Signing in…</>
              : <>Sign in <ArrowRight size={18} /></>}
          </button>
        </form>
      </main>
    </div>
  );
}

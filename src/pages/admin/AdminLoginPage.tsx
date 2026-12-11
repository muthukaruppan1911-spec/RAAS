import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ThemeToggleBtn } from '../../components/ThemeToggleBtn';
import { useNanviStore } from '../../context/NanviStoreContext';
import { IMAGES } from '../../data/seedData';

export const AdminLoginPage: React.FC = () => {
  const { setAdminSession } = useNanviStore();
  const navigate = useNavigate();

  const [role, setRole] = useState('HR Manager');
  const [email, setEmail] = useState('david.chen@nanvitech.com');
  const [password, setPassword] = useState('••••••••••••');
  const [showPwd, setShowPwd] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setAdminSession(role, email);
    setFeedback(`Authenticated as ${role}. Redirecting to /admin...`);
    setTimeout(() => navigate('/admin'), 350);
  };

  return (
    <div className="bg-light-background dark:bg-dark-surface cyber-grid text-light-on-background dark:text-dark-on-surface font-body min-h-screen flex flex-col justify-center items-center p-gutter-xl relative">
      <div className="absolute top-gutter-lg right-gutter-lg">
        <ThemeToggleBtn />
      </div>

      <main className="w-full max-w-md flex flex-col gap-gutter-xl">
        {/* Brand Identity */}
        <div className="flex flex-col items-center gap-gutter-sm text-center">
          <div className="flex items-center gap-gutter-sm">
            <img src={IMAGES.logo} alt="Nanvi.ai logo" className="h-9 w-auto" />
            <span className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
              Nanvi.ai
            </span>
          </div>
          <span className="inline-flex items-center gap-1.5 px-gutter-md py-gutter-xs rounded-full bg-light-surface-container-low dark:bg-dark-surface-container-high border border-light-outline-variant dark:border-dark-outline-variant font-mono text-mono-sm text-light-primary dark:text-dark-secondary">
            <span className="w-1.5 h-1.5 rounded-full bg-brand-secondary animate-pulse" />
            <span>PRIVATE PORTAL · /ADMIN · PLANO TX &amp; CHENNAI</span>
          </span>
        </div>

        {/* Auth Card */}
        <section className="relative overflow-hidden bg-light-surface-container-lowest dark:bg-dark-surface-container-low text-light-on-surface dark:text-dark-on-surface border border-light-outline-variant dark:border-dark-outline-variant rounded-lg p-gutter-xl flex flex-col gap-gutter-lg hud-glow card-lift">
          <div
            aria-hidden="true"
            className="animate-scan pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-transparent via-brand-secondary/10 to-transparent"
          />
          <div className="flex flex-col gap-gutter-xs">
            <h1 className="font-headline text-headline-sm text-light-on-surface dark:text-dark-on-surface">
              HR &amp; Content Portal Sign In
            </h1>
            <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Role-based access for Super Admin, HR Manager, Content Manager, and Editor accounts.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="relative z-10 flex flex-col gap-gutter-md">
            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface">
                Select Role Scope
              </span>
              <select
                value={role}
                onChange={(e) => setRole(e.target.value)}
                className="px-gutter-md py-gutter-sm rounded border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest text-light-on-surface dark:text-dark-on-surface font-body text-body-md focus:border-light-primary dark:focus:border-dark-secondary"
              >
                <option value="HR Manager">HR Manager (Video &amp; Employee Access)</option>
                <option value="Super Admin">Super Admin (Full System Access)</option>
                <option value="Content Manager">Content Manager (Videos, Blogs &amp; Pages)</option>
                <option value="Editor">Editor (Draft &amp; Review Only)</option>
              </select>
            </label>

            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface">
                Work Email *
              </span>
              <div className="relative flex items-center">
                <span
                  className="material-symbols-outlined absolute left-gutter-md text-light-on-surface-variant dark:text-dark-on-surface-variant text-title-md"
                  aria-hidden="true"
                >
                  mail
                </span>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-10 pr-gutter-md py-gutter-sm rounded border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest text-light-on-surface dark:text-dark-on-surface font-body text-body-md focus:border-light-primary dark:focus:border-dark-secondary"
                />
              </div>
            </label>

            <label className="flex flex-col gap-gutter-xs">
              <div className="flex items-center justify-between">
                <span className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface">
                  Password *
                </span>
                <button
                  type="button"
                  onClick={() => setFeedback(`Password reset link queued for ${email}.`)}
                  className="font-label text-label-sm text-light-primary dark:text-dark-secondary hover:underline"
                >
                  Forgot password?
                </button>
              </div>
              <div className="relative flex items-center">
                <span
                  className="material-symbols-outlined absolute left-gutter-md text-light-on-surface-variant dark:text-dark-on-surface-variant text-title-md"
                  aria-hidden="true"
                >
                  lock
                </span>
                <input
                  type={showPwd ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-10 pr-10 py-gutter-sm rounded border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest text-light-on-surface dark:text-dark-on-surface font-body text-body-md focus:border-light-primary dark:focus:border-dark-secondary"
                />
                <button
                  type="button"
                  onClick={() => setShowPwd((p) => !p)}
                  aria-label="Toggle password visibility"
                  className="absolute right-gutter-md text-light-on-surface-variant dark:text-dark-on-surface-variant"
                >
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    {showPwd ? 'visibility_off' : 'visibility'}
                  </span>
                </button>
              </div>
            </label>

            {feedback && (
              <div className="p-gutter-md rounded bg-info-container text-on-info-container font-body text-body-sm">
                {feedback}
              </div>
            )}

            <button
              type="submit"
              className="w-full py-gutter-md rounded bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container transition-all duration-state-change hud-glow active:scale-95"
            >
              Sign In to Admin Portal
            </button>
          </form>

          <div className="pt-gutter-md border-t border-light-outline-variant dark:border-dark-outline-variant flex flex-col gap-gutter-xs">
            <div className="flex items-center justify-between">
              <span className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                RLS Protected · Session Audited
              </span>
              <Link
                to="/"
                className="font-label text-label-sm text-light-primary dark:text-dark-secondary hover:underline"
              >
                Public Website →
              </Link>
            </div>
            <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Need role provisioning? Contact{' '}
              <span className="text-light-on-surface dark:text-dark-on-surface font-medium">
                Priya Nair
              </span>{' '}
              (hr.lead@nanvi.ai)
            </p>
          </div>
        </section>
      </main>
    </div>
  );
};

import { useState } from 'react';
import { UserRound, Phone } from 'lucide-react';
import ScreenShell from '@/components/ScreenShell';
import ExitButton from '@/components/ExitButton';
import PrivacyBadge from '@/components/PrivacyBadge';
import BottomBar from '@/components/BottomBar';

export default function AccessScreen({
  t,
  lang,
  onLangChange,
  onGuest,
  onLogin,
  onExit,
}) {
  const [mode, setMode] = useState('choose');
  const [phone, setPhone] = useState('');
  const [pin, setPin] = useState('');
  const [error, setError] = useState('');

  const submitLogin = (e) => {
    e.preventDefault();
    if (!phone.trim() || pin.length !== 4) {
      setError(t.logInError);
      return;
    }
    onLogin({ phone, pin });
  };

  return (
    <ScreenShell
        footer={t.footerNote}
      privacy={<PrivacyBadge t={t} />}
      topRight={<ExitButton onExit={onExit} t={t} />}
      bottom={<BottomBar t={t} />}
    >
      {mode === 'choose' ? (
        <div className="flex flex-col min-h-[65vh] fade-in">
          <div className="text-center mb-10">
            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-teal-light flex items-center justify-center">
              <UserRound className="w-8 h-8 text-teal" />
            </div>
            <h1 className="text-2xl font-bold text-teal-dark font-ethiopic mb-2">
              {t.appTitle}
            </h1>
          </div>

          <button
            onClick={onGuest}
            className="w-full rounded-full bg-teal py-4 text-lg font-semibold text-white hover:bg-teal-dark transition-colors duration-200 mb-3"
          >
            {t.continueAsGuest}
          </button>
          <p className="text-center text-sm text-stone-500 mb-8">{t.guestNote}</p>

          <button
            onClick={() => setMode('login')}
            className="w-full rounded-full bg-white border border-teal/25 py-3.5 text-base font-medium text-teal hover:bg-teal-light transition-colors duration-200"
          >
            {t.logIn}
          </button>
        </div>
      ) : (
        <form onSubmit={submitLogin} className="flex flex-col min-h-[65vh] fade-in">
          <h1 className="text-2xl font-bold text-teal-dark font-ethiopic text-center mb-8">
            {t.logInTitle}
          </h1>

          <label className="text-sm font-medium text-stone-600 mb-1.5">
            {t.phoneNumber}
          </label>
          <div className="relative mb-4">
            <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400" />
            <input
              type="tel"
              value={phone}
              onChange={(e) => {
                setPhone(e.target.value);
                setError('');
              }}
              className="w-full rounded-card border border-teal/20 bg-white pl-11 pr-4 py-3.5 text-base text-teal-dark outline-none focus:border-teal transition-colors duration-200"
              placeholder="09xxxxxxxx"
            />
          </div>

          <label className="text-sm font-medium text-stone-600 mb-1.5">
            {t.accountPin}
          </label>
          <input
            type="password"
            inputMode="numeric"
            maxLength={4}
            value={pin}
            onChange={(e) => {
              setPin(e.target.value.replace(/\D/g, ''));
              setError('');
            }}
            className="w-full rounded-card border border-teal/20 bg-white px-4 py-3.5 text-base text-teal-dark tracking-[0.4em] outline-none focus:border-teal transition-colors duration-200 mb-2"
            placeholder="••••"
          />

          <p className="text-sm text-danger min-h-5 mb-2">{error}</p>

          <button
            type="submit"
            className="w-full rounded-full bg-teal py-4 text-lg font-semibold text-white hover:bg-teal-dark transition-colors duration-200"
          >
            {t.logInButton}
          </button>

          <button
            type="button"
            onClick={() => setMode('choose')}
            className="mt-auto pt-6 text-sm font-medium text-stone-500 hover:text-teal transition-colors duration-200"
          >
            ← {t.continueAsGuest}
          </button>
        </form>
      )}
    </ScreenShell>
  );
}

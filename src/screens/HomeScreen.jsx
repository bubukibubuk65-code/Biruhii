import { FileWarning, HeartHandshake, Mic, BookOpen } from 'lucide-react';
import ScreenShell from '@/components/ScreenShell';
import BottomBar from '@/components/BottomBar';
import PrivacyBadge from '@/components/PrivacyBadge';
import ExitButton from '@/components/ExitButton';
import { homeCards } from '@/data/mockData';

const iconMap = {
  FileWarning,
  HeartHandshake,
  Mic,
  BookOpen,
};

export default function HomeScreen({
  t,
  safeMode,
  languageSwitcher,
  onExit,
  onNavigate,
}) {
  return (
    <ScreenShell
        footer={t.footerNote}
      language={languageSwitcher}
      privacy={<PrivacyBadge t={t} />}
      topRight={<ExitButton onExit={onExit} t={t} />}
      bottom={<BottomBar t={t} />}
    >
      <div className="flex items-center justify-end mb-2">
        <button
          onClick={() => onNavigate('myReports')}
          className="text-sm font-medium text-teal underline underline-offset-4 decoration-teal/30 hover:decoration-teal transition-all duration-200"
        >
          {t.myReports}
        </button>
      </div>

      <div className="text-center mb-10 mt-6">
        <h1 className="text-3xl font-bold text-teal-dark font-ethiopic mb-4">
          {t.appTitle}
        </h1>
        <p className="text-base text-stone-600 leading-relaxed max-w-[320px] mx-auto">
          {t.welcome}
        </p>
        <p className="text-sm text-stone-400 mt-4">{t.homeCalm}</p>
      </div>

      <div className="grid grid-cols-2 gap-4">
        {homeCards.map((card) => {
          const Icon = iconMap[card.icon];
          return (
            <button
              key={card.id}
              onClick={() => onNavigate(card.screen)}
              className="rounded-card bg-white border border-teal/10 p-5 min-h-[140px] flex flex-col items-start justify-between text-left hover:border-teal/30 hover:shadow-md active:scale-[0.98] transition-all duration-200"
            >
              <div className="w-10 h-10 rounded-full bg-teal-light flex items-center justify-center">
                <Icon className="w-5 h-5 text-teal" />
              </div>
              <div>
                <span className="block text-base font-semibold text-teal-dark">
                  {t[card.id]}
                </span>
                <span className="block text-sm text-stone-400 mt-0.5">
                  {t[card.id + 'Desc']}
                </span>
              </div>
            </button>
          );
        })}
      </div>

      {safeMode && (
        <p className="text-center text-sm text-stone-400 mt-8 fade-in">
          {t.safeModeNotice}
        </p>
      )}
    </ScreenShell>
  );
}

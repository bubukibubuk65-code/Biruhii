import { ArrowLeft } from 'lucide-react';
import ScreenShell from '@/components/ScreenShell';
import BottomBar from '@/components/BottomBar';
import ExitButton from '@/components/ExitButton';

// Shared placeholder for screens whose content comes in a later step.
export default function PlaceholderScreen({
  t,
  title,
  description,
  onBack,
  onExit,
  showLanguage,
  languageSwitcher,
  privacy,
}) {
  return (
    <ScreenShell
      language={showLanguage ? languageSwitcher : null}
      privacy={privacy}
      topRight={<ExitButton onExit={onExit} t={t} />}
      bottom={<BottomBar t={t} />}
    >
      <button
        onClick={onBack}
        className="flex items-center gap-1.5 text-sm font-medium text-stone-500 hover:text-teal transition-colors duration-200 mb-8"
      >
        <ArrowLeft className="w-4 h-4" />
        {t.back}
      </button>

      <div className="flex flex-col items-center text-center pt-10 fade-in">
        <div className="w-16 h-16 rounded-full bg-gold-light flex items-center justify-center mb-6">
          <span className="text-2xl font-bold text-gold-dark">✦</span>
        </div>
        <h1 className="text-2xl font-bold text-teal-dark font-ethiopic mb-3">
          {title}
        </h1>
        <p className="text-base text-stone-600 leading-relaxed max-w-[300px] mb-6">
          {description}
        </p>
        <span className="rounded-full bg-teal-light px-4 py-1.5 text-sm font-medium text-teal">
          {t.comingSoon}
        </span>
      </div>
    </ScreenShell>
  );
}

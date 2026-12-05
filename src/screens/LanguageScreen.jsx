import { LANGUAGES } from '@/i18n/translations';
import ScreenShell from '@/components/ScreenShell';
import ExitButton from '@/components/ExitButton';

export default function LanguageScreen({ t, lang, onLangChange, onContinue, onExit }) {
  return (
    <ScreenShell footer={t.footerNote} topRight={<ExitButton onExit={onExit} t={t} />}>
      <div className="flex flex-col min-h-[70vh]">
        <h1 className="text-2xl font-bold text-teal-dark font-ethiopic text-center mb-8">
          {t.chooseLanguage}
        </h1>

        <div className="flex flex-col gap-3">
          {LANGUAGES.map((l) => (
            <button
              key={l.code}
              onClick={() => onLangChange(l.code)}
              className={`rounded-card border px-5 py-4 text-left text-lg font-medium transition-all duration-200 ${
                l.code === lang
                  ? 'bg-teal text-white border-teal shadow-md'
                  : 'bg-white text-teal-dark border-teal/15 hover:border-teal/40'
              }`}
            >
              {l.label}
            </button>
          ))}
        </div>

        <div className="mt-auto pt-8">
          <button
            onClick={onContinue}
            className="w-full rounded-full bg-teal py-4 text-lg font-semibold text-white hover:bg-teal-dark transition-colors duration-200"
          >
            {t.continueButton ?? 'Continue'}
          </button>
        </div>
      </div>
    </ScreenShell>
  );
}

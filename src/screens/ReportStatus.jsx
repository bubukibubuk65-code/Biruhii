import { useState } from 'react';
import { Check, CircleDashed } from 'lucide-react';
import ScreenShell from '@/components/ScreenShell';
import BottomBar from '@/components/BottomBar';
import PrivacyBadge from '@/components/PrivacyBadge';
import ExitButton from '@/components/ExitButton';
import { STATUS_STAGES } from '@/data/mockData';

export default function ReportStatus({
  t,
  safeMode,
  caseKey,
  onExit,
  languageSwitcher,
}) {
  const [stage, setStage] = useState(0);

  if (safeMode) {
    return (
      <ScreenShell
        footer={t.footerNote}
        language={languageSwitcher}
        topRight={<ExitButton onExit={onExit} t={t} />}
        bottom={<BottomBar t={t} />}
      >
        <EmptyState title={t.statusTitle} note={t.emptyHere} />
      </ScreenShell>
    );
  }

  return (
    <ScreenShell
      language={languageSwitcher}
      privacy={<PrivacyBadge t={t} />}
      topRight={<ExitButton onExit={onExit} t={t} />}
      bottom={<BottomBar t={t} />}
    >
      <h1 className="text-2xl font-bold text-teal-dark font-ethiopic mb-1 mt-2">
        {t.statusTitle}
      </h1>
      <p className="text-sm font-medium text-stone-400 mb-8">
        {t.statusCaseKey}: {caseKey}
      </p>

      <div className="relative pl-2">
        {STATUS_STAGES.map((key, i) => {
          const done = i < stage;
          const current = i === stage;
          return (
            <div key={key} className="flex gap-4 fade-in" style={{ animationDelay: `${i * 60}ms` }}>
              <div className="flex flex-col items-center">
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-colors duration-300 ${
                    done
                      ? 'bg-teal text-white'
                      : current
                        ? 'bg-gold text-white'
                        : 'bg-white border-2 border-stone-200 text-stone-300'
                  }`}
                >
                  {done ? (
                    <Check className="w-4 h-4" />
                  ) : current ? (
                    <div className="w-2.5 h-2.5 rounded-full bg-white" />
                  ) : (
                    <CircleDashed className="w-4 h-4" />
                  )}
                </div>
                {i < STATUS_STAGES.length - 1 && (
                  <div
                    className={`w-0.5 flex-1 min-h-[36px] transition-colors duration-300 ${
                      done ? 'bg-teal' : 'bg-stone-200'
                    }`}
                  />
                )}
              </div>
              <div className="pb-7 pt-1">
                <p
                  className={`text-base font-semibold ${
                    current ? 'text-gold-dark' : done ? 'text-teal-dark' : 'text-stone-400'
                  }`}
                >
                  {t[key]}
                </p>
                {current && (
                  <p className="text-sm text-stone-400 mt-0.5">
                    {t.stageCurrent}
                  </p>
                )}
              </div>
            </div>
          );
        })}
      </div>

      <button
        onClick={() => setStage((s) => Math.min(s + 1, STATUS_STAGES.length - 1))}
        disabled={stage === STATUS_STAGES.length - 1}
        className="w-full rounded-full bg-teal py-3.5 text-base font-semibold text-white hover:bg-teal-dark disabled:opacity-40 disabled:cursor-not-allowed transition-colors duration-200 mt-2"
      >
        {t.simulate}
      </button>
      <p className="text-sm text-stone-400 text-center leading-relaxed mt-4">
        {t.statusNote}
      </p>
    </ScreenShell>
  );
}

function EmptyState({ title, note }) {
  return (
    <div className="flex flex-col items-center text-center pt-20 fade-in">
      <div className="w-14 h-14 rounded-full bg-teal-light flex items-center justify-center mb-5">
        <CircleDashed className="w-6 h-6 text-teal" />
      </div>
      <h1 className="text-2xl font-bold text-teal-dark font-ethiopic mb-3">{title}</h1>
      <p className="text-base text-stone-400">{note}</p>
    </div>
  );
}

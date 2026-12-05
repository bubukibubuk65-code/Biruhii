import { QRCodeSVG } from 'qrcode.react';
import { CheckCircle2 } from 'lucide-react';
import ScreenShell from '@/components/ScreenShell';
import BottomBar from '@/components/BottomBar';
import PrivacyBadge from '@/components/PrivacyBadge';
import ExitButton from '@/components/ExitButton';

export default function ReportDone({ t, caseKey, consent, onExit, languageSwitcher, onHome }) {
  return (
    <ScreenShell
        footer={t.footerNote}
      language={languageSwitcher}
      privacy={<PrivacyBadge t={t} />}
      topRight={<ExitButton onExit={onExit} t={t} />}
      bottom={<BottomBar t={t} />}
    >
      <div className="flex flex-col items-center text-center pt-6 fade-in">
        <CheckCircle2 className="w-14 h-14 text-teal mb-5" />
        <h1 className="text-2xl font-bold text-teal-dark font-ethiopic mb-6 leading-snug">
          {t.doneTitle}
        </h1>

        <div className="w-full max-w-[320px] rounded-card bg-white border border-teal/10 p-6 shadow-sm mb-5">
          <p className="text-sm font-medium text-stone-500 mb-2">{t.doneKey}</p>
          <p className="text-2xl font-bold tracking-wider text-teal-dark mb-6">
            {caseKey}
          </p>
          <div className="flex justify-center mb-5">
            <div className="rounded-card bg-white p-3 border border-teal/10">
              <QRCodeSVG value={caseKey} size={140} fgColor="#0F5C63" />
            </div>
          </div>
          <p className="text-base text-teal-dark font-medium leading-relaxed">
            {t.doneQrNote}
          </p>
        </div>

        <p className="text-sm text-stone-400 leading-relaxed max-w-[300px] mb-8">
          {t.doneContactNote}
        </p>

        <button
          onClick={onHome}
          className="w-full max-w-[320px] rounded-full bg-teal py-4 text-lg font-semibold text-white hover:bg-teal-dark transition-colors duration-200"
        >
          {t.report}
        </button>
      </div>
    </ScreenShell>
  );
}

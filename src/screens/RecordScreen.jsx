import { useState, useEffect, useRef } from 'react';
import { Mic, CheckCircle2 } from 'lucide-react';
import ScreenShell from '@/components/ScreenShell';
import BottomBar from '@/components/BottomBar';
import ExitButton from '@/components/ExitButton';

// Fakes a recording: no microphone is accessed at any point.
export default function RecordScreen({
  t,
  safeMode,
  onExit,
  languageSwitcher,
}) {
  const [phase, setPhase] = useState('idle'); // idle | recording | uploading | done
  const [seconds, setSeconds] = useState(0);
  const [progress, setProgress] = useState(0);
  const [recordings, setRecordings] = useState([]);
  const timerRef = useRef(null);
  const uploadRef = useRef(null);

  useEffect(() => {
    return () => {
      clearInterval(timerRef.current);
      clearInterval(uploadRef.current);
    };
  }, []);

  const startRecording = () => {
    if (phase !== 'idle' && phase !== 'done') return;
    setSeconds(0);
    setProgress(0);
    setPhase('recording');
    const started = Date.now();
    timerRef.current = setInterval(
      () => setSeconds(Math.floor((Date.now() - started) / 1000)),
      500
    );
  };

  const stopRecording = () => {
    clearInterval(timerRef.current);
    setPhase('uploading');
    let pct = 0;
    uploadRef.current = setInterval(() => {
      pct += 6 + Math.random() * 10;
      if (pct >= 100) {
        clearInterval(uploadRef.current);
        setProgress(100);
        setPhase('done');
        setRecordings((r) => [...r, { id: Date.now(), seconds }]);
      } else {
        setProgress(pct);
      }
    }, 300);
  };

  const tap = () => {
    if (phase === 'recording') stopRecording();
    else startRecording();
  };

  const fmt = (s) =>
    `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;

  // Full-screen dark fake recording view with only a tiny timer.
  if (phase === 'recording') {
    return (
      <div
        onClick={tap}
        className="fixed inset-0 z-50 bg-black flex items-end justify-center pb-16 cursor-pointer fade-in"
      >
        <div className="flex items-center gap-2 text-stone-600 text-xs select-none">
          <Mic className="w-3 h-3" />
          <span className="tabular-nums">{fmt(seconds)}</span>
        </div>
      </div>
    );
  }

  return (
    <ScreenShell
        footer={t.footerNote}
      language={languageSwitcher}
      topRight={<ExitButton onExit={onExit} t={t} />}
      bottom={<BottomBar t={t} />}
    >
      <h1 className="text-2xl font-bold text-teal-dark font-ethiopic mb-1 mt-2">
        {t.recordTitle}
      </h1>
      <p className="text-sm text-stone-500 mb-8 leading-relaxed">{t.recordHint}</p>

      <button
        onClick={tap}
        className="w-full rounded-card border-2 border-dashed border-teal/25 bg-teal-light/40 py-12 flex flex-col items-center gap-3 hover:border-teal/50 transition-colors duration-200"
      >
        <div className="w-16 h-16 rounded-full bg-teal flex items-center justify-center shadow-md">
          <Mic className="w-7 h-7 text-white" />
        </div>
        <span className="text-base font-medium text-teal-dark">{t.recordTitle}</span>
      </button>

      {phase === 'uploading' && (
        <div className="mt-8 fade-in">
          <p className="text-sm font-medium text-teal-dark mb-2">
            {progress < 50 ? t.uploadEncrypting : t.uploadUploading}
          </p>
          <div className="h-2 w-full bg-cream rounded-full overflow-hidden border border-teal/10">
            <div
              className="h-full bg-teal transition-all duration-300"
              style={{ width: `${Math.min(progress, 100)}%` }}
            />
          </div>
        </div>
      )}

      {phase === 'done' && (
        <div className="mt-8 rounded-card bg-teal-light border border-teal/20 p-4 flex items-start gap-3 fade-in">
          <CheckCircle2 className="w-5 h-5 text-teal shrink-0 mt-0.5" />
          <p className="text-base text-teal-dark leading-relaxed">{t.uploadDone}</p>
        </div>
      )}

      <h2 className="text-base font-semibold text-teal-dark mt-10 mb-3">
        {t.recordings}
      </h2>
      {safeMode || recordings.length === 0 ? (
        <p className="text-sm text-stone-400">{t.emptyHere}</p>
      ) : (
        <div className="flex flex-col gap-2">
          {recordings.map((r) => (
            <div
              key={r.id}
              className="rounded-card bg-white border border-teal/10 px-4 py-3 flex items-center justify-between"
            >
              <span className="text-sm font-medium text-teal-dark">
                {t.recordingItem} {fmt(r.seconds)}
              </span>
              <span className="text-xs text-stone-400">{t.noTraces}</span>
            </div>
          ))}
        </div>
      )}
    </ScreenShell>
  );
}

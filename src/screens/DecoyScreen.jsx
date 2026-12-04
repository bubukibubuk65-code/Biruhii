import { useState, useRef, useEffect } from 'react';
import { usePuzzle, PuzzleBoard } from '@/components/PuzzleGame';

// Long-press the title for 1.2s to open the hidden PIN pad.
export default function DecoyScreen({ t, onPinCorrect }) {
  const { tiles, blank, moves, won, move, reset } = usePuzzle();
  const [progress, setProgress] = useState(0);
  const [showPin, setShowPin] = useState(false);
  const timerRef = useRef(null);
  const unlockedRef = useRef(false);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);

  const start = () => {
    if (timerRef.current || showPin) return;
    const started = Date.now();
    timerRef.current = setInterval(() => {
      const pct = Math.min((Date.now() - started) / 1200, 1) * 100;
      setProgress(pct);
      if (pct >= 100 && !unlockedRef.current) {
        unlockedRef.current = true;
        clearInterval(timerRef.current);
        timerRef.current = null;
        setShowPin(true);
      }
    }, 40);
  };

  const stop = () => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
    setProgress(0);
  };

  return (
    <div className="min-h-screen flex flex-col px-4 py-6 fade-in">
      <div className="text-center mb-5 select-none">
        <h1
          className="text-2xl font-bold text-teal-dark cursor-pointer font-ethiopic"
          onTouchStart={start}
          onTouchEnd={stop}
          onMouseDown={start}
          onMouseUp={stop}
          onMouseLeave={stop}
          onContextMenu={(e) => e.preventDefault()}
        >
          {t.decoyTitle}
        </h1>
        <div className="h-1 w-24 mx-auto mt-1 bg-cream rounded-full overflow-hidden">
          <div
            className="h-full bg-gold transition-all duration-75"
            style={{ width: `${progress}%` }}
          />
        </div>
        <p className="text-sm text-stone-500 mt-2">{t.decoySubtitle}</p>
      </div>

      <div className="flex items-center justify-between mb-3 px-1">
        <span className="text-sm font-medium text-stone-500">
          {t.moves}: {moves}
        </span>
        <button
          onClick={reset}
          className="rounded-full bg-white border border-teal/20 px-4 py-1.5 text-sm font-medium text-teal hover:bg-teal-light transition-colors duration-200"
        >
          {t.newGame}
        </button>
      </div>

      <div className="bg-white rounded-card border border-teal/10 p-3 shadow-sm">
        <PuzzleBoard tiles={tiles} blank={blank} onMove={move} />
      </div>

      {won && (
        <p className="text-center text-base font-semibold text-gold-dark mt-4 fade-in">
          {t.youWin}
        </p>
      )}

      {showPin && (
        <PinPad
          t={t}
          onClose={() => {
            setShowPin(false);
            unlockedRef.current = false;
          }}
          onSuccess={onPinCorrect}
        />
      )}
    </div>
  );
}

function PinPad({ t, onClose, onSuccess }) {
  const [pin, setPin] = useState('');
  const [error, setError] = useState(false);

  const press = (digit) => {
    if (pin.length >= 4) return;
    const next = pin + digit;
    setPin(next);
    if (next.length === 4) {
      setTimeout(() => {
        if (next === '1234') {
          onSuccess('normal');
        } else if (next === '4321') {
          onSuccess('safe');
        } else {
          setError(true);
          setPin('');
          setTimeout(() => setError(false), 1500);
        }
      }, 150);
    }
  };

  const backspace = () => setPin((p) => p.slice(0, -1));

  return (
    <div
      className="fixed inset-0 z-40 flex items-center justify-center bg-black/40 px-6 fade-in"
      onClick={onClose}
    >
      <div
        className="w-full max-w-[320px] rounded-card bg-white p-6 shadow-xl fade-in"
        onClick={(e) => e.stopPropagation()}
      >
        <p className="text-center text-base font-semibold text-teal-dark mb-4">
          {t.pinPrompt}
        </p>

        <div className="flex justify-center gap-3 mb-2">
          {[0, 1, 2, 3].map((i) => (
            <div
              key={i}
              className={`w-4 h-4 rounded-full border-2 transition-colors duration-150 ${
                error
                  ? 'border-danger bg-danger'
                  : pin.length > i
                    ? 'border-teal bg-teal'
                    : 'border-stone-300 bg-transparent'
              }`}
            />
          ))}
        </div>

        <p className="text-center text-sm text-danger h-5 mb-2">
          {error ? t.pinWrong : ''}
        </p>

        <div className="grid grid-cols-3 gap-3">
          {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((d) => (
            <button
              key={d}
              onClick={() => press(String(d))}
              className="h-14 rounded-xl bg-cream text-xl font-semibold text-teal-dark hover:bg-teal-light active:scale-95 transition-all duration-150"
            >
              {d}
            </button>
          ))}
          <div />
          <button
            onClick={() => press('0')}
            className="h-14 rounded-xl bg-cream text-xl font-semibold text-teal-dark hover:bg-teal-light active:scale-95 transition-all duration-150"
          >
            0
          </button>
          <button
            onClick={backspace}
            className="h-14 rounded-xl bg-cream text-lg font-medium text-stone-500 hover:bg-teal-light active:scale-95 transition-all duration-150"
          >
            ⌫
          </button>
        </div>
      </div>
    </div>
  );
}

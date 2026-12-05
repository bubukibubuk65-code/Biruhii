import { useState } from 'react';
import { ArrowLeft, Check, MapPin, Pause, Play } from 'lucide-react';
import ScreenShell from '@/components/ScreenShell';
import BottomBar from '@/components/BottomBar';
import ExitButton from '@/components/ExitButton';
import {
  REPORT_STEPS,
  REPORT_TYPES,
  WHEN_OPTIONS,
  SAFE_OPTIONS,
  CONTACT_WHO,
  CONTACT_HOW,
  REGIONS,
  CONSENT_LEVELS,
} from '@/data/mockData';

function makeCaseKey() {
  const chars = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
  let key = '';
  for (let i = 0; i < 8; i++) {
    key += chars[Math.floor(Math.random() * chars.length)];
    if (i === 3) key += '-';
  }
  return key;
}

export default function ReportFlow({
  t,
  lang,
  draft,
  setDraft,
  onComplete,
  onExit,
  languageSwitcher,
}) {
  const [stepIndex, setStepIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const step = REPORT_STEPS[stepIndex];
  const progress = (stepIndex / REPORT_STEPS.length) * 100;

  const set = (field, value) => {
    setDraft((d) => ({ ...d, [field]: value }));
  };

  const next = () =>
    stepIndex < REPORT_STEPS.length - 1
      ? setStepIndex(stepIndex + 1)
      : onComplete({ ...draft, caseKey: makeCaseKey() });

  const back = () => (stepIndex > 0 ? setStepIndex(stepIndex - 1) : null);

  if (paused) {
    return (
      <PausedOverlay
        t={t}
        stepIndex={stepIndex}
        progress={progress}
        onResume={() => setPaused(false)}
        onExit={onExit}
        languageSwitcher={languageSwitcher}
      />
    );
  }

  return (
    <ScreenShell
        footer={t.footerNote}
      language={languageSwitcher}
      topRight={<ExitButton onExit={onExit} t={t} />}
      bottom={<BottomBar t={t} />}
    >
      <ProgressBar progress={progress} stepIndex={stepIndex} total={REPORT_STEPS.length} t={t} />

      {stepIndex > 0 && (
        <button
          onClick={back}
          className="flex items-center gap-1.5 text-sm font-medium text-stone-500 hover:text-teal transition-colors duration-200 mb-4 mt-4"
        >
          <ArrowLeft className="w-4 h-4" />
          {t.back}
        </button>
      )}

      <div className="fade-in" key={step}>
        {step === 'type' && (
          <StepShell title={t.reportType} hint={t.reportTypeHint}>
            <OptionList
              options={REPORT_TYPES.map((o) => ({ id: o.id, label: t[o.key] }))}
              selected={draft.reportType}
              onSelect={(v) => {
                set('reportType', v);
                next();
              }}
            />
          </StepShell>
        )}

        {step === 'when' && (
          <StepShell title={t.whenTitle} hint={t.whenHint}>
            <OptionList
              options={WHEN_OPTIONS.map((k) => ({ id: k, label: t[k] }))}
              selected={draft.when}
              onSelect={(v) => {
                set('when', v);
                next();
              }}
            />
          </StepShell>
        )}

        {step === 'safe' && (
          <StepShell title={t.safeTitle} hint={t.safeHint} danger>
            <OptionList
              options={SAFE_OPTIONS.map((k) => ({ id: k, label: t[k] }))}
              selected={draft.safe}
              onSelect={(v) => {
                set('safe', v);
                next();
              }}
            />
          </StepShell>
        )}

        {step === 'contact' && (
          <StepShell title={t.contactTitle} hint={t.contactHint}>
            <OptionList
              options={CONTACT_WHO.map((k) => ({ id: k, label: t[k] }))}
              selected={draft.contactWho}
              onSelect={(v) => set('contactWho', v)}
            />
            {draft.contactWho && draft.contactWho !== 'contactNone' && (
              <div className="mt-6">
                <p className="text-sm font-medium text-stone-600 mb-2">
                  {t.contactHowLabel}
                </p>
                <OptionList
                  options={CONTACT_HOW.map((k) => ({ id: k, label: t[k] }))}
                  selected={draft.contactHow}
                  onSelect={(v) => set('contactHow', v)}
                  small
                />
              </div>
            )}
          </StepShell>
        )}

        {step === 'location' && (
          <LocationStep t={t} draft={draft} set={set} />
        )}

        {step === 'consent' && (
          <StepShell title={t.consentTitle} hint={t.consentHint}>
            <OptionList
              options={CONSENT_LEVELS.map((c) => ({
                id: c.id,
                label: t[c.id],
                note: t[c.noteKey],
              }))}
              selected={draft.consent}
              onSelect={(v) => {
                set('consent', v);
                next();
              }}
              withNotes
            />
          </StepShell>
        )}
      </div>

      <div className="flex items-center gap-3 mt-10">
        <button
          onClick={next}
          className="flex-1 rounded-full bg-teal py-3.5 text-base font-semibold text-white hover:bg-teal-dark transition-colors duration-200"
        >
          {stepIndex === REPORT_STEPS.length - 1 ? t.finish : t.continueNext}
        </button>
        <button
          onClick={() => setPaused(true)}
          className="rounded-full bg-white border border-teal/25 px-5 py-3.5 text-base font-medium text-teal hover:bg-teal-light transition-colors duration-200 flex items-center gap-2"
        >
          <Pause className="w-4 h-4" />
          {t.pause}
        </button>
      </div>
    </ScreenShell>
  );
}

function ProgressBar({ progress, stepIndex, total, t }) {
  return (
    <div className="mt-4">
      <div className="flex items-center justify-between mb-2">
        <span className="text-xs font-medium text-stone-400">
          {t.stepOf} {stepIndex + 1} / {total}
        </span>
      </div>
      <div className="h-1.5 w-full bg-cream rounded-full overflow-hidden border border-teal/5">
        <div
          className="h-full bg-gold transition-all duration-300"
          style={{ width: `${Math.max(progress, 4)}%` }}
        />
      </div>
    </div>
  );
}

function StepShell({ title, hint, danger, children }) {
  return (
    <div className="mt-6">
      <h1 className={`text-2xl font-bold font-ethiopic mb-2 ${danger ? 'text-danger' : 'text-teal-dark'}`}>
        {title}
      </h1>
      <p className={`text-sm mb-6 leading-relaxed ${danger ? 'text-danger/80' : 'text-stone-500'}`}>
        {hint}
      </p>
      {children}
    </div>
  );
}

function OptionList({ options, selected, onSelect, withNotes, small }) {
  return (
    <div className="flex flex-col gap-3">
      {options.map((o) => (
        <button
          key={o.id}
          onClick={() => onSelect(o.id)}
          className={`rounded-card border text-left transition-all duration-200 active:scale-[0.99] ${
            small ? 'px-4 py-3' : 'px-5 py-4'
          } ${
            selected === o.id
              ? 'bg-teal text-white border-teal shadow-md'
              : 'bg-white text-teal-dark border-teal/15 hover:border-teal/40'
          }`}
        >
          <div className="flex items-center justify-between gap-3">
            <div>
              <span className={`${small ? 'text-base' : 'text-lg'} font-medium`}>
                {o.label}
              </span>
              {o.note && (
                <span className="block text-sm text-stone-500 mt-0.5">
                  {o.note}
                </span>
              )}
            </div>
            {selected === o.id && <Check className="w-5 h-5 shrink-0" />}
          </div>
        </button>
      ))}
    </div>
  );
}

function LocationStep({ t, draft, set }) {
  const [mode, setMode] = useState(
    draft.locationMode || null
  );
  const [region, setRegion] = useState(draft.region || '');
  const [city, setCity] = useState(draft.city || '');
  const [subcity, setSubcity] = useState(draft.subcity || '');
  const [gpsState, setGpsState] = useState('idle'); // idle | working | done | denied | failed
  const [coords, setCoords] = useState(draft.gpsCoords || null);
  const [manualSaved, setManualSaved] = useState(false);

  const requestGps = () => {
    setGpsState('working');
    if (!navigator.geolocation) {
      setGpsState('failed');
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setCoords({
          lat: Math.round(pos.coords.latitude * 1000) / 1000,
          lng: Math.round(pos.coords.longitude * 1000) / 1000,
        });
        setGpsState('done');
        set('locationMode', 'gps');
        set('gpsCoords', {
          lat: Math.round(pos.coords.latitude * 1000) / 1000,
          lng: Math.round(pos.coords.longitude * 1000) / 1000,
        });
      },
      () => setGpsState('denied'),
      { timeout: 8000 }
    );
  };

  const pickManual = () => {
    setMode('manual');
    set('locationMode', 'manual');
  };

  const skip = () => {
    setMode('skip');
    set('locationMode', 'skip');
  };

  const saveManual = () => {
    set('region', region);
    set('city', city);
    set('subcity', subcity);
    setManualSaved(true);
  };

  return (
    <StepShell title={t.locationTitle} hint={t.locationHint}>
      {!mode && (
        <div className="flex flex-col gap-3">
          <button
            onClick={() => setMode('gps')}
            className="rounded-card border border-teal/15 bg-white text-left px-5 py-4 text-lg font-medium text-teal-dark hover:border-teal/40 transition-all duration-200"
          >
            {t.gpsOption}
          </button>
          <button
            onClick={pickManual}
            className="rounded-card border border-teal/15 bg-white text-left px-5 py-4 text-lg font-medium text-teal-dark hover:border-teal/40 transition-all duration-200"
          >
            {t.manualOption}
          </button>
          <button
            onClick={skip}
            className="rounded-card border border-stone-200 bg-white text-left px-5 py-4 text-lg font-medium text-stone-500 hover:border-stone-400 transition-all duration-200"
          >
            {t.skip}
          </button>
        </div>
      )}

      {mode === 'gps' && gpsState === 'idle' && (
        <div className="rounded-card bg-gold-light border border-gold/30 p-5 fade-in">
          <div className="flex items-start gap-3">
            <MapPin className="w-5 h-5 text-gold-dark shrink-0 mt-0.5" />
            <div>
              <p className="text-base text-teal-dark leading-relaxed mb-4">
                {t.gpsConsent}
              </p>
              <button
                onClick={requestGps}
                className="w-full rounded-full bg-teal py-3 text-base font-semibold text-white hover:bg-teal-dark transition-colors duration-200"
              >
                {t.gpsAllow}
              </button>
            </div>
          </div>
        </div>
      )}

      {mode === 'gps' && gpsState === 'working' && (
        <p className="text-base text-stone-500 fade-in">{t.gpsAllow}…</p>
      )}

      {mode === 'gps' && gpsState === 'done' && coords && (
        <div className="rounded-card bg-teal-light border border-teal/20 p-5 flex items-start gap-3 fade-in">
          <MapPin className="w-5 h-5 text-teal shrink-0 mt-0.5" />
          <p className="text-base text-teal-dark font-medium">
            {coords.lat}°, {coords.lng}°
          </p>
        </div>
      )}

      {mode === 'gps' && gpsState === 'denied' && (
        <p className="text-base text-danger fade-in">{t.gpsDenied}</p>
      )}
      {mode === 'gps' && gpsState === 'failed' && (
        <p className="text-base text-danger fade-in">{t.gpsFailed}</p>
      )}

      {mode === 'manual' && (
        <div className="flex flex-col gap-3 fade-in">
          <select
            value={region}
            onChange={(e) => setRegion(e.target.value)}
            className="w-full rounded-card border border-teal/20 bg-white px-4 py-3.5 text-base text-teal-dark outline-none focus:border-teal transition-colors duration-200"
          >
            <option value="">{t.regionLabel}</option>
            {REGIONS.map((r) => (
              <option key={r} value={r}>
                {t[r]}
              </option>
            ))}
          </select>
          <input
            value={city}
            onChange={(e) => setCity(e.target.value)}
            placeholder={t.cityLabel}
            className="w-full rounded-card border border-teal/20 bg-white px-4 py-3.5 text-base text-teal-dark outline-none focus:border-teal transition-colors duration-200"
          />
          <input
            value={subcity}
            onChange={(e) => setSubcity(e.target.value)}
            placeholder={t.subcityLabel}
            className="w-full rounded-card border border-teal/20 bg-white px-4 py-3.5 text-base text-teal-dark outline-none focus:border-teal transition-colors duration-200"
          />
          <button
            onClick={saveManual}
            disabled={!region}
            className="w-full rounded-full bg-teal py-3.5 text-base font-semibold text-white hover:bg-teal-dark disabled:opacity-40 disabled:cursor-not-allowed transition-colors duration-200"
          >
            {t.saveArea}
          </button>
          {manualSaved && (
            <p className="text-sm text-teal flex items-center gap-1.5 fade-in">
              <Check className="w-4 h-4" />
              {t.locationSaved}
            </p>
          )}
        </div>
      )}

      {mode === 'skip' && (
        <p className="text-base text-stone-400 fade-in">{t.locationSkipped}</p>
      )}
    </StepShell>
  );
}

function PausedOverlay({ t, stepIndex, progress, onResume, onExit, languageSwitcher }) {
  return (
    <div className="min-h-screen flex flex-col fade-in">
      <header className="flex items-center justify-between gap-2 px-4 pt-4">
        <div />
        <div className="flex items-center gap-2">
          {languageSwitcher}
          <ExitButton onExit={onExit} t={t} />
        </div>
      </header>

      <div className="flex-1 flex flex-col items-center justify-center px-6 text-center">
        <div className="w-16 h-16 rounded-full bg-teal-light flex items-center justify-center mb-6">
          <Pause className="w-7 h-7 text-teal" />
        </div>
        <h1 className="text-2xl font-bold text-teal-dark font-ethiopic mb-3">
          {t.pause}
        </h1>
        <p className="text-base text-stone-500 leading-relaxed max-w-[300px] mb-2">
          {t.stepOf} {stepIndex + 1}
        </p>
        <div className="h-1.5 w-48 bg-cream rounded-full overflow-hidden mb-8 border border-teal/5">
          <div
            className="h-full bg-gold transition-all duration-300"
            style={{ width: `${Math.max(progress, 4)}%` }}
          />
        </div>
        <button
          onClick={onResume}
          className="w-full max-w-[300px] rounded-full bg-teal py-4 text-lg font-semibold text-white hover:bg-teal-dark transition-colors duration-200 flex items-center justify-center gap-2"
        >
          <Play className="w-5 h-5" />
          {t.resumeReport}
        </button>
      </div>
    </div>
  );
}

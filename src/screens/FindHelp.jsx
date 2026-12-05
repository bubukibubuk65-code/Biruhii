import { useState } from 'react';
import { Phone, Navigation, Clock, FileText, Coins, MapPin, Building2 } from 'lucide-react';
import ScreenShell from '@/components/ScreenShell';
import BottomBar from '@/components/BottomBar';
import ExitButton from '@/components/ExitButton';
import { PROVIDERS } from '@/data/mockData';

const FILTERS = ['filterAll', 'filterPolice', 'filterHealth', 'filterLegal', 'filterShelter', 'filterCounselling'];

const FILTER_TYPE = {
  filterAll: null,
  filterPolice: 'police',
  filterHealth: 'health',
  filterLegal: 'legal',
  filterShelter: 'shelter',
  filterCounselling: 'counselling',
};

export default function FindHelp({
  t,
  location,
  onExit,
  languageSwitcher,
}) {
  const [filter, setFilter] = useState('filterAll');

  const visible = PROVIDERS.filter(
    (p) => !FILTER_TYPE[filter] || p.type === FILTER_TYPE[filter]
  );

  return (
    <ScreenShell
        footer={t.footerNote}
      language={languageSwitcher}
      topRight={<ExitButton onExit={onExit} t={t} />}
      bottom={<BottomBar t={t} />}
    >
      <h1 className="text-2xl font-bold text-teal-dark font-ethiopic mb-1 mt-2">
        {t.findHelpTitle}
      </h1>
      <p className="text-sm text-stone-500 mb-4 leading-relaxed">{t.findHelpHint}</p>

      <div className="flex items-center gap-1.5 text-sm text-teal mb-4">
        <MapPin className="w-4 h-4 shrink-0" />
        <span>{location ? t.useMyArea : t.changeArea}</span>
      </div>

      <div className="flex gap-2 overflow-x-auto pb-3 -mx-4 px-4 mb-2">
        {FILTERS.map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`shrink-0 min-h-[44px] rounded-full px-5 py-2.5 text-base font-medium transition-colors duration-200 ${
              filter === f
                ? 'bg-teal text-white'
                : 'bg-white text-teal border border-teal/20 hover:bg-teal-light'
            }`}
          >
            {t[f]}
          </button>
        ))}
      </div>

      <div className="flex flex-col gap-4 mt-4">
        {visible.map((p) => (
          <ProviderCard key={p.id} p={p} t={t} />
        ))}
      </div>
    </ScreenShell>
  );
}

function ProviderCard({ p, t }) {
  return (
    <div className="rounded-card bg-white border border-teal/10 p-5 fade-in">
      <div className="flex items-start gap-3 mb-3">
        <div className="w-9 h-9 rounded-full bg-teal-light flex items-center justify-center shrink-0">
          <Building2 className="w-4.5 h-4.5 text-teal" />
        </div>
        <div>
          <h2 className="text-base font-semibold text-teal-dark leading-snug">
            {p.name}
          </h2>
          <div className="flex items-center gap-2 mt-1">
            <span className="rounded-full bg-gold-light px-2.5 py-0.5 text-sm font-medium text-gold-dark">
              {t[p.typeKey]}
            </span>
            <span className="text-sm text-stone-500">{p.distanceKm} km</span>
          </div>
        </div>
      </div>

      <dl className="text-base text-stone-600 space-y-1.5 mb-4">
        <div className="flex items-start gap-2">
          <Clock className="w-4 h-4 text-stone-400 shrink-0 mt-0.5" />
          <span><span className="font-medium">{t.hours}:</span> {p.hours}</span>
        </div>
        <div className="flex items-start gap-2">
          <FileText className="w-4 h-4 text-stone-400 shrink-0 mt-0.5" />
          <span><span className="font-medium">{t.bring}:</span> {p.bring}</span>
        </div>
        <div className="flex items-start gap-2">
          <Coins className="w-4 h-4 text-stone-400 shrink-0 mt-0.5" />
          <span><span className="font-medium">{t.cost}:</span> {p.cost === 'free' ? t.free : p.cost}</span>
        </div>
      </dl>

      <div className="flex gap-3">
        <a
          href="tel:7711"
          className="flex-1 min-h-[44px] rounded-full bg-teal py-2.5 text-center text-base font-semibold text-white hover:bg-teal-dark transition-colors duration-200 flex items-center justify-center gap-1.5"
        >
          <Phone className="w-4 h-4" />
          {t.call}
        </a>
        <button
          onClick={() => {}}
          className="flex-1 min-h-[44px] rounded-full bg-white border border-teal/30 py-2.5 text-center text-base font-medium text-teal hover:bg-teal-light transition-colors duration-200 flex items-center justify-center gap-1.5"
        >
          <Navigation className="w-4 h-4" />
          {t.directions}
        </button>
      </div>
    </div>
  );
}

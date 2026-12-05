import { useState } from 'react';
import { Shield } from 'lucide-react';

export default function PrivacyBadge({ t }) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="flex items-center gap-1.5 min-h-[40px] rounded-full bg-teal-light border border-teal/25 px-3.5 text-sm font-medium text-teal-dark hover:bg-teal-light/80 transition-colors duration-200"
      >
        <Shield className="w-3.5 h-3.5" />
        <span>{t.noTraces}</span>
      </button>

      {open && (
        <div
          className="fixed inset-0 z-30 flex items-end justify-center bg-black/30 px-4 pb-6 sm:items-center fade-in"
          onClick={() => setOpen(false)}
        >
          <div
            className="w-full max-w-[380px] rounded-card bg-white p-6 shadow-xl fade-in"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-2 mb-3">
              <Shield className="w-5 h-5 text-teal" />
              <h2 className="text-lg font-semibold text-teal-dark">
                {t.privacyTitle}
              </h2>
            </div>
            <p className="text-base leading-relaxed text-stone-600 mb-5">
              {t.privacyBody}
            </p>
            <button
              onClick={() => setOpen(false)}
              className="w-full rounded-full bg-teal py-3 text-base font-semibold text-white hover:bg-teal-dark transition-colors duration-200"
            >
              OK
            </button>
          </div>
        </div>
      )}
    </>
  );
}

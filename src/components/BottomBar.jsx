import { PhoneCall } from 'lucide-react';

export default function BottomBar({ t }) {
  return (
    <div className="w-full bg-danger text-white text-center text-sm font-medium px-4 py-3 rounded-card flex items-center justify-center gap-2">
      <PhoneCall className="w-4 h-4 shrink-0" />
      <span>{t.urgentHelp}</span>
    </div>
  );
}

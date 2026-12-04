import { LogOut } from 'lucide-react';

export default function ExitButton({ onExit, t }) {
  return (
    <button
      onClick={onExit}
      className="flex items-center gap-1.5 rounded-full bg-white border border-danger/25 px-3 py-1.5 text-sm font-medium text-danger hover:bg-danger hover:text-white transition-colors duration-200"
      title={t.exit}
    >
      <LogOut className="w-4 h-4" />
      <span>{t.exit}</span>
    </button>
  );
}

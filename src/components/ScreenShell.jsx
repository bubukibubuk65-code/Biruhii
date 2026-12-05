export default function ScreenShell({ children, topRight, bottom, language, privacy, footer }) {
  return (
    <div className="flex flex-col min-h-screen fade-in">
      <header className="flex items-center justify-between gap-2 px-4 pt-4">
        <div className="flex items-center gap-2">{privacy}</div>
        <div className="flex items-center gap-2">
          {language}
          {topRight}
        </div>
      </header>
      <main className="flex-1 px-4 py-6">{children}</main>
      {footer && (
        <p className="px-4 pb-3 text-center text-xs text-stone-400">{footer}</p>
      )}
      {bottom && <div className="px-4 pb-6">{bottom}</div>}
    </div>
  );
}

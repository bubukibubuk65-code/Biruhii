import { useState } from 'react';
import { translations } from '@/i18n/translations';
import LanguageSwitcher from '@/components/LanguageSwitcher';
import DecoyScreen from '@/screens/DecoyScreen';
import LanguageScreen from '@/screens/LanguageScreen';
import AccessScreen from '@/screens/AccessScreen';
import HomeScreen from '@/screens/HomeScreen';
import PlaceholderScreen from '@/screens/PlaceholderScreen';
import ReportFlow from '@/screens/ReportFlow';
import ReportDone from '@/screens/ReportDone';

const PLACEHOLDERS = {
  findHelp: ['findHelp', 'findHelpDesc'],
  record: ['record', 'recordDesc'],
  learn: ['learn', 'learnDesc'],
  myReports: ['myReports', 'myReportsDesc'],
};

export default function App() {
  const [screen, setScreen] = useState('decoy');
  const [lang, setLang] = useState('en');
  const [safeMode, setSafeMode] = useState(false);
  const [auth, setAuth] = useState(null);
  const [reportDraft, setReportDraft] = useState({});
  const [completedReport, setCompletedReport] = useState(null);

  const t = translations[lang] ?? translations.en;

  // Clears every piece of in-memory state and returns to the decoy.
  const exitToDecoy = () => {
    setScreen('decoy');
    setLang('en');
    setSafeMode(false);
    setAuth(null);
    setReportDraft({});
    setCompletedReport(null);
  };

  const handlePinCorrect = (mode) => {
    setSafeMode(mode === 'safe');
    setScreen('language');
  };

  const handleGuest = () => {
    setAuth(null);
    setScreen('home');
  };

  const handleLogin = (credentials) => {
    setAuth(credentials);
    setScreen('home');
  };

  const handleReportComplete = (report) => {
    setCompletedReport(report);
    setReportDraft({});
  };

  const languageSwitcher = (
    <LanguageSwitcher lang={lang} onChange={setLang} t={t} />
  );

  let content = null;
  if (screen === 'decoy') {
    content = <DecoyScreen t={t} onPinCorrect={handlePinCorrect} />;
  } else if (screen === 'language') {
    content = (
      <LanguageScreen
        t={t}
        lang={lang}
        onLangChange={setLang}
        onContinue={() => setScreen('access')}
        onExit={exitToDecoy}
      />
    );
  } else if (screen === 'access') {
    content = (
      <AccessScreen
        t={t}
        lang={lang}
        onLangChange={setLang}
        onGuest={handleGuest}
        onLogin={handleLogin}
        onExit={exitToDecoy}
      />
    );
  } else if (screen === 'home') {
    content = (
      <HomeScreen
        t={t}
        safeMode={safeMode}
        languageSwitcher={languageSwitcher}
        onExit={exitToDecoy}
        onNavigate={setScreen}
      />
    );
  } else if (screen === 'report' && !safeMode) {
    content = (
      <ReportFlow
        t={t}
        lang={lang}
        draft={reportDraft}
        setDraft={setReportDraft}
        onComplete={handleReportComplete}
        onExit={exitToDecoy}
        languageSwitcher={languageSwitcher}
      />
    );
  } else if (screen === 'reportDone' && completedReport) {
    content = (
      <ReportDone
        t={t}
        caseKey={completedReport.caseKey}
        consent={completedReport.consent}
        onExit={exitToDecoy}
        languageSwitcher={languageSwitcher}
        onHome={() => setScreen('home')}
      />
    );
  } else if (PLACEHOLDERS[screen]) {
    const [titleKey, descKey] = PLACEHOLDERS[screen];
    content = (
      <PlaceholderScreen
        t={t}
        title={t[titleKey]}
        description={
          safeMode || screen === 'myReports' ? t.emptyHere : t[descKey]
        }
        onBack={() => setScreen('home')}
        onExit={exitToDecoy}
        languageSwitcher={languageSwitcher}
      />
    );
  } else {
    content = null;
  }

  return (
    <div className="min-h-screen bg-cream flex justify-center">
      <div className="w-full max-w-[420px] bg-cream min-h-screen relative">
        {content}
      </div>
    </div>
  );
}

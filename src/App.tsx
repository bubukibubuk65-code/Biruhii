import { useState } from 'react';
import { translations } from '@/i18n/translations';
import LanguageSwitcher from '@/components/LanguageSwitcher';
import DecoyScreen from '@/screens/DecoyScreen';
import LanguageScreen from '@/screens/LanguageScreen';
import AccessScreen from '@/screens/AccessScreen';
import HomeScreen from '@/screens/HomeScreen';
import ReportFlow from '@/screens/ReportFlow';
import ReportDone from '@/screens/ReportDone';
import ReportStatus from '@/screens/ReportStatus';
import FindHelp from '@/screens/FindHelp';
import RecordScreen from '@/screens/RecordScreen';
import LearnScreen from '@/screens/LearnScreen';
import PlaceholderScreen from '@/screens/PlaceholderScreen';

export default function App() {
  const [screen, setScreen] = useState('decoy');
  const [lang, setLang] = useState('en');
  const [safeMode, setSafeMode] = useState(false);
  const [auth, setAuth] = useState(null);
  const [reportDraft, setReportDraft] = useState({});
  const [completedReport, setCompletedReport] = useState(null);
  const [location, setLocation] = useState(null);

  const t = translations[lang] ?? translations.en;

  // Clears every piece of in-memory state and returns to the decoy.
  const exitToDecoy = () => {
    setScreen('decoy');
    setLang('en');
    setSafeMode(false);
    setAuth(null);
    setReportDraft({});
    setCompletedReport(null);
    setLocation(null);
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
    if (report.gpsCoords) setLocation(report.gpsCoords);
    else if (report.region) setLocation(report.region);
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
  } else if (screen === 'report') {
    content = safeMode ? (
      <PlaceholderScreen
        t={t}
        title={t.report}
        description={t.emptyHere}
        onBack={() => setScreen('home')}
        onExit={exitToDecoy}
        languageSwitcher={languageSwitcher}
      />
    ) : (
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
  } else if (screen === 'reportDone' && completedReport && !safeMode) {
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
  } else if (screen === 'myReports') {
    content = (
      <ReportStatus
        t={t}
        safeMode={safeMode}
        caseKey={completedReport?.caseKey ?? 'K7M2-Q4XP'}
        onExit={exitToDecoy}
        languageSwitcher={languageSwitcher}
      />
    );
  } else if (screen === 'findHelp') {
    content = (
      <FindHelp
        t={t}
        location={location}
        onExit={exitToDecoy}
        languageSwitcher={languageSwitcher}
      />
    );
  } else if (screen === 'record') {
    content = (
      <RecordScreen
        t={t}
        safeMode={safeMode}
        onExit={exitToDecoy}
        languageSwitcher={languageSwitcher}
      />
    );
  } else if (screen === 'learn') {
    content = (
      <LearnScreen
        t={t}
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

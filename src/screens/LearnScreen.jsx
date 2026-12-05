import { useState, useRef, useEffect } from 'react';
import { Send, Mic, Volume2, PhoneCall, MessageCircle } from 'lucide-react';
import ScreenShell from '@/components/ScreenShell';
import BottomBar from '@/components/BottomBar';
import ExitButton from '@/components/ExitButton';
import { LEARN_CARDS, CHAT_RULES, URGENT_WORDS } from '@/data/mockData';

export default function LearnScreen({
  t,
  onExit,
  languageSwitcher,
}) {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [urgent, setUrgent] = useState(false);
  const [openCard, setOpenCard] = useState(null);
  const [voiceHint, setVoiceHint] = useState(false);
  const [speaking, setSpeaking] = useState(false);
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, urgent]);

  useEffect(() => {
    return () => {
      if (typeof speechSynthesis !== 'undefined') speechSynthesis.cancel();
    };
  }, []);

  const answer = (text) => {
    const lower = text.toLowerCase();
    const isUrgent = URGENT_WORDS.some((w) => lower.includes(w));
    setUrgent(isUrgent);

    const rule = CHAT_RULES.find((r) => r.match.some((m) => lower.includes(m)));
    const reply = rule ? t[rule.answerKey] : t.chatFallback;
    setMessages((m) => [
      ...m,
      { id: Date.now(), from: 'user', text },
      { id: Date.now() + 1, from: 'bot', text: reply },
    ]);
  };

  const send = (e) => {
    e.preventDefault();
    if (!input.trim()) return;
    answer(input.trim());
    setInput('');
  };

  const mockVoice = () => {
    setVoiceHint(true);
    setTimeout(() => {
      setVoiceHint(false);
      setInput(t.cardWhatGbv + '?');
    }, 900);
  };

  const readAloud = () => {
    const last = [...messages].reverse().find((m) => m.from === 'bot');
    if (!last || typeof speechSynthesis === 'undefined') return;
    if (speaking) {
      speechSynthesis.cancel();
      setSpeaking(false);
      return;
    }
    const utter = new SpeechSynthesisUtterance(last.text);
    utter.onend = () => setSpeaking(false);
    setSpeaking(true);
    speechSynthesis.speak(utter);
  };

  return (
    <ScreenShell
        footer={t.footerNote}
      language={languageSwitcher}
      topRight={<ExitButton onExit={onExit} t={t} />}
      bottom={<BottomBar t={t} />}
    >
      <h1 className="text-2xl font-bold text-teal-dark font-ethiopic mb-1 mt-2">
        {t.learnTitle}
      </h1>
      <p className="text-sm text-stone-500 mb-4 leading-relaxed">{t.learnHint}</p>

      {urgent && (
        <div className="rounded-card bg-danger/10 border border-danger/30 p-4 mb-4 flex items-start gap-3 fade-in">
          <PhoneCall className="w-5 h-5 text-danger shrink-0 mt-0.5" />
          <p className="text-base font-medium text-danger leading-relaxed">
            {t.urgentCard}
          </p>
        </div>
      )}

      {messages.length > 0 && (
        <div className="flex flex-col gap-3 mb-4 max-h-[40vh] overflow-y-auto">
          {messages.map((m) => (
            <div
              key={m.id}
              className={`flex ${m.from === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`rounded-card px-4 py-3 max-w-[85%] text-base leading-relaxed ${
                  m.from === 'user'
                    ? 'bg-teal text-white'
                    : 'bg-white border border-teal/10 text-stone-700'
                }`}
              >
                {m.text}
              </div>
            </div>
          ))}
          <div ref={bottomRef} />
        </div>
      )}

      <form onSubmit={send} className="flex gap-2 mb-2">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder={t.chatPlaceholder}
          className="flex-1 min-h-[48px] rounded-full border border-teal/25 bg-white px-5 text-base text-teal-dark outline-none focus:border-teal transition-colors duration-200"
        />
        <button
          type="button"
          onClick={mockVoice}
          title={t.voiceInput}
          aria-label={t.voiceInput}
          className={`min-h-[48px] min-w-[48px] rounded-full border border-teal/25 px-3 transition-colors duration-200 ${
            voiceHint ? 'bg-gold text-white border-gold' : 'bg-white text-teal hover:bg-teal-light'
          }`}
        >
          <Mic className="w-5 h-5" />
        </button>
        <button
          type="button"
          onClick={readAloud}
          title={t.readAloud}
          aria-label={t.readAloud}
          className={`min-h-[48px] min-w-[48px] rounded-full border border-teal/25 px-3 transition-colors duration-200 ${
            speaking ? 'bg-teal text-white' : 'bg-white text-teal hover:bg-teal-light'
          }`}
        >
          <Volume2 className="w-5 h-5" />
        </button>
        <button
          type="submit"
          title={t.chatSend}
          aria-label={t.chatSend}
          className="min-h-[48px] min-w-[48px] rounded-full bg-teal text-white hover:bg-teal-dark transition-colors duration-200 flex items-center justify-center"
        >
          <Send className="w-5 h-5" />
        </button>
      </form>

      <p className="text-sm text-stone-500 text-center mb-6">{t.chatDisclaimer}</p>

      <div className="grid grid-cols-2 gap-3">
        {LEARN_CARDS.map((c) => (
          <button
            key={c.id}
            onClick={() => setOpenCard(openCard === c.id ? null : c.id)}
            className="rounded-card bg-white border border-teal/10 p-4 min-h-[56px] text-left hover:border-teal/30 transition-all duration-200"
          >
            <MessageCircle className="w-4 h-4 text-gold-dark mb-2" />
            <span className="block text-base font-semibold text-teal-dark leading-snug">
              {t[c.titleKey]}
            </span>
            {openCard === c.id && (
              <span className="block text-sm text-stone-600 mt-2 leading-relaxed fade-in">
                {t[c.bodyKey]}
              </span>
            )}
          </button>
        ))}
      </div>
    </ScreenShell>
  );
}

// FICTIONAL mock data for the Bruh prototype shell.
export const homeCards = [
  { id: 'report', screen: 'report', icon: 'FileWarning' },
  { id: 'findHelp', screen: 'findHelp', icon: 'HeartHandshake' },
  { id: 'record', screen: 'record', icon: 'Mic' },
  { id: 'learn', screen: 'learn', icon: 'BookOpen' },
];

export const PLACEHOLDER_SCREENS = ['findHelp', 'record', 'learn', 'myReports'];

// Report flow step types (fictional).
export const REPORT_TYPES = [
  { id: 'typePhysical', key: 'typePhysical' },
  { id: 'typeThreats', key: 'typeThreats' },
  { id: 'typeSexual', key: 'typeSexual' },
  { id: 'typeEmotional', key: 'typeEmotional' },
  { id: 'typeEconomic', key: 'typeEconomic' },
  { id: 'typeOther', key: 'typeOther' },
];

export const WHEN_OPTIONS = ['whenToday', 'whenThisWeek', 'whenThisMonth', 'whenLonger'];

export const SAFE_OPTIONS = ['safeYes', 'safeNo', 'safeUnsure'];

export const CONTACT_WHO = ['contactSelf', 'contactTrusted', 'contactService', 'contactNone'];

export const CONTACT_HOW = ['contactHowCall', 'contactHowSms', 'contactHowInPerson', 'contactHowApp'];

export const REGIONS = ['regionAddis', 'regionOromia', 'regionAmhara', 'regionTigray', 'regionSomali', 'regionAfari', 'regionOther'];

export const CONSENT_LEVELS = [
  { id: 'consentAnonymous', noteKey: 'consentAnonymousNote' },
  { id: 'consentConfidential', noteKey: 'consentConfidentialNote' },
  { id: 'consentShare', noteKey: 'consentShareNote' },
];

export const REPORT_STEPS = ['type', 'when', 'safe', 'contact', 'location', 'consent'];

// Report status timeline (fictional demo case).
export const STATUS_STAGES = ['stageSubmitted', 'stageReview', 'stageReferred', 'stageScheduled', 'stageClosed'];

// FICTIONAL providers. Distances are relative hints, not real coordinates.
export const PROVIDERS = [
  { id: 'p1', name: 'Central Police Station — Women & Children Desk', type: 'police', typeKey: 'filterPolice', distanceKm: 1.2, hours: '24 hours', bring: 'Any ID if available (not required)', cost: 'free' },
  { id: 'p2', name: 'St. Marys Health Centre', type: 'health', typeKey: 'filterHealth', distanceKm: 2.0, hours: 'Mon–Sat, 8:00–20:00', bring: 'ID card if available', cost: 'free' },
  { id: 'p3', name: 'Hope Legal Aid Centre', type: 'legal', typeKey: 'filterLegal', distanceKm: 3.4, hours: 'Mon–Fri, 9:00–17:00', bring: 'Any papers about the case (optional)', cost: 'free' },
  { id: 'p4', name: 'Selin Safe House (shelter)', type: 'shelter', typeKey: 'filterShelter', distanceKm: 5.1, hours: '24 hours, call first', bring: 'Nothing — they provide basics', cost: 'free' },
  { id: 'p5', name: 'Amani Counselling Rooms', type: 'counselling', typeKey: 'filterCounselling', distanceKm: 2.8, hours: 'Mon–Sat, 9:00–18:00', bring: 'Nothing', cost: 'free first visit' },
  { id: 'p6', name: 'Riverside Clinic', type: 'health', typeKey: 'filterHealth', distanceKm: 4.3, hours: 'Daily, 24 hours', bring: 'ID card if available', cost: 'small fee, waived if unable' },
  { id: 'p7', name: 'City University Legal Clinic', type: 'legal', typeKey: 'filterLegal', distanceKm: 6.0, hours: 'Tue & Thu, 14:00–18:00', bring: 'Notes about what happened', cost: 'free' },
  { id: 'p8', name: 'Peace & Comfort Shelter', type: 'shelter', typeKey: 'filterShelter', distanceKm: 7.5, hours: '24 hours, call first', bring: 'Nothing', cost: 'free' },
];

// Canned chatbot answers (fictional, general information only).
export const CHAT_RULES = [
  { match: ['what counts', 'gbv', 'violence mean', 'definition'], answerKey: 'cardWhatGbvBody' },
  { match: ['right', 'law', 'legal', 'allowed'], answerKey: 'cardRightsBody' },
  { match: ['where', 'help', 'service', 'shelter', 'police', 'hospital', 'report'], answerKey: 'cardWhereHelpBody' },
  { match: ['friend', 'sister', 'someone', 'help her'], answerKey: 'cardHelpFriendBody' },
  { match: ['safe', 'hurt', 'danger', 'now', 'emergency'], answerKey: 'cardWhereHelpBody' },
];

export const URGENT_WORDS = ['hurt', 'danger', 'now', 'kill', 'hit', 'bleeding', 'threat'];

export const CHAT_FALLBACK = 'chatFallback';

export const LEARN_CARDS = [
  { id: 'c1', titleKey: 'cardWhatGbv', bodyKey: 'cardWhatGbvBody' },
  { id: 'c2', titleKey: 'cardRights', bodyKey: 'cardRightsBody' },
  { id: 'c3', titleKey: 'cardWhereHelp', bodyKey: 'cardWhereHelpBody' },
  { id: 'c4', titleKey: 'cardHelpFriend', bodyKey: 'cardHelpFriendBody' },
];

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

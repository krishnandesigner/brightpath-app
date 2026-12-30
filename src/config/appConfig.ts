export type ClassLevel = 1 | 2 | 3 | 4 | 5;

export const APP_CONFIG = {
  appName: 'BrightPath',
  tagline: 'Interactive ICSE Learning',
  schoolName: 'BrightPath Pilot School',
  curriculum: 'ICSE',
  stage: 'Private Prototype',
  /**
   * Login screen is intentionally hidden during the initial prototype stage.
   * Switch to `true` once the NestJS authentication API is connected.
   */
  enableLogin: false,
  /**
   * Future Node.js + NestJS + PostgreSQL API endpoint.
   * Leave empty in prototype mode to use the local storage seed adapter.
   */
  apiBaseUrl: import.meta.env.VITE_API_BASE_URL ?? '',
  /**
   * Optional future Cloud TTS endpoint (e.g. Google Cloud TTS / Azure Speech / ElevenLabs proxy)
   * accepting POST { text, lang } and returning audio/mpeg.
   */
  ttsApiUrl: import.meta.env.VITE_TTS_API_URL ?? '',
  supportedClasses: [1, 2, 3, 4, 5] as ClassLevel[],
  futureClassExpansion: 'Classes 1–10',
  splashDurationMs: 2400,
  defaultStudent: {
    id: 'stu-default',
    name: 'Student',
    fullName: 'Student',
    classLevel: 4 as ClassLevel,
    section: 'A',
    parentName: 'Parent',
  },
} as const;

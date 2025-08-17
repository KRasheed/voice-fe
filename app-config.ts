import type { AppConfig } from './lib/types';

export const APP_CONFIG_DEFAULTS: AppConfig = {
  companyName: 'Guitar Center',
  pageTitle: 'Guitar Center AI Agent',
  pageDescription: 'A voice agent to help customers in shopping at Guitar Center',

  supportsChatInput: true,
  supportsVideoInput: true,
  supportsScreenShare: true,
  isPreConnectBufferEnabled: true,

  logo: '/guitar_center.png',
  accent: '#002cf2',
  logoDark: '/guitar_center.png',
  accentDark: '#1fd5f9',
  startButtonText: 'Start call',
};

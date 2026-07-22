declare global {
  interface Window {
    SpeechRecognition: any;
    webkitSpeechRecognition: any;
  }
}

export enum Language {
  EN = 'en',
  HI = 'hi',
  KN = 'kn',
}

export type FontSize = 'text-base' | 'text-lg' | 'text-xl';

export interface User {
  id: string;
  username: string;
  email?: string;
}

export interface EmergencyContact {
  id: string;
  name: string;
  phone: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  parts: { text: string }[];
}
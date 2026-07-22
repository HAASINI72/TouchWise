
import React, { createContext, useState, useContext, ReactNode, useCallback, useEffect } from 'react';
import { User, Language, FontSize, EmergencyContact } from '../types';
import { TRANSLATIONS } from '../constants';

interface AppContextType {
  user: User | null;
  language: Language;
  fontSize: FontSize;
  darkMode: boolean;
  highContrast: boolean;
  emergencyContacts: EmergencyContact[];
  isEmergencySetupOpen: boolean;
  isWalkthroughOpen: boolean;
  login: (user: User) => void;
  logout: () => void;
  signUp: (user: User) => void;
  closeEmergencySetup: () => void;
  setIsWalkthroughOpen: (isOpen: boolean) => void;
  setLanguage: (language: Language) => void;
  setFontSize: (size: FontSize) => void;
  setDarkMode: (value: boolean) => void;
  setHighContrast: (value: boolean) => void;
  setEmergencyContacts: React.Dispatch<React.SetStateAction<EmergencyContact[]>>;
  t: (key: string, subkey?: string, subsubkey?: string) => string;
  speak: (text: string, lang: Language) => void;
  cancelSpeech: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppContextProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [language, setLanguage] = useState<Language>(Language.EN);
  const [fontSize, setFontSizeState] = useState<FontSize>(() => {
    return (localStorage.getItem('touchwise_font_size') as FontSize) || 'text-base';
  });
  const [darkMode, setDarkModeState] = useState<boolean>(() => {
    return localStorage.getItem('touchwise_dark_mode') === 'true';
  });
  const [emergencyContacts, setEmergencyContacts] = useState<EmergencyContact[]>([]);
  const [isEmergencySetupOpen, setIsEmergencySetupOpen] = useState(false);
  const [isWalkthroughOpen, setIsWalkthroughOpen] = useState(false);

  const setFontSize = (size: FontSize) => {
    setFontSizeState(size);
    localStorage.setItem('touchwise_font_size', size);
  };

  useEffect(() => {
    let ratio = '1.0';
    if (fontSize === 'text-lg') ratio = '1.22';
    if (fontSize === 'text-xl') ratio = '1.45';

    document.documentElement.style.setProperty('--font-scale-ratio', ratio);
    document.documentElement.classList.remove('font-scale-small', 'font-scale-medium', 'font-scale-large');
    if (fontSize === 'text-base') document.documentElement.classList.add('font-scale-small');
    if (fontSize === 'text-lg') document.documentElement.classList.add('font-scale-medium');
    if (fontSize === 'text-xl') document.documentElement.classList.add('font-scale-large');
  }, [fontSize]);

  const setDarkMode = (val: boolean) => {
    setDarkModeState(val);
    localStorage.setItem('touchwise_dark_mode', String(val));
    if (val) {
      document.documentElement.classList.add('dark', 'dark-mode');
    } else {
      document.documentElement.classList.remove('dark', 'dark-mode');
    }
  };

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark', 'dark-mode');
    } else {
      document.documentElement.classList.remove('dark', 'dark-mode');
    }
    // Remove any legacy high contrast class
    document.documentElement.classList.remove('high-contrast');
  }, [darkMode]);

  const login = (userData: User) => {
    setUser(userData);
    // Dummy contacts for demo login
    if (emergencyContacts.length === 0) {
        setEmergencyContacts([
            { id: '1', name: 'Sarah', phone: '123-456-7890' },
            { id: '2', name: 'Local Police', phone: '911' },
        ]);
    }
    // Check if they need walkthrough
    const hasSeen = localStorage.getItem('touchwise_walkthrough_seen');
    if (!hasSeen) {
      setIsWalkthroughOpen(true);
    }
  };
  
  const logout = () => {
    setUser(null);
    setEmergencyContacts([]);
  };

  const signUp = (userData: User) => {
    setUser(userData);
    setEmergencyContacts([]); // Start with fresh contacts
    setIsEmergencySetupOpen(true); // Open the modal for new users
    setIsWalkthroughOpen(true); // Always show walkthrough for brand new signups
  };

  const closeEmergencySetup = () => {
    setIsEmergencySetupOpen(false);
  };

  const speak = useCallback((text: string, lang: Language) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = lang;
      window.speechSynthesis.speak(utterance);
    } else {
      console.warn("Speech Synthesis not supported in this browser.");
    }
  }, []);

  const cancelSpeech = useCallback(() => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
  }, []);

  const t = useCallback((key: string, subkey?: string, subsubkey?: string): string => {
    const translations = TRANSLATIONS[language] || TRANSLATIONS[Language.EN];
    let result: any = translations;
    const path = [key, subkey, subsubkey].filter(Boolean) as string[];
    
    for (const p of path) {
        if (result && typeof result === 'object' && p in result) {
            result = result[p];
        } else {
            // Path doesn't exist, return the key path as a fallback
            return path.join('.');
        }
    }

    if (typeof result === 'string') {
        return result;
    }

    // The path led to an object, not a string. Return the key path as a fallback.
    return path.join('.');
  }, [language]);


  return (
    <AppContext.Provider value={{ user, language, fontSize, darkMode, highContrast: darkMode, emergencyContacts, isEmergencySetupOpen, isWalkthroughOpen, login, logout, signUp, closeEmergencySetup, setIsWalkthroughOpen, setLanguage, setFontSize, setDarkMode, setHighContrast: setDarkMode, setEmergencyContacts, t, speak, cancelSpeech }}>
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useAppContext must be used within an AppContextProvider');
  }
  return context;
};
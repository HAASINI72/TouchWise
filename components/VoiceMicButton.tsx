import React, { useState, useEffect, useRef } from 'react';
import { Mic, MicOff } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import { Language } from '../types';

interface VoiceMicButtonProps {
  onTranscript: (text: string) => void;
  className?: string;
  size?: 'sm' | 'md' | 'lg';
  mode?: 'append' | 'replace';
  label?: string;
  placeholderPrompt?: string;
}

export const VoiceMicButton: React.FC<VoiceMicButtonProps> = ({
  onTranscript,
  className = '',
  size = 'md',
  mode = 'append',
  label,
  placeholderPrompt,
}) => {
  const { language } = useAppContext();
  const [isListening, setIsListening] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const recognitionRef = useRef<any>(null);

  // Map app Language enum to SpeechRecognition BCP 47 tag
  const getLanguageTag = (lang: Language) => {
    switch (lang) {
      case Language.HI:
        return 'hi-IN';
      case Language.KN:
        return 'kn-IN';
      default:
        return 'en-US';
    }
  };

  useEffect(() => {
    return () => {
      if (recognitionRef.current) {
        try {
          recognitionRef.current.stop();
        } catch (e) {
          // Ignore error on cleanup
        }
      }
    };
  }, []);

  const startListening = () => {
    setErrorMessage(null);
    const SpeechRecognition =
      (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;

    if (!SpeechRecognition) {
      // Fallback if browser doesn't support Web Speech API
      const fallbackText = prompt(
        placeholderPrompt || 'Voice input is not supported in this browser. Please type your message or simulate voice input:'
      );
      if (fallbackText) {
        onTranscript(fallbackText);
      }
      return;
    }

    try {
      if (recognitionRef.current) {
        try {
          recognitionRef.current.stop();
        } catch (e) {}
      }

      const recognition = new SpeechRecognition();
      recognition.continuous = false;
      recognition.interimResults = false;
      recognition.lang = getLanguageTag(language);

      recognition.onstart = () => {
        setIsListening(true);
      };

      recognition.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript;
        if (transcript) {
          onTranscript(transcript);
        }
        setIsListening(false);
      };

      recognition.onerror = (event: any) => {
        console.warn('Speech recognition error:', event.error);
        setIsListening(false);
        if (event.error === 'no-speech') {
          setErrorMessage('No speech detected. Please try speaking again.');
        } else if (event.error === 'not-allowed') {
          setErrorMessage('Microphone access blocked. Please check browser permissions.');
        } else {
          setErrorMessage('Voice input error. Please try again.');
        }
        setTimeout(() => setErrorMessage(null), 3000);
      };

      recognition.onend = () => {
        setIsListening(false);
      };

      recognitionRef.current = recognition;
      recognition.start();
    } catch (err) {
      console.error('Failed to start speech recognition:', err);
      setIsListening(false);
      setErrorMessage('Could not start voice recognition.');
      setTimeout(() => setErrorMessage(null), 3000);
    }
  };

  const stopListening = () => {
    if (recognitionRef.current) {
      try {
        recognitionRef.current.stop();
      } catch (e) {}
    }
    setIsListening(false);
  };

  const toggleListening = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (isListening) {
      stopListening();
    } else {
      startListening();
    }
  };

  const sizeClasses =
    size === 'sm'
      ? 'w-8 h-8 text-sm'
      : size === 'lg'
      ? 'w-12 h-12 text-xl'
      : 'w-10 h-10 text-base';

  return (
    <div className="relative inline-flex items-center">
      <button
        type="button"
        onClick={toggleListening}
        title={isListening ? 'Click to stop listening' : 'Click to dictate with your voice'}
        className={`relative flex items-center justify-center rounded-full font-bold transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-[#0F766E] focus:ring-offset-1 ${sizeClasses} ${
          isListening
            ? 'bg-rose-500 text-white shadow-lg scale-110 animate-pulse'
            : 'bg-[#F0FDFA] hover:bg-[#CCFBF1] text-[#0F766E] border border-[#0F766E]/30 shadow-sm active:scale-95'
        } ${className}`}
        aria-label={isListening ? 'Stop recording voice' : 'Start voice input'}
      >
        {isListening ? (
          <span className="flex items-center justify-center">
            <span className="absolute -top-1 -right-1 flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-rose-600"></span>
            </span>
            <Mic className="w-4 h-4 animate-bounce" />
          </span>
        ) : (
          <Mic className="w-4 h-4" />
        )}
        {label && <span className="ml-1.5 text-xs font-extrabold">{label}</span>}
      </button>

      {/* Floating Listening Banner for Seniors */}
      {isListening && (
        <div className="absolute bottom-full mb-2 left-1/2 -translate-x-1/2 z-50 whitespace-nowrap bg-[#0F766E] text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-lg flex items-center gap-1.5 animate-bounce">
          <span className="w-2 h-2 rounded-full bg-red-400 animate-ping"></span>
          <span>Listening... Speak clearly</span>
        </div>
      )}

      {/* Error Toast */}
      {errorMessage && (
        <div className="absolute top-full mt-2 left-1/2 -translate-x-1/2 z-50 whitespace-nowrap bg-rose-800 text-white text-[11px] font-bold px-3 py-1 rounded-lg shadow-md">
          {errorMessage}
        </div>
      )}
    </div>
  );
};

export default VoiceMicButton;

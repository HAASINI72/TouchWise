import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Edit2, Trash2, Bot, Sparkles, Moon, Sun, Compass, Globe, Type } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import { ICONS, FONT_SIZES, LANGUAGES } from '../constants';
import { Language, FontSize, ChatMessage, EmergencyContact } from '../types';
import { getAIChatResponse } from '../services/geminiService';
import { VoiceMicButton } from './VoiceMicButton';
import { TouchWiseLogo } from './TouchWiseLogo';

export const Header: React.FC = () => {
  const { user, language, setLanguage, fontSize, setFontSize, darkMode, setDarkMode, logout, t, setIsWalkthroughOpen, speak } = useAppContext();
  const [isSosOpen, setIsSosOpen] = useState(false);
  const [greeting, setGreeting] = useState('');

  useEffect(() => {
    const updateGreeting = () => {
      const hour = new Date().getHours();
      const name = user?.username || '';
      
      let text = '';
      if (language === Language.HI) {
        if (hour >= 5 && hour < 12) text = `शुभ प्रभात, ${name}!`;
        else if (hour >= 12 && hour < 17) text = `शुभ दोपहर, ${name}!`;
        else if (hour >= 17 && hour < 21) text = `शुभ संध्या, ${name}!`;
        else text = `शुभ रात्रि, ${name}!`;
      } else if (language === Language.KN) {
        if (hour >= 5 && hour < 12) text = `ಶುಭೋದಯ, ${name}!`;
        else if (hour >= 12 && hour < 17) text = `ಶುಭ ಮಧ್ಯಾಹ್ನ, ${name}!`;
        else if (hour >= 17 && hour < 21) text = `ಶುಭ ಸಂಜೆ, ${name}!`;
        else text = `ಶುಭ ರಾತ್ರಿ, ${name}!`;
      } else {
        if (hour >= 5 && hour < 12) text = `Good morning, ${name}!`;
        else if (hour >= 12 && hour < 17) text = `Good afternoon, ${name}!`;
        else if (hour >= 17 && hour < 21) text = `Good evening, ${name}!`;
        else text = `Good night, ${name}!`;
      }
      setGreeting(text);
    };

    updateGreeting();
    const interval = setInterval(updateGreeting, 60000); // Update every minute
    return () => clearInterval(interval);
  }, [user, language]);

  const getTourLabel = (lang: string) => {
    if (lang === 'hi') return 'टूर';
    if (lang === 'kn') return 'ಪ್ರವಾಸ';
    return 'Tour';
  };

  return (
    <>
      <header className="mx-auto max-w-5xl my-4 rounded-[24px] bg-white/80 backdrop-blur-md p-4 flex flex-col lg:flex-row items-center justify-between gap-4 border border-[#E5E7EB] shadow-[0_8px_30px_rgba(15,118,110,0.03)] sticky top-4 z-50 transition-all duration-300">
        <div className="flex items-center space-x-3 cursor-pointer" onClick={() => window.location.hash = '/'}>
          <div className="w-10 h-10 rounded-xl bg-teal-50 dark:bg-slate-800 flex items-center justify-center border border-[#7DD3C7]/40 dark:border-teal-700/50 shadow-[0_4px_12px_rgba(15,118,110,0.12)] text-[#0F766E] dark:text-[#2DD4BF]">
            <TouchWiseLogo className="w-6 h-6" />
          </div>
          <div className="flex flex-col">
            <span className="text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-[#0F766E] via-[#14B8A6] to-[#0F766E] tracking-tight leading-tight">
              {t('appName')}
            </span>
            {greeting && (
              <motion.span 
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-xs font-bold text-[#14B8A6] mt-0.5 tracking-wide"
              >
                {greeting}
              </motion.span>
            )}
          </div>
        </div>
        <nav className="flex items-center flex-wrap justify-center gap-3">
          <div className="flex items-center gap-1.5 bg-white border border-[#E5E7EB] hover:border-[#14B8A6]/40 rounded-[20px] py-1.5 px-3 text-[#1F2937] font-bold text-sm shadow-sm transition-all">
            <TouchWiseLogo className="w-4 h-4 text-[#0F766E] shrink-0" />
            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value as Language)}
              className="bg-transparent text-[#1F2937] font-bold focus:outline-none cursor-pointer"
              aria-label={t('lang')}
            >
              {Object.entries(LANGUAGES).map(([key, value]) => (
                <option key={key} value={key} className="bg-white text-[#1F2937]">{value}</option>
              ))}
            </select>
          </div>
          {/* Highly accessible segmented Font Size toggle buttons */}
          <div className="flex items-center bg-[#F1F5F9] px-2 py-1 rounded-[20px] border border-[#E5E7EB] shadow-inner select-none gap-1" role="group" aria-label={t('fontSize')}>
            <Type className="w-4 h-4 text-[#0F766E] shrink-0 ml-0.5" />
            <button
              type="button"
              onClick={() => {
                setFontSize('text-base');
                speak(language === 'hi' ? 'फ़ॉन्ट आकार छोटा सेट किया गया' : language === 'kn' ? 'ಫಾಂಟ್ ಗಾತ್ರ ಸಣ್ಣದಾಗಿ ಹೊಂದಿಸಲಾಗಿದೆ' : 'Font size set to Small', language);
              }}
              className={`px-3.5 py-1.5 rounded-[16px] text-xs font-bold transition-all transform active:scale-95 duration-250 ${
                fontSize === 'text-base'
                  ? 'bg-gradient-to-r from-[#0F766E] to-[#14B8A6] text-white shadow-[0_2px_8px_rgba(15,118,110,0.15)] font-extrabold'
                  : 'text-[#64748B] hover:text-[#1F2937] hover:bg-white/50'
              }`}
              title={t('fontSize') + ': ' + t('fontSmall')}
              aria-pressed={fontSize === 'text-base'}
            >
              {t('fontSmall')}
            </button>
            <button
              type="button"
              onClick={() => {
                setFontSize('text-lg');
                speak(language === 'hi' ? 'फ़ॉन्ट आकार मध्यम सेट किया गया' : language === 'kn' ? 'ಫಾಂಟ್ ಗಾತ್ರ ಮಧ್ಯಮವಾಗಿ ಹೊಂದಿಸಲಾಗಿದೆ' : 'Font size set to Medium', language);
              }}
              className={`px-3.5 py-1.5 rounded-[16px] text-xs sm:text-sm font-bold transition-all transform active:scale-95 duration-250 ${
                fontSize === 'text-lg'
                  ? 'bg-gradient-to-r from-[#0F766E] to-[#14B8A6] text-white shadow-[0_2px_8px_rgba(15,118,110,0.15)] font-extrabold'
                  : 'text-[#64748B] hover:text-[#1F2937] hover:bg-white/50'
              }`}
              title={t('fontSize') + ': ' + t('fontMedium')}
              aria-pressed={fontSize === 'text-lg'}
            >
              {t('fontMedium')}
            </button>
            <button
              type="button"
              onClick={() => {
                setFontSize('text-xl');
                speak(language === 'hi' ? 'फ़ॉन्ट आकार बड़ा सेट किया गया' : language === 'kn' ? 'ಫಾಂಟ್ ಗಾತ್ರ ದೊಡ್ಡದಾಗಿ ಹೊಂದಿಸಲಾಗಿದೆ' : 'Font size set to Large', language);
              }}
              className={`px-3.5 py-1.5 rounded-[16px] text-xs sm:text-base font-bold transition-all transform active:scale-95 duration-250 ${
                fontSize === 'text-xl'
                  ? 'bg-gradient-to-r from-[#0F766E] to-[#14B8A6] text-white shadow-[0_2px_8px_rgba(15,118,110,0.15)] font-extrabold'
                  : 'text-[#64748B] hover:text-[#1F2937] hover:bg-white/50'
              }`}
              title={t('fontSize') + ': ' + t('fontLarge')}
              aria-pressed={fontSize === 'text-xl'}
            >
              {t('fontLarge')}
            </button>
          </div>
          <button
            type="button"
            onClick={() => setDarkMode(!darkMode)}
            className={`flex items-center space-x-1.5 px-3.5 py-2 rounded-[20px] border font-extrabold text-xs sm:text-sm transition-all transform active:scale-95 duration-200 ${
              darkMode
                ? 'bg-[#14B8A6] text-slate-950 border-[#14B8A6] shadow-md ring-2 ring-[#2DD4BF]'
                : 'bg-white hover:bg-[#F1F5F9] text-[#1F2937] border-[#E5E7EB] shadow-sm'
            }`}
            title={t('darkMode')}
            aria-pressed={darkMode}
          >
            {darkMode ? <Sun className="w-4 h-4 text-slate-950" /> : <Moon className="w-4 h-4 text-[#0F766E]" />}
            <span>{t('darkMode')}</span>
          </button>
          <button 
            onClick={() => setIsWalkthroughOpen(true)} 
            className="flex items-center space-x-1.5 premium-btn-secondary font-extrabold py-2 px-4 shadow-sm"
            title="App Walkthrough Tour"
          >
            <Compass className="w-4 h-4 text-[#0F766E]" />
            <span className="text-sm">{getTourLabel(language)}</span>
          </button>
          <button 
            onClick={() => setIsSosOpen(true)} 
            className="flex items-center space-x-2 premium-btn-sos py-2.5 px-5 animate-[pulse_2s_infinite]"
          >
            {ICONS.SOS}
            <span className="text-sm">{t('sos')}</span>
          </button>
          <button 
            onClick={logout} 
            className="p-2.5 rounded-[20px] text-[#64748B] hover:text-[#0F766E] hover:bg-[#F1F5F9] transition-colors" 
            aria-label={t('logout')}
          >
            {ICONS.LOGOUT}
          </button>
        </nav>
      </header>
      <AnimatePresence>
        {isSosOpen && <SOSModal onClose={() => setIsSosOpen(false)} />}
      </AnimatePresence>
    </>
  );
};

const ModalBackdrop: React.FC<{ children: React.ReactNode, onClose?: () => void }> = ({ children, onClose }) => (
  <motion.div 
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    transition={{ duration: 0.25 }}
    className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-50 flex items-center justify-center p-4" 
    onClick={onClose}
  >
    <motion.div 
      initial={{ opacity: 0, scale: 0.95, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95, y: 20 }}
      transition={{ type: "spring", stiffness: 350, damping: 25 }}
      className="premium-card w-full max-w-md overflow-hidden relative text-[#1F2937]" 
      onClick={e => e.stopPropagation()}
    >
      <div className="p-1">
        {children}
      </div>
    </motion.div>
  </motion.div>
);

export const SOSModal: React.FC<{ onClose?: () => void }> = ({ onClose }) => {
  const { emergencyContacts, t } = useAppContext();

  const handleCall = (phone: string) => {
    window.location.href = `tel:${phone}`;
  };

  return (
    <ModalBackdrop onClose={onClose}>
        <div className="p-6 text-center">
            <h2 className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-orange-500 tracking-tight mb-2">{t('emergencyContacts')}</h2>
            <p className="text-[#64748B] text-sm font-semibold mb-6 leading-relaxed">Tap a contact to dial instantly. These are your trusted contacts.</p>
            
            {emergencyContacts.length > 0 ? (
            <div className="space-y-3 max-h-[250px] overflow-y-auto pr-1">
                {emergencyContacts.map(contact => (
                <button
                    key={contact.id}
                    onClick={() => handleCall(contact.phone)}
                    className="w-full flex items-center justify-between p-4 bg-white hover:bg-red-50/40 border border-[#E5E7EB] hover:border-red-200 rounded-2xl text-left transition-all group shadow-sm hover:shadow"
                >
                    <span className="font-extrabold text-lg text-[#1F2937] group-hover:text-red-600">{contact.name}</span>
                    <div className="bg-red-100 text-red-600 p-2.5 rounded-full text-lg group-hover:bg-red-600 group-hover:text-white transition-all">{ICONS.CALL}</div>
                </button>
                ))}
            </div>
            ) : (
            <p className="text-[#64748B] font-bold py-8 bg-[#F1F5F9]/50 border border-[#E5E7EB] rounded-2xl">{t('noEmergencyContacts')}</p>
            )}
            {onClose && (
              <button 
                onClick={onClose} 
                className="mt-6 w-full premium-btn-secondary py-3.5 px-4"
              >
                Close
              </button>
            )}
        </div>
    </ModalBackdrop>
  );
};

export const EmergencySetupModal: React.FC = () => {
  const { emergencyContacts, setEmergencyContacts, closeEmergencySetup, t } = useAppContext();
  const [contacts, setContacts] = useState<EmergencyContact[]>(() => emergencyContacts.length > 0 ? emergencyContacts : []);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [editingId, setEditingId] = useState<string | null>(null);

  const handleAddOrUpdate = () => {
    if (name.trim() && phone.trim()) {
      if (editingId) {
        setContacts(contacts.map(c => c.id === editingId ? { ...c, name, phone } : c));
        setEditingId(null);
      } else {
        setContacts([...contacts, { id: Date.now().toString(), name, phone }]);
      }
      setName('');
      setPhone('');
    }
  };

  const handleEdit = (contact: EmergencyContact) => {
    setEditingId(contact.id);
    setName(contact.name);
    setPhone(contact.phone);
  };

  const handleDelete = (id: string) => {
    setContacts(contacts.filter(c => c.id !== id));
    if (editingId === id) {
      setEditingId(null);
      setName('');
      setPhone('');
    }
  };

  const handleSave = () => {
    setEmergencyContacts(contacts);
    closeEmergencySetup();
  };
  
  const handleSkip = () => {
    closeEmergencySetup();
  };

  return (
    <ModalBackdrop>
        <div className="p-6">
            <h2 className="text-2xl font-black text-[#1F2937] mb-2 text-center tracking-tight">{t('setupEmergencyContacts')}</h2>
            <p className="text-[#64748B] mb-6 text-center text-sm font-semibold leading-relaxed">{t('setupEmergencyIntro')}</p>
            
            <div className="space-y-3 mb-6">
                <div className="relative flex items-center">
                  <input 
                    type="text" 
                    placeholder={t('contactName')} 
                    value={name} 
                    onChange={(e) => setName(e.target.value)} 
                    className="w-full pl-4 pr-12 py-3 bg-white border border-[#E5E7EB] rounded-[18px] focus:outline-none focus:ring-2 focus:ring-[#0F766E]/20 focus:border-[#0F766E] text-[#1F2937] placeholder-[#94A3B8] font-bold transition-all shadow-sm text-sm" 
                  />
                  <div className="absolute right-2">
                    <VoiceMicButton 
                      size="sm" 
                      onTranscript={(text) => setName(prev => prev ? `${prev} ${text}` : text)}
                      placeholderPrompt="Dictate contact name:"
                    />
                  </div>
                </div>

                <div className="relative flex items-center">
                  <input 
                    type="tel" 
                    placeholder={t('contactPhone')} 
                    value={phone} 
                    onChange={(e) => setPhone(e.target.value)} 
                    className="w-full pl-4 pr-12 py-3 bg-white border border-[#E5E7EB] rounded-[18px] focus:outline-none focus:ring-2 focus:ring-[#0F766E]/20 focus:border-[#0F766E] text-[#1F2937] placeholder-[#94A3B8] font-bold transition-all shadow-sm text-sm" 
                  />
                  <div className="absolute right-2">
                    <VoiceMicButton 
                      size="sm" 
                      onTranscript={(text) => setPhone(prev => prev ? `${prev}${text.replace(/\D/g, '')}` : text.replace(/\D/g, ''))}
                      placeholderPrompt="Dictate phone number:"
                    />
                  </div>
                </div>

                <div className="flex gap-2">
                  <button 
                    onClick={handleAddOrUpdate} 
                    disabled={!name.trim() || !phone.trim()}
                    className="flex-1 py-3 font-extrabold text-white premium-btn-primary text-sm disabled:opacity-50"
                  >
                    {editingId ? 'Update Contact' : t('add')}
                  </button>
                  {editingId && (
                    <button 
                      onClick={() => { setEditingId(null); setName(''); setPhone(''); }} 
                      className="px-4 py-3 font-bold text-gray-600 bg-gray-100 rounded-[18px] text-xs hover:bg-gray-200"
                    >
                      Cancel
                    </button>
                  )}
                </div>
            </div>

            <div className="space-y-2 mb-6 max-h-[160px] overflow-y-auto p-2 bg-[#F1F5F9] rounded-[18px] border border-[#E5E7EB]">
                {contacts.length === 0 && <p className="text-[#94A3B8] text-center text-sm font-bold py-4">{t('noEmergencyContacts')}</p>}
                {contacts.map(contact => (
                    <div key={contact.id} className="flex justify-between items-center p-3 bg-white rounded-xl border border-[#E5E7EB]">
                        <div className="min-w-0 flex-1 pr-2">
                          <span className="font-extrabold text-[#1F2937] block text-sm truncate">{contact.name}</span>
                          <span className="text-[#64748B] font-semibold text-xs block truncate">{contact.phone}</span>
                        </div>
                        <div className="flex items-center gap-1 shrink-0">
                          <button 
                            onClick={() => handleEdit(contact)}
                            className="px-2 py-1 bg-teal-50 text-teal-700 text-xs font-bold rounded-lg hover:bg-teal-100 flex items-center gap-1"
                          >
                            <Edit2 className="w-3 h-3" /> Edit
                          </button>
                          <button 
                            onClick={() => handleDelete(contact.id)}
                            className="p-1.5 bg-rose-50 text-rose-600 text-xs font-bold rounded-lg hover:bg-rose-100"
                            title="Delete Contact"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                    </div>
                ))}
            </div>

            <div className="flex space-x-3">
                <button 
                  onClick={handleSkip} 
                  className="flex-1 py-3 px-2 font-bold premium-btn-secondary text-xs sm:text-sm"
                >
                  {t('skipForNow')}
                </button>
                <button 
                  onClick={handleSave} 
                  disabled={contacts.length === 0}
                  className="flex-1 py-3 px-2 font-extrabold text-white bg-emerald-500 hover:bg-emerald-600 rounded-[24px] disabled:opacity-40 disabled:pointer-events-none transition-all text-xs sm:text-sm shadow-sm hover:shadow"
                >
                  {t('saveAndContinue')}
                </button>
            </div>
        </div>
    </ModalBackdrop>
  );
};

const SUGGESTIONS = {
  [Language.EN]: [
    "How do I save a contact?",
    "How to make a video call?",
    "Is it safe to practice here?",
    "Tell me a fun joke!"
  ],
  [Language.HI]: [
    "संपर्क कैसे सहेजें?",
    "वीडियो कॉल कैसे करें?",
    "क्या यहाँ अभ्यास करना सुरक्षित है?",
    "मुझे एक मज़ेदार चुटकुला सुनाएँ!"
  ],
  [Language.KN]: [
    "ಸಂಪರ್ಕವನ್ನು ಉಳಿಸುವುದು ಹೇಗೆ?",
    "ವೀಡಿಯೊ ಕರೆ ಮಾಡುವುದು ಹೇಗೆ?",
    "ಇಲ್ಲಿ ಅಭ್ಯಾಸ ಮಾಡುವುದು ಸುರಕ್ಷಿತವೇ?",
    "ನನಗೊಂದು ಜೋಕ್ ಹೇಳಿ!"
  ]
};

const WELCOME_MESSAGES = {
  [Language.EN]: "Hello! I'm WiseBot, your patient learning partner. Tap one of the questions below or type anything you'd like help with!",
  [Language.HI]: "नमस्ते! मैं वाइज-बॉट हूँ, आपका धैर्यवान मार्गदर्शक। नीचे दिए गए किसी भी प्रश्न पर टैप करें या कुछ भी टाइप करें जिसकी आप मदद चाहते हैं!",
  [Language.KN]: "ನಮಸ್ತೆ! ನಾನು ವೈಸ್-ಬಾಟ್, ನಿಮ್ಮ ಪ್ರೀತಿಯ ಸಹಾಯಕ. ಕೆಳಗಿನ ಪ್ರಶ್ನೆಗಳಲ್ಲಿ ಒಂದನ್ನು ಟ್ಯಾಪ್ ಮಾಡಿ ಅಥವಾ ಸಹಾಯ ಬೇಕಾದ ಯಾವುದೇ ವಿಷಯವನ್ನು ಬರೆಯಿರಿ!"
};

export const AIAssistant: React.FC = () => {
    const { t, language } = useAppContext();
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState<ChatMessage[]>([]);
    const [input, setInput] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(scrollToBottom, [messages, isLoading]);

    // Initialize with a welcome message on mount/language shift
    useEffect(() => {
        if (messages.length <= 1) {
            const welcomeText = WELCOME_MESSAGES[language] || WELCOME_MESSAGES[Language.EN];
            setMessages([{ role: 'model', parts: [{ text: welcomeText }] }]);
        }
    }, [language]);
    
    const handleSend = async () => {
        if (!input.trim() || isLoading) return;
        
        const userMessage: ChatMessage = { role: 'user', parts: [{ text: input }] };
        setMessages(prev => [...prev, userMessage]);
        setInput('');
        setIsLoading(true);

        try {
            const responseText = await getAIChatResponse([...messages, userMessage], input, language);
            const modelMessage: ChatMessage = { role: 'model', parts: [{ text: responseText }] };
            setMessages(prev => [...prev, modelMessage]);
        } catch (error) {
            const errorMessage: ChatMessage = { role: 'model', parts: [{ text: "Sorry, something went wrong." }] };
            setMessages(prev => [...prev, errorMessage]);
        } finally {
            setIsLoading(false);
        }
    };

    const handleSuggestionClick = async (suggestion: string) => {
        if (isLoading) return;
        
        const userMessage: ChatMessage = { role: 'user', parts: [{ text: suggestion }] };
        setMessages(prev => [...prev, userMessage]);
        setIsLoading(true);

        try {
            const responseText = await getAIChatResponse([...messages, userMessage], suggestion, language);
            const modelMessage: ChatMessage = { role: 'model', parts: [{ text: responseText }] };
            setMessages(prev => [...prev, modelMessage]);
        } catch (error) {
            const errorMessage: ChatMessage = { role: 'model', parts: [{ text: "Sorry, I ran into an issue. Please try again." }] };
            setMessages(prev => [...prev, errorMessage]);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <>
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="fixed bottom-6 right-6 bg-gradient-to-tr from-[#0F766E] to-[#14B8A6] text-white rounded-full shadow-[0_8px_30px_rgba(15,118,110,0.25)] hover:shadow-[0_12px_35px_rgba(20,184,166,0.4)] hover:scale-105 active:scale-95 transition-all duration-300 z-50 flex items-center justify-center w-16 h-16"
                aria-label={t('aiAssistant')}
            >
                {isOpen ? <span className="text-3xl font-bold leading-none">&times;</span> : <span className="text-2xl">{ICONS.CHAT}</span>}
            </button>
            <AnimatePresence>
            {isOpen && (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.9, y: 50 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9, y: 50 }}
                  transition={{ type: "spring", stiffness: 320, damping: 26 }}
                  className="fixed bottom-24 right-6 w-[calc(100vw-32px)] sm:w-[380px] h-[70vh] premium-card flex flex-col z-50 border border-[#E5E7EB] overflow-hidden"
                >
                    <header className="bg-gradient-to-r from-[#0F766E] to-[#14B8A6] border-b border-[#E5E7EB] text-white p-4 flex items-center justify-between shadow-sm">
                        <div className="flex items-center space-x-3">
                            <div className="w-9 h-9 rounded-lg bg-white/10 flex items-center justify-center text-teal-100 shadow-inner">
                                <Bot className="w-5 h-5" />
                            </div>
                            <div>
                                <h3 className="font-extrabold text-base text-white">WiseBot</h3>
                                <p className="text-[10px] text-teal-100 font-extrabold tracking-wider uppercase">Patient Learning Partner</p>
                            </div>
                        </div>
                        <span className="text-[10px] font-extrabold bg-white/15 text-teal-50 px-2.5 py-1 rounded-full uppercase tracking-wider">AI Support</span>
                    </header>
                    
                    <div className="flex-grow p-4 overflow-y-auto space-y-4 bg-[#F8FAFC]">
                        {messages.map((msg, index) => (
                            <div key={index} className={`flex items-end gap-2.5 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                                <div className={`px-4 py-2.5 rounded-2xl max-w-[85%] break-words shadow-sm text-sm leading-relaxed ${
                                  msg.role === 'user' 
                                    ? 'bg-gradient-to-r from-[#0F766E] to-[#14B8A6] border-none rounded-br-none text-white font-semibold' 
                                    : 'bg-white border border-[#E5E7EB] text-[#1F2937] rounded-bl-none font-medium'
                                }`}>
                                    {msg.parts[0].text}
                                </div>
                            </div>
                        ))}
                         {isLoading && (
                            <div className="flex items-end gap-2.5 justify-start">
                                <div className="px-4 py-2 rounded-2xl bg-white border border-[#E5E7EB] text-[#1F2937] rounded-bl-none">
                                    <div className="flex items-center space-x-1 py-1">
                                        <span className="w-1.5 h-1.5 bg-[#14B8A6] rounded-full animate-bounce" style={{animationDelay: '0s'}}></span>
                                        <span className="w-1.5 h-1.5 bg-[#14B8A6] rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></span>
                                        <span className="w-1.5 h-1.5 bg-[#14B8A6] rounded-full animate-bounce" style={{animationDelay: '0.4s'}}></span>
                                    </div>
                                </div>
                            </div>
                        )}
                        <div ref={messagesEndRef} />
                    </div>

                    {/* Quick Suggestions Chips */}
                    <div className="px-4 pb-4 pt-3 border-t border-[#E5E7EB] bg-white">
                        <p className="text-[10px] font-bold text-[#64748B] uppercase tracking-widest mb-2 px-1 select-none">Suggested Questions</p>
                        <div className="flex flex-wrap gap-2 max-h-[110px] overflow-y-auto pr-1">
                            {(SUGGESTIONS[language] || SUGGESTIONS[Language.EN]).map((s, idx) => (
                                <button
                                    key={idx}
                                    onClick={() => handleSuggestionClick(s)}
                                    disabled={isLoading}
                                    className="text-left text-xs bg-[#F8FAFC] hover:bg-[#EBFDFB] border border-[#E5E7EB] hover:border-[#14B8A6]/50 text-[#64748B] hover:text-[#0F766E] py-1.5 px-3 rounded-full transition-all shadow-sm disabled:opacity-45 disabled:pointer-events-none font-bold"
                                >
                                    {s}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="p-3 border-t border-[#E5E7EB] bg-white">
                        <div className="flex items-center space-x-2">
                            <div className="relative flex-grow flex items-center">
                              <input
                                  type="text"
                                  value={input}
                                  onChange={(e) => setInput(e.target.value)}
                                  onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                                  placeholder={t('typeMessage')}
                                  className="w-full pl-4 pr-11 py-2.5 bg-white border border-[#E5E7EB] rounded-[18px] focus:outline-none focus:ring-2 focus:ring-[#0F766E]/20 focus:border-[#0F766E] text-[#1F2937] placeholder-[#94A3B8] font-semibold text-sm transition-all"
                                  disabled={isLoading}
                              />
                              <div className="absolute right-1.5">
                                <VoiceMicButton
                                  size="sm"
                                  onTranscript={(text) => setInput(prev => prev ? `${prev} ${text}` : text)}
                                  placeholderPrompt="Dictate your message to WiseBot:"
                                />
                              </div>
                            </div>
                            <button 
                              onClick={handleSend} 
                              disabled={isLoading || !input.trim()} 
                              className="premium-btn-primary px-4 py-2 text-sm shrink-0"
                            >
                              Send
                            </button>
                        </div>
                    </div>
                </motion.div>
            )}
            </AnimatePresence>
        </>
    );
};

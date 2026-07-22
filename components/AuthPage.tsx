import React, { useState } from 'react';
import { motion } from 'motion/react';
import { useAppContext } from '../context/AppContext';
import { ICONS } from '../constants';
import { TouchWiseLogo } from './TouchWiseLogo';

const AuthPage: React.FC = () => {
  const [isLogin, setIsLogin] = useState(true);
  const { login, signUp, t, language } = useAppContext();
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [phone, setPhone] = useState('');
  const [isListening, setIsListening] = useState<string | null>(null);
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const [error, setError] = useState('');

  const handleAuth = (e: React.FormEvent) => {
    e.preventDefault();
    setError(''); 

    if (!isLogin) { // Sign Up Logic
      if (password !== confirmPassword) {
        setError(t('passwordsDoNotMatch'));
        return;
      }
      if (username && password && email && phone) {
        signUp({ id: Date.now().toString(), username, email });
      } else {
        setError('Please fill all the fields.');
      }
    } else { // Login Logic
      if (username && password) {
        login({ id: '1', username });
      }
    }
  };

  const handleVoiceInput = (field: 'username' | 'phone' | 'email') => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition || !window.speechSynthesis) {
        alert("Sorry, your browser doesn't support voice input. Please type your details.");
        return;
    }

    setIsListening(field);

    const promptText = field === 'username' ? t('speakUsernamePrompt') : field === 'phone' ? t('speakPhonePrompt') : t('speakEmailPrompt');
    const utterance = new SpeechSynthesisUtterance(promptText);
    utterance.lang = language;

    utterance.onend = () => {
        const recognition = new SpeechRecognition();
        recognition.lang = language;
        recognition.interimResults = false;
        recognition.maxAlternatives = 1;

        recognition.onresult = (event: any) => {
            const transcript = event.results[0][0].transcript.trim();
            if (field === 'username') {
                setUsername(transcript);
            } else if (field === 'phone') {
                setPhone(transcript.replace(/[^0-9]/g, ''));
            } else if (field === 'email') {
                setEmail(transcript.replace(/\s/g, '').toLowerCase());
            }
        };

        recognition.onerror = (event: any) => {
            console.error('Speech recognition error', event.error);
            if (event.error !== 'no-speech' && event.error !== 'aborted') {
                 alert(`Sorry, I didn't catch that. Please try again.`);
            }
        };

        recognition.onend = () => {
            setIsListening(null);
        };
        
        try {
            recognition.start();
        } catch (e) {
            console.error("Could not start recognition process:", e);
            setIsListening(null);
        }
    };
    
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(utterance);
  };

  const inputStyles = "w-full px-4 py-3.5 bg-white border-2 border-[#D6E9EC] text-[#1F2937] placeholder-[#94A3B8] rounded-[18px] focus:outline-none focus:ring-2 focus:ring-[#0F766E] focus:border-transparent transition-all";

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className="min-h-screen w-full flex flex-col items-center justify-center p-4 sm:p-8 relative overflow-hidden"
    >
      <div className="w-full max-w-md relative z-10">
        <div className="text-center mb-8 flex flex-col items-center">
          <div className="mb-4 w-20 h-20 rounded-[22px] bg-white/80 dark:bg-slate-800/80 backdrop-blur-md flex items-center justify-center shadow-[0_10px_25px_rgba(15,118,110,0.12)] border border-[#7DD3C7]/40 dark:border-teal-700/50 text-[#0F766E] dark:text-[#2DD4BF]">
            <TouchWiseLogo className="w-12 h-12" />
          </div>
          <h1 className="text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-[#0F766E] via-[#14B8A6] to-[#0F766E] drop-shadow-sm">{t('appName')}</h1>
          <p className="mt-2 text-[#64748B] dark:text-[#CBD5E1] text-lg font-medium tracking-wide">{t('slogan')}</p>
        </div>
        
        <div className="w-full space-y-4 premium-card p-6 sm:p-8 shadow-[0_15px_35px_rgba(15,118,110,0.08)]">
          <form onSubmit={handleAuth} className="space-y-5">
            <h2 className="text-3xl font-extrabold text-center text-[#1F2937] tracking-tight">{isLogin ? t('login') : t('signUp')}</h2>
            
            <div className="relative">
              <input id="username" type="text" value={username} onChange={(e) => setUsername(e.target.value)} className={inputStyles} placeholder={t('username')} required />
              <button type="button" onClick={() => handleVoiceInput('username')} className={`absolute inset-y-0 right-0 flex items-center pr-4 transition-colors ${isListening === 'username' ? 'text-red-500 animate-pulse' : 'text-[#94A3B8] hover:text-[#0F766E]'}`}>
                {ICONS.MIC}
              </button>
            </div>

            {!isLogin && (
              <div className="space-y-5">
                <div className="relative">
                  <input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} className={inputStyles} placeholder={t('email')} required={!isLogin} />
                   <button type="button" onClick={() => handleVoiceInput('email')} className={`absolute inset-y-0 right-0 flex items-center pr-4 transition-colors ${isListening === 'email' ? 'text-red-500 animate-pulse' : 'text-[#94A3B8] hover:text-[#0F766E]'}`}>
                     {ICONS.MIC}
                   </button>
                </div>
                <div className="relative">
                  <input id="phone" type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} className={inputStyles} placeholder={t('phone')} required={!isLogin} />
                   <button type="button" onClick={() => handleVoiceInput('phone')} className={`absolute inset-y-0 right-0 flex items-center pr-4 transition-colors ${isListening === 'phone' ? 'text-red-500 animate-pulse' : 'text-[#94A3B8] hover:text-[#0F766E]'}`}>
                     {ICONS.MIC}
                   </button>
                </div>
                 <div className="relative">
                    <input id="confirmPassword" type={isPasswordVisible ? 'text' : 'password'} value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} className={inputStyles} placeholder={t('confirmPassword')} required={!isLogin} />
                </div>
              </div>
            )}

            <div className="relative">
              <input id="password" type={isPasswordVisible ? 'text' : 'password'} value={password} onChange={(e) => setPassword(e.target.value)} className={inputStyles} placeholder={t('password')} required />
              <button type="button" onClick={() => setIsPasswordVisible(!isPasswordVisible)} className="absolute inset-y-0 right-0 flex items-center pr-4 text-[#94A3B8] hover:text-[#0F766E] transition-colors" aria-label={t(isPasswordVisible ? 'hidePassword' : 'showPassword')}>
                {isPasswordVisible ? ICONS.EYE_OFF : ICONS.EYE}
              </button>
            </div>
            
            {error && <p className="text-sm text-red-500 text-center font-semibold">{error}</p>}

            <button type="submit" className="w-full py-4 text-lg font-extrabold premium-btn-primary hover:scale-[1.01] transition-transform">
              {isLogin ? t('login') : t('signUp')}
            </button>
          </form>

            <div className="flex items-center justify-center pt-2">
                <hr className="w-full border-[#D6E9EC]" />
                <span className="px-4 text-[#94A3B8] text-sm font-semibold">{t('or')}</span>
                <hr className="w-full border-[#D6E9EC]" />
            </div>

          <div className="text-center">
            <p className="text-[#64748B] font-medium">
                {isLogin ? t('toggleToSignUp').split('?')[0] : t('toggleToLogin').split('?')[0]}?{' '}
                <button onClick={() => { setIsLogin(!isLogin); setError(''); }} className="font-extrabold text-[#0F766E] hover:text-[#14B8A6] hover:underline transition-colors focus:outline-none">
                {isLogin ? t('signUp') : t('login')}
                </button>
            </p>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default AuthPage;
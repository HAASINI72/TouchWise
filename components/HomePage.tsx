

import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { 
  Phone, 
  Camera, 
  Video, 
  CreditCard, 
  Lightbulb, 
  TrendingUp, 
  Gamepad2, 
  MessageSquare, 
  PhoneCall, 
  Mic, 
  Check, 
  BookOpen, 
  Sparkles, 
  Crown, 
  Trophy, 
  Award, 
  Flame,
  PartyPopper,
  Settings,
  Type,
  Moon,
  Sun,
  Globe,
  Volume2,
  Square,
  RotateCw,
  Target
} from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import { ICONS } from '../constants';
import { VoiceMicButton } from './VoiceMicButton';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid
} from 'recharts';

const TECH_TIPS = [
  {
    en: "Never share your bank PIN, password, or OTP with anyone. Real bank staff will never ask for them.",
    hi: "कभी भी अपना बैंक पिन, पासवर्ड या ओटीपी किसी के साथ साझा न करें। असली बैंक कर्मचारी इसे कभी नहीं मांगते।",
    kn: "ನಿಮ್ಮ ಬ್ಯಾಂಕ್ ಪಿನ್, ಪಾಸ್‌ವರ್ಡ್ ಅಥವಾ ಒಟಿಪಿಯನ್ನು ಯಾರೊಂದಿಗೂ ಹಂಚಿಕೊಳ್ಳಬೇಡಿ. ನಿಜವಾದ ಬ್ಯಾಂಕ್ ಸಿಬ್ಬಂದಿ ಇದನ್ನು ಎಂದಿಗೂ ಕೇಳುವುದಿಲ್ಲ."
  },
  {
    en: "Pinch your fingers outward on the screen to zoom in and see text or photos more clearly!",
    hi: "टेक्स्ट या फोटो को बड़ा और स्पष्ट देखने के लिए स्क्रीन पर अपनी उंगलियों को बाहर की तरफ फैलाएं!",
    kn: "ಪಠ್ಯ ಅಥವಾ ಫೋಟೋಗಳನ್ನು ಹೆಚ್ಚು ಸ್ಪಷ್ಟವಾಗಿ ನೋಡಲು ಪರದೆಯ ಮೇಲೆ ನಿಮ್ಮ ಬೆರಳುಗಳನ್ನು ಹೊರಮುಖವಾಗಿ ಹರಡಿ!"
  },
  {
    en: "Is your screen too bright at night? Look for 'Dark Mode' or 'Night Light' in your phone's settings to protect your eyes.",
    hi: "क्या रात में स्क्रीन बहुत चमकीली लगती है? आँखों की सुरक्षा के लिए अपने फोन की सेटिंग्स में 'डार्क मोड' ढूंढें।",
    kn: "ರಾತ್ರಿಯಲ್ಲಿ ಮೊಬೈಲ್ ಹೆಚ್ಚು ಪ್ರಕಾಶಮಾನವಾಗಿದೆಯೇ? ಕಣ್ಣುಗಳನ್ನು ರಕ್ಷಿಸಲು ನಿಮ್ಮ ಫೋನ್‌ನ ಸೆಟ್ಟಿಂಗ್‌ಗಳಲ್ಲಿ 'ಡಾರ್ಕ್ ಮೋಡ್' ಅನ್ನು ಹುಡುಕಿ."
  },
  {
    en: "If your phone is running slow, restarting it by turning it off and on can fix most temporary issues.",
    hi: "यदि आपका फोन धीमा चल रहा है, तो इसे बंद करके चालू करने (रीस्टार्ट करने) से अधिकांश अस्थायी समस्याएं ठीक हो जाती हैं।",
    kn: "ನಿಮ್ಮ ಫೋನ್ ನಿಧಾನವಾಗಿ ಕೆಲಸ ಮಾಡುತ್ತಿದ್ದರೆ, ಅದನ್ನು ಆಫ್ ಮಾಡಿ ಮತ್ತು ಆನ್ ಮಾಡುವ ಮೂಲಕ (ರಿಸ್ಟಾರ್ಟ್) ಹೆಚ್ಚಿನ ಸಮಸ್ಯೆಗಳನ್ನು ಪರಿಹರಿಸಬಹುದು."
  },
  {
    en: "To share a photo with family, look for the share icon (three connected dots) or an arrow pointing up.",
    hi: "परिवार के साथ फोटो साझा करने के लिए, शेयर आइकन (तीन जुड़े हुए बिंदु) या ऊपर की ओर इशारा करने वाले तीर को देखें।",
    kn: "ಕುಟುಂಬದವರೊಂದಿಗೆ ಫೋಟೋ ಹಂಚಿಕೊಳ್ಳಲು, ಶೇರ್ ಐಕಾನ್ (ಮೂರು ಚುಕ್ಕೆಗಳು ಜೋಡಿಸಿರುವುದು) ಅಥವಾ ಮೇಲ್ಮುಖವಾಗಿ ತೋರಿಸುವ ಬಾಣದ ಗುರುತನ್ನು ಕ್ಲಿಕ್ ಮಾಡಿ."
  }
];

const GuideCard: React.FC<{ id: string; title: string; desc: string; icon: React.ReactNode; color: string }> = ({ id, title, desc, icon, color }) => {
  const navigate = useNavigate();
  const { speak, cancelSpeech, language } = useAppContext();

  const handleMouseEnter = () => {
    speak(`${title}. ${desc}`, language);
  };

  const handleMouseLeave = () => {
    cancelSpeech();
  };

  return (
    <div
      onClick={() => navigate(`/guides/${id}`)}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className="p-6 premium-card cursor-pointer group select-none relative overflow-hidden bg-white border border-[#E5E7EB] rounded-[24px] hover:border-[#14B8A6]/20 transition-all duration-300"
    >
      <div className="flex items-center space-x-5 relative z-10">
        <div className={`p-4 rounded-[18px] bg-gradient-to-tr from-[#0F766E] to-[#14B8A6] text-white text-3xl shadow-md shrink-0 transition-all duration-300 group-hover:scale-105 group-hover:shadow-[0_4px_12px_rgba(15,118,110,0.2)]`}>
          {icon}
        </div>
        <div>
          <h3 className="text-xl font-black text-[#1F2937] tracking-tight group-hover:text-[#0F766E] transition-colors">{title}</h3>
          <p className="mt-1 text-[#64748B] font-semibold leading-relaxed text-sm sm:text-base">{desc}</p>
        </div>
      </div>
    </div>
  );
};

const CustomTooltip = ({ active, payload }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white border border-[#E5E7EB] p-3 rounded-2xl shadow-[0_4px_20px_rgba(0,0,0,0.04)]">
        <p className="font-extrabold text-sm text-[#1F2937]">{payload[0].payload.name}</p>
        <p className="text-xs font-bold text-[#0F766E] mt-1">
          {payload[0].value} / 4 Completed
        </p>
      </div>
    );
  }
  return null;
};

const guides = [
  { id: 'contacts', icon: <Phone className="w-7 h-7" />, color: 'from-[#0F766E] to-[#14B8A6]' },
  { id: 'camera', icon: <Camera className="w-7 h-7" />, color: 'from-[#14B8A6] to-[#7DD3C7]' },
  { id: 'video', icon: <Video className="w-7 h-7" />, color: 'from-[#0F766E] to-[#14B8A6]' },
  { id: 'payments', icon: <CreditCard className="w-7 h-7" />, color: 'from-[#14B8A6] to-[#7DD3C7]' }
];

const HomePage: React.FC = () => {
  const { user, t, language, fontSize, setFontSize, darkMode, setDarkMode, setLanguage, speak, cancelSpeech } = useAppContext();
  const navigate = useNavigate();
  const [tipIndex, setTipIndex] = React.useState(0);
  const [isPlaying, setIsPlaying] = React.useState(false);
  const [dailyNote, setDailyNote] = React.useState(() => localStorage.getItem('touchwise_daily_note') || '');
  const [savedNoteMessage, setSavedNoteMessage] = React.useState('');

  const handleSaveNote = () => {
    localStorage.setItem('touchwise_daily_note', dailyNote);
    setSavedNoteMessage(
      language === 'hi'
        ? 'नोट सफलतापूर्वक सहेजा गया!'
        : language === 'kn'
        ? 'ಟಿಪ್ಪಣಿಯನ್ನು ಯಶಸ್ವಿಯಾಗಿ ಉಳಿಸಲಾಗಿದೆ!'
        : 'Voice note saved successfully!'
    );
    setTimeout(() => setSavedNoteMessage(''), 3000);
  };

  // Synchronously compute initial streak and habits to prevent UI flickers or race conditions
  const initialValues = React.useMemo(() => {
    const now = Date.now();
    const storedStreak = localStorage.getItem('touchwise_streak');
    const storedLastOpened = localStorage.getItem('touchwise_last_opened');
    const savedHabits = localStorage.getItem('touchwise_today_habits');

    let streak = storedStreak ? parseInt(storedStreak, 10) : 0;
    let habits = savedHabits ? JSON.parse(savedHabits) : { tip: false, game: false, bot: false, sos: false };

    if (storedLastOpened === null) {
      streak = 0;
      localStorage.setItem('touchwise_streak', '0');
      localStorage.setItem('touchwise_last_opened', String(now));
      localStorage.setItem('touchwise_today_habits', JSON.stringify(habits));
    } else {
      const lastOpenedTime = parseInt(storedLastOpened, 10);
      const timeDiff = now - lastOpenedTime;
      const oneDay = 24 * 60 * 60 * 1000;

      if (timeDiff >= oneDay) {
        streak = 0;
        habits = { tip: false, game: false, bot: false, sos: false };
        localStorage.setItem('touchwise_streak', '0');
        localStorage.setItem('touchwise_last_opened', String(now));
        localStorage.setItem('touchwise_today_habits', JSON.stringify(habits));
      } else {
        const lastOpenedDate = new Date(lastOpenedTime).toDateString();
        const nowDate = new Date(now).toDateString();

        if (lastOpenedDate !== nowDate) {
          streak += 1;
          habits = { tip: false, game: false, bot: false, sos: false };
          localStorage.setItem('touchwise_streak', String(streak));
          localStorage.setItem('touchwise_today_habits', JSON.stringify(habits));
        }
        localStorage.setItem('touchwise_last_opened', String(now));
      }
    }
    return { streak, habits };
  }, []);

  const [streakVal, setStreakVal] = React.useState<number>(initialValues.streak);
  const [todayHabits, setTodayHabits] = React.useState<{ [key: string]: boolean }>(initialValues.habits);

  const currentTipObj = TECH_TIPS[tipIndex];
  const currentTipText = currentTipObj[language] || currentTipObj['en'];

  const markHabitCompleted = (key: string) => {
    setTodayHabits(prev => {
      if (prev[key]) return prev;
      const updated = { ...prev, [key]: true };
      localStorage.setItem('touchwise_today_habits', JSON.stringify(updated));
      return updated;
    });
  };

  const handleNextTip = () => {
    cancelSpeech();
    setIsPlaying(false);
    setTipIndex((prev) => (prev + 1) % TECH_TIPS.length);
    markHabitCompleted('tip');
  };

  const handleSpeakTip = () => {
    if (isPlaying) {
      cancelSpeech();
      setIsPlaying(false);
    } else {
      speak(currentTipText, language);
      setIsPlaying(true);
      markHabitCompleted('tip');
    }
  };

  const handleToggleHabit = (key: string) => {
    setTodayHabits(prev => {
      const isChecking = !prev[key];
      const updated = { ...prev, [key]: isChecking };
      localStorage.setItem('touchwise_today_habits', JSON.stringify(updated));

      if (isChecking) {
        const habitNames: { [k: string]: { [lang: string]: string } } = {
          tip: {
            en: "Read Daily Tech Tip",
            hi: "दैनिक तकनीकी युक्ति पढ़ें",
            kn: "ದೈನಂದಿನ ತಂತ್ರಜ್ಞಾನ ಸಲಹೆ ಓದಿ"
          },
          game: {
            en: "Play Brain Game",
            hi: "दिमागी खेल खेलें",
            kn: "ಮಿದುಳಿನ ಆಟವಾಡಿ"
          },
          bot: {
            en: "Chat with WiseBot",
            hi: "वाइजपॉट के साथ चैट करें",
            kn: "ವೈಸ್‌ಬಾಟ್ ಜೊತೆ ಚಾಟ್ ಮಾಡಿ"
          },
          sos: {
            en: "Check Emergency Setup",
            hi: "आपातकालीन सेटअप की जांच करें",
            kn: "ತುರ್ತು ಸಂಪರ್ಕ ಪರಿಶೀಲಿಸಿ"
          }
        };
        const name = habitNames[key][language] || habitNames[key]['en'];
        let message = '';
        if (language === 'hi') {
          message = `बहुत बढ़िया! आपने "${name}" पूरा कर लिया है।`;
        } else if (language === 'kn') {
          message = `ಅದ್ಭುತ! ನೀವು "${name}" ಅನ್ನು ಪೂರ್ಣಗೊಳಿಸಿದ್ದೀರಿ.`;
        } else {
          message = `Excellent! You completed "${name}".`;
        }
        speak(message, language);
      }
      return updated;
    });
  };

  React.useEffect(() => {
    return () => cancelSpeech();
  }, [cancelSpeech]);

  React.useEffect(() => {
    const todayStr = new Date().toDateString();
    const count = Object.values(todayHabits).filter(Boolean).length;
    localStorage.setItem(`touchwise_history_${todayStr}`, String(count));
  }, [todayHabits]);

  const getPast7Days = (lang: string) => {
    const dayNamesEn = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const dayNamesHi = ['रवि', 'सोम', 'मंगल', 'बुध', 'गुरु', 'शुक्र', 'शनि'];
    const dayNamesKn = ['ಭಾನು', 'ಸೋಮ', 'ಮಂಗಳ', 'ಬುಧ', 'ಗುರು', 'ಶುಕ್ರ', 'ಶನಿ'];

    const names = lang === 'hi' ? dayNamesHi : lang === 'kn' ? dayNamesKn : dayNamesEn;
    const todayLabel = lang === 'hi' ? 'आज' : lang === 'kn' ? 'ಇಂದು' : 'Today';

    const result = [];
    const d = new Date();
    for (let i = 6; i >= 0; i--) {
      const pastDate = new Date();
      pastDate.setDate(d.getDate() - i);
      const dayIndex = pastDate.getDay();
      result.push({
        label: i === 0 ? todayLabel : names[dayIndex],
        daysAgo: i,
        dateString: pastDate.toDateString(),
      });
    }
    return result;
  };

  const getChartData = () => {
    const days = getPast7Days(language);

    return days.map((day) => {
      let count = 0;
      if (day.daysAgo === 0) {
        count = Object.values(todayHabits).filter(Boolean).length;
      } else {
        const savedHistory = localStorage.getItem(`touchwise_history_${day.dateString}`);
        count = savedHistory ? parseInt(savedHistory, 10) : 0;
      }
      return {
        name: day.label,
        completed: count,
      };
    });
  };

  const chartData = getChartData();

  const getStreakData = () => {
    return {
      streak: streakVal,
      isTodayActive: streakVal > 0
    };
  };

  const getMilestoneTarget = (streakVal: number) => {
    if (streakVal < 7) return 7;
    if (streakVal < 14) return 14;
    if (streakVal < 30) return 30;
    return Math.ceil((streakVal + 1) / 10) * 10;
  };

  const handleMouseEnterMilestone = (streakVal: number, targetVal: number, isActive: boolean) => {
    let text = "";
    if (isActive) {
      if (language === 'hi') {
        text = `बधाई हो! आपका लगातार ${streakVal} दिनों का सिलसिला सक्रिय है। आपने अगला मील का पत्थर पार करने के लिए आज का काम पूरा कर लिया है!`;
      } else if (language === 'kn') {
        text = `ಅಭಿನಂದನೆಗಳು! ನಿಮ್ಮ ${streakVal} ದಿನಗಳ ನಿರಂತರ ಸಾಧನೆ ಸಕ್ರಿಯವಾಗಿದೆ. ನೀವು ಇಂದಿನ ಗುರಿಯನ್ನು ಯಶಸ್ವಿಯಾಗಿ ಪೂರ್ಣಗೊಳಿಸಿದ್ದೀರಿ!`;
      } else {
        text = `Congratulations! Your ${streakVal}-day active streak is active. You have completed your habits today to keep the streak going!`;
      }
    } else {
      if (language === 'hi') {
        text = `आपका लगातार ${streakVal} दिनों का सिलसिला चल रहा है। इस सिलसिले को ${targetVal} दिनों तक पहुँचाने के लिए आज कम से कम एक आदत पूरी करें!`;
      } else if (language === 'kn') {
        text = `ನಿಮ್ಮ ${streakVal} ದಿನಗಳ ನಿರಂತರ ಸಾಧನೆ ಮುಂದುವರಿಯುತ್ತಿದೆ. ನಿಮ್ಮ ಗುರಿಯನ್ನು ${targetVal} ದಿನಗಳಿಗೆ ಹೆಚ್ಚಿಸಲು ಇಂದಿನ ಹವ್ಯಾಸಗಳನ್ನು ಪೂರ್ಣಗೊಳಿಸಿ!`;
      } else {
        text = `You have a ${streakVal}-day active streak. Complete at least one habit today to extend your streak and reach your ${targetVal}-day milestone!`;
      }
    }
    speak(text, language);
  };

  const habitLabels: any = {
    title: {
      en: "Your Daily Habits & Progress",
      hi: "आपकी दैनिक आदतें और प्रगति",
      kn: "ನಿಮ್ಮ ದೈನಂದಿನ ಹವ್ಯಾಸಗಳು ಮತ್ತು ಪ್ರಗತಿ"
    },
    subtitle: {
      en: "Stay active, keep learning, and track your progress over the week.",
      hi: "सक्रिय रहें, सीखते रहें और सप्ताह भर में अपनी प्रगति को ट्रैक करें।",
      kn: "ಸಕ್ರಿಯರಾಗಿರಿ, ಕಲಿಯುತ್ತಿರಿ ಮತ್ತು ವಾರದ ಪ್ರಗತಿಯನ್ನು ಟ್ರ್ಯಾಕ್ ಮಾಡಿ।"
    },
    tip: {
      en: "Read Daily Tech Tip",
      hi: "दैनिक तकनीकी युक्ति पढ़ें",
      kn: "ದೈನಂದಿನ ತಂತ್ರಜ್ಞಾನ ಸಲಹೆ ಓದಿ"
    },
    game: {
      en: "Play Brain Games",
      hi: "दिमागी खेल खेलें",
      kn: "ಮಿದುಳಿನ ಆಟಗಳನ್ನು ಆಡಿ"
    },
    bot: {
      en: "Chat with Assist Bot",
      hi: "असिस्ट बॉट से बात करें",
      kn: "ಸಹಾಯ ಬಾಟ್ ಜೊತೆ ಚಾಟ್ ಮಾಡಿ"
    },
    sos: {
      en: "Access Emergency Contacts",
      hi: "आपातकालीन संपर्क खोलें",
      kn: "ತುರ್ತು संपर्क ಮುಖಪುಟ"
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      className="space-y-10 max-w-5xl mx-auto pb-12 px-4 sm:px-6"
    >
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-4xl md:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-[#0F766E] via-[#14B8A6] to-[#0F766E] tracking-tight leading-tight">
            {t('homeHeader')} {user?.username}!
          </h1>
          <p className="text-[#64748B] font-semibold mt-1.5 text-sm sm:text-base">What would you like to explore or learn today?</p>
        </div>
        <div className="flex items-center space-x-2 select-none self-start md:self-auto text-xs sm:text-sm font-bold text-[#0F766E] bg-teal-50 border border-teal-100 px-4 py-2 rounded-full shadow-sm">
          <Sparkles className="w-4 h-4 text-[#0F766E]" />
          <span>TouchWise Assist Ready</span>
        </div>
      </div>

      {/* Tech Tip of the Day */}
      <div className="premium-card p-6 sm:p-8 shadow-[0_12px_30px_rgba(15,118,110,0.02)] border border-[#E5E7EB] bg-white relative overflow-hidden flex flex-col md:flex-row items-start md:items-center justify-between gap-6 rounded-[24px]">
        <div className="flex items-start space-x-5 max-w-3xl relative z-10">
          <div className="bg-gradient-to-tr from-[#0F766E] to-[#14B8A6] text-white p-4 rounded-[18px] shadow-md shrink-0">
            <Lightbulb className="w-6 h-6 text-white" />
          </div>
          <div>
            <span className="text-xs font-black text-[#14B8A6] uppercase tracking-widest block mb-1">Daily Tech Tip</span>
            <p className="text-xl font-black text-[#1F2937] leading-relaxed">{currentTipText}</p>
          </div>
        </div>
        <div className="flex items-center space-x-3 shrink-0 self-end md:self-center relative z-10">
          <button
            onClick={handleSpeakTip}
            className={`flex items-center space-x-2 px-6 py-3.5 rounded-[20px] text-sm font-extrabold transition-all duration-300 shadow-md ${
              isPlaying
                ? 'bg-red-500 hover:bg-red-600 text-white animate-pulse'
                : 'premium-btn-primary'
            }`}
          >
            {isPlaying ? (
              <>
                <Square className="w-4 h-4 text-white" />
                <span>{t('stopListening')}</span>
              </>
            ) : (
              <>
                <Volume2 className="w-4 h-4 text-white" />
                <span>{t('listenTip')}</span>
              </>
            )}
          </button>
          <button
            onClick={handleNextTip}
            className="premium-btn-secondary px-6 py-3.5 text-sm font-extrabold flex items-center space-x-2"
          >
            <RotateCw className="w-4 h-4 text-[#0F766E]" />
            <span>Next Tip</span>
          </button>
        </div>
      </div>

      {/* Quick Accessibility Settings Panel */}
      <div className="premium-card p-6 sm:p-8 shadow-[0_12px_30px_rgba(15,118,110,0.02)] bg-white border border-[#E5E7EB] rounded-[24px]" id="home-preferences-panel">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-[#E5E7EB]">
          <div>
            <h2 className="text-2xl font-black text-[#1F2937] tracking-tight flex items-center space-x-2">
              <Settings className="w-6 h-6 text-[#0F766E]" />
              <span>{language === 'hi' ? 'आसान सेटिंग्स और प्राथमिकताएं' : language === 'kn' ? 'ಸುಲಭ ಸೆಟ್ಟಿಂಗ್‌ಗಳು ಮತ್ತು ಆದ್ಯತೆಗಳು' : 'Quick Preferences & Settings'}</span>
            </h2>
            <p className="text-[#64748B] font-semibold text-sm mt-1">
              {language === 'hi' ? 'अपनी दृश्य और पढ़ने की जरूरतों के अनुसार ऐप का आकार और रंग अनुकूलित करें।' : language === 'kn' ? 'ನಿಮ್ಮ ಓದುವ ಅನುಕೂಲಕ್ಕೆ ತಕ್ಕಂತೆ ಅಪ್ಲಿಕೇಶನ್ ಅಕ್ಷರ ಮತ್ತು ಬಣ್ಣವನ್ನು ಕಸ್ಟಮೈಸ್ ಮಾಡಿ.' : 'Customize the app size and colors to match your viewing and reading comfort.'}
            </p>
          </div>
          <div className="flex items-center space-x-2 text-xs font-black text-[#0F766E] bg-[#EBFDFB] px-3.5 py-1.5 rounded-full border border-[#7DD3C7]/20">
            <Target className="w-4 h-4 text-[#0F766E]" />
            <span>{language === 'hi' ? 'वरिष्ठ-अनुकूल डिजाइन' : language === 'kn' ? 'ಹಿರಿಯ ಸ್ನೇಹಿ ವಿನ್ಯಾಸ' : 'Senior-Friendly Design'}</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
          {/* 1. Font Size Control */}
          <div className="p-5 bg-slate-50 border border-[#E5E7EB] rounded-2xl flex flex-col justify-between space-y-4 shadow-sm hover:shadow-md transition-all">
            <div>
              <span className="text-xs font-black text-[#0F766E] uppercase tracking-wider flex items-center space-x-1.5">
                <Type className="w-4 h-4 text-[#0F766E]" />
                <span>{t('fontSize')}</span>
              </span>
              <p className="text-sm font-semibold text-[#64748B] mt-1">
                {language === 'hi' ? 'अक्षरों को छोटा या बड़ा करें' : language === 'kn' ? 'ಅಕ್ಷರಗಳ ಗಾತ್ರವನ್ನು ಬದಲಾಯಿಸಿ' : 'Change how large the words look.'}
              </p>
            </div>
            
            <div className="flex items-center bg-white p-1 rounded-[20px] border border-[#E5E7EB] shadow-inner select-none gap-1">
              {[
                { key: 'text-base', label: t('fontSmall'), speakLabel: language === 'hi' ? 'छोटा' : language === 'kn' ? 'ಸಣ್ಣ' : 'Small' },
                { key: 'text-lg', label: t('fontMedium'), speakLabel: language === 'hi' ? 'मध्यम' : language === 'kn' ? 'ಮಧ್ಯಮ' : 'Medium' },
                { key: 'text-xl', label: t('fontLarge'), speakLabel: language === 'hi' ? 'बड़ा' : language === 'kn' ? 'ದೊಡ್ಡದು' : 'Large' }
              ].map(opt => (
                <button
                  key={opt.key}
                  type="button"
                  onClick={() => {
                    setFontSize(opt.key as any);
                    speak(language === 'hi' ? `फ़ॉन्ट आकार ${opt.speakLabel} सेट किया गया` : language === 'kn' ? `ಫಾಂಟ್ ಗಾತ್ರ ${opt.speakLabel}ಕ್ಕೆ ಹೊಂದಿಸಲಾಗಿದೆ` : `Font size set to ${opt.speakLabel}`, language);
                  }}
                  className={`flex-1 py-3 px-2 rounded-[16px] text-xs sm:text-sm font-black transition-all duration-200 ${
                    fontSize === opt.key
                      ? 'bg-gradient-to-tr from-[#0F766E] to-[#14B8A6] text-white shadow-md'
                      : 'text-[#64748B] hover:text-[#1F2937] hover:bg-slate-100'
                  }`}
                  aria-pressed={fontSize === opt.key}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          {/* 2. Dark Mode Control */}
          <div className="p-5 bg-slate-50 border border-[#E5E7EB] rounded-2xl flex flex-col justify-between space-y-4 shadow-sm hover:shadow-md transition-all">
            <div>
              <span className="text-xs font-black text-[#0F766E] uppercase tracking-wider flex items-center space-x-1.5">
                <Moon className="w-4 h-4 text-[#0F766E]" />
                <span>{t('darkMode')}</span>
              </span>
              <p className="text-sm font-semibold text-[#64748B] mt-1">
                {language === 'hi' ? 'कम रोशनी में आंखों के लिए आरामदायक डार्क थीम' : language === 'kn' ? 'ಕಡಿಮೆ ಬೆಳಕಿನಲ್ಲಿ ಕಣ್ಣುಗಳಿಗೆ ಆರಾಮದಾಯಕವಾದ ಡಾರ್ಕ್ ಥೀಮ್' : 'Relaxing dark theme for night and low-light viewing.'}
              </p>
            </div>
            
            <button
              type="button"
              onClick={() => {
                const nextVal = !darkMode;
                setDarkMode(nextVal);
                speak(
                  nextVal
                    ? (language === 'hi' ? 'डार्क मोड चालू किया गया' : language === 'kn' ? 'ಡಾರ್ಕ್ ಮೋಡ್ ಆನ್ ಮಾಡಲಾಗಿದೆ' : 'Dark mode turned on')
                    : (language === 'hi' ? 'डार्क मोड बंद किया गया' : language === 'kn' ? 'ಡಾರ್ಕ್ ಮೋಡ್ ಆಫ್ ಮಾಡಲಾಗಿದೆ' : 'Dark mode turned off'),
                  language
                );
              }}
              className={`w-full py-3.5 px-4 rounded-[20px] font-black text-sm flex items-center justify-center space-x-2 border transition-all duration-300 ${
                darkMode
                  ? 'bg-[#14B8A6] text-slate-950 border-[#14B8A6] shadow-md ring-2 ring-[#2DD4BF] scale-[1.02]'
                  : 'bg-white hover:bg-slate-100 text-[#1F2937] border-[#E5E7EB] shadow-sm'
              }`}
              aria-pressed={darkMode}
            >
              {darkMode ? <Sun className="w-4 h-4 text-slate-950 shrink-0" /> : <Moon className="w-4 h-4 text-[#0F766E] shrink-0" />}
              <span>
                {darkMode 
                  ? (language === 'hi' ? 'लाइट मोड चालू करें' : language === 'kn' ? 'ಲೈಟ್ ಮೋಡ್‌ಗೆ ಬದಲಾಯಿಸಿ' : 'Switch to Light Mode')
                  : (language === 'hi' ? 'डार्क मोड चालू करें' : language === 'kn' ? 'ಡಾರ್ಕ್ ಮೋಡ್‌ಗೆ ಬದಲಾಯಿಸಿ' : 'Switch to Dark Mode')}
              </span>
            </button>
          </div>

          {/* 3. Language Selector */}
          <div className="p-5 bg-slate-50 border border-[#E5E7EB] rounded-2xl flex flex-col justify-between space-y-4 shadow-sm hover:shadow-md transition-all">
            <div>
              <span className="text-xs font-black text-[#0F766E] uppercase tracking-wider flex items-center space-x-1.5">
                <Globe className="w-4 h-4 text-[#0F766E]" />
                <span>{t('lang')}</span>
              </span>
              <p className="text-sm font-semibold text-[#64748B] mt-1">
                {language === 'hi' ? 'अपनी मनपसंद भाषा का चयन करें' : language === 'kn' ? 'ನಿಮ್ಮ ಆದ್ಯತೆಯ ಭಾಷೆಯನ್ನು ಆರಿಸಿ' : 'Choose your preferred language.'}
              </p>
            </div>
            
            <div className="flex bg-white p-1 rounded-[20px] border border-[#E5E7EB] shadow-inner gap-1">
              {[
                { code: 'en', label: 'English', speakLabel: 'English' },
                { code: 'hi', label: 'हिंदी', speakLabel: 'Hindi' },
                { code: 'kn', label: 'ಕನ್ನಡ', speakLabel: 'Kannada' }
              ].map(item => (
                <button
                  key={item.code}
                  type="button"
                  onClick={() => {
                    setLanguage(item.code as any);
                    speak(item.code === 'hi' ? 'भाषा बदलकर हिंदी कर दी गई है' : item.code === 'kn' ? 'ಭಾಷೆಯನ್ನು ಕನ್ನಡಕ್ಕೆ ಬದಲಾಯಿಸಲಾಗಿದೆ' : 'Language set to English', item.code as any);
                  }}
                  className={`flex-1 py-3 px-1 rounded-[16px] text-xs sm:text-sm font-black transition-all duration-200 ${
                    language === item.code
                      ? 'bg-gradient-to-tr from-[#0F766E] to-[#14B8A6] text-white shadow-md'
                      : 'text-[#64748B] hover:text-[#1F2937] hover:bg-slate-100'
                  }`}
                  aria-pressed={language === item.code}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Milestone Streak Card */}
      {(() => {
        const { streak, isTodayActive } = getStreakData();
        const target = getMilestoneTarget(streak);
        const percent = Math.min(100, Math.round((streak / target) * 100));
        
        const milestoneLabels = {
          title: {
            en: "Active Milestone Streak",
            hi: "सक्रिय मील का पत्थर (लगातार दिन)",
            kn: "ಸಕ್ರಿಯ ಮೈಲಿಗಲ್ಲು ಸಾಧನೆ"
          },
          streakCount: {
            en: (count: number) => `${count}-Day Streak!`,
            hi: (count: number) => `${count} दिनों का लगातार सिलसिला!`,
            kn: (count: number) => `${count} ದಿನಗಳ ನಿರಂತರ ಸಾಧನೆ!`
          },
          nextMilestone: {
            en: (targetVal: number) => `Goal: Reach ${targetVal} days`,
            hi: (targetVal: number) => `लक्ष्य: ${targetVal} दिन पूरे करें`,
            kn: (targetVal: number) => `ಗುರಿ: ${targetVal} ದಿನಗಳನ್ನು ತಲುಪಿ`
          },
          encouragementToday: {
            en: "Complete today's habits to extend your streak!",
            hi: "अपने सिलसिले को आगे बढ़ाने के लिए आज की आदतें पूरी करें!",
            kn: "ನಿಮ್ಮ ಸಾಧನೆಯನ್ನು ಮುಂದುವರಿಸಲು ಇಂದಿನ ಹವ್ಯಾಸಗಳನ್ನು ಪೂರ್ಣಗೊಳಿಸಿ!"
          },
          encouragementSuccess: {
            en: "Amazing job! You kept your streak alive today. Keep it up!",
            hi: "अद्भुत काम! आपने आज अपना सिलसिला जीवित रखा। इसे जारी रखें!",
            kn: "ಅದ್ಭುತ ಕೆಲಸ! ನೀವು ಇಂದು ನಿಮ್ಮ ನಿರಂತರತೆಯನ್ನು ಉಳಿಸಿಕೊಂಡಿದ್ದೀರಿ. ಹೀಗೆ ಮುಂದುವರಿಯಲಿ!"
          },
          badgeWeekly: {
            en: "Weekly Explorer Badge Active!",
            hi: "साप्ताहिक अन्वेषक बैज सक्रिय!",
            kn: "ವಾರದ ಸಾಧಕರ ಬ್ಯಾಡ್ಜ್ ಸಕ್ರಿಯ!"
          },
          badgeTwoWeeks: {
            en: "Fortnightly Champion Badge Active!",
            hi: "पखवाड़ा चैंपियन बैज सक्रिय!",
            kn: "ದ್ವಿ-ವಾರದ ಚಾಂಪಿಯನ್ ಬ್ಯಾಡ್ಜ್ ಸಕ್ರಿಯ!"
          },
          badgeMonth: {
            en: "Monthly Master Badge Active!",
            hi: "मासिक मास्टर बैज सक्रिय!",
            kn: "ತಿಂಗಳ ಮಾಸ್ಟರ್ ಬ್ಯಾಡ್ಜ್ ಸಕ್ರಿಯ!"
          },
          badgeStarter: {
            en: "Streak Starter Badge Active!",
            hi: "सिलसिला शुरुआतकर्ता बैज सक्रिय!",
            kn: "ಸಾಧನೆ ಆರಂಭಿಕ ಬ್ಯಾಡ್ಜ್ ಸಕ್ರಿಯ!"
          }
        };

        const getActiveBadgeName = (streakVal: number) => {
          if (streakVal >= 30) return milestoneLabels.badgeMonth[language] || milestoneLabels.badgeMonth['en'];
          if (streakVal >= 14) return milestoneLabels.badgeTwoWeeks[language] || milestoneLabels.badgeTwoWeeks['en'];
          if (streakVal >= 7) return milestoneLabels.badgeWeekly[language] || milestoneLabels.badgeWeekly['en'];
          if (streakVal >= 1) return milestoneLabels.badgeStarter[language] || milestoneLabels.badgeStarter['en'];
          return language === 'hi' ? 'चलो शुरुआत करें!' : language === 'kn' ? 'ಆರಂಭಿಸಲು ಸಿದ್ಧರಾಗಿ!' : 'Ready to Start!';
        };

        const getStreakIcon = (streakVal: number) => {
          if (streakVal >= 30) return <Crown className="w-8 h-8 sm:w-10 sm:h-10 text-amber-300" />;
          if (streakVal >= 14) return <Trophy className="w-8 h-8 sm:w-10 sm:h-10 text-amber-200" />;
          if (streakVal >= 7) return <Award className="w-8 h-8 sm:w-10 sm:h-10 text-teal-100" />;
          if (streakVal >= 1) return <Flame className="w-8 h-8 sm:w-10 sm:h-10 text-orange-300" />;
          return <Sparkles className="w-8 h-8 sm:w-10 sm:h-10 text-teal-200" />;
        };

        return (
          <div 
            onMouseEnter={() => handleMouseEnterMilestone(streak, target, isTodayActive)}
            onMouseLeave={cancelSpeech}
            className="premium-card p-6 sm:p-8 shadow-[0_12px_30px_rgba(15,118,110,0.06)] relative overflow-hidden transition-all duration-300 hover:shadow-[0_16px_40px_rgba(15,118,110,0.12)] border border-[#D6E9EC]"
          >
            {/* Background Accent Gradients */}
            <div className="absolute right-0 top-0 w-64 h-64 bg-gradient-to-br from-[#14B8A6]/10 to-transparent rounded-full -mr-16 -mt-16 pointer-events-none" />
            
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 relative z-10">
              <div className="flex items-start sm:items-center space-x-5 w-full md:w-auto">
                {/* Streak Badge with pulsing background */}
                <div className="relative shrink-0 select-none">
                  <div className="absolute inset-0 bg-[#0F766E]/20 rounded-[24px] animate-ping opacity-75"></div>
                  <motion.div 
                    whileHover={{ scale: 1.1, rotate: 10 }}
                    transition={{ type: "spring", stiffness: 300, damping: 10 }}
                    className="relative bg-gradient-to-tr from-[#0F766E] to-[#14B8A6] text-white w-16 h-16 sm:w-20 sm:h-20 rounded-[24px] flex items-center justify-center text-3xl sm:text-4xl shadow-md cursor-help"
                  >
                    {getStreakIcon(streak)}
                  </motion.div>
                </div>

                <div className="space-y-1">
                  <span className="text-xs font-extrabold text-[#0F766E] uppercase tracking-widest block">
                    {milestoneLabels.title[language] || milestoneLabels.title['en']}
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-black text-[#1F2937] tracking-tight flex items-center gap-2">
                    {milestoneLabels.streakCount[language] ? milestoneLabels.streakCount[language](streak) : milestoneLabels.streakCount['en'](streak)}
                  </h3>
                  <p className="text-[#64748B] text-xs sm:text-sm font-semibold flex items-center gap-1.5">
                    <span className="inline-block w-2.5 h-2.5 rounded-full bg-[#14B8A6]"></span>
                    {getActiveBadgeName(streak)}
                  </p>
                </div>
              </div>

              {/* Dynamic feedback display */}
              <div className="w-full md:max-w-md space-y-3 flex-1">
                <div className="flex justify-between items-end text-sm font-extrabold gap-4">
                  <span className="text-[#1F2937] bg-[#EAF6F8] border border-[#D6E9EC] px-3 py-1 rounded-full text-xs">
                    {isTodayActive 
                      ? (milestoneLabels.encouragementSuccess[language] || milestoneLabels.encouragementSuccess['en'])
                      : (milestoneLabels.encouragementToday[language] || milestoneLabels.encouragementToday['en'])
                    }
                  </span>
                  <span className="text-[#0F766E] shrink-0 font-bold text-xs uppercase tracking-wider">
                    {milestoneLabels.nextMilestone[language] ? milestoneLabels.nextMilestone[language](target) : milestoneLabels.nextMilestone['en'](target)}
                  </span>
                </div>

                {/* Highly touchable progress bar */}
                <div className="relative w-full bg-[#EAF6F8] h-6 rounded-full overflow-hidden border border-[#D6E9EC] shadow-inner select-none">
                  <motion.div 
                    initial={{ width: "0%" }}
                    animate={{ width: `${percent}%` }}
                    transition={{ duration: 1, ease: "easeOut" }}
                    className="bg-gradient-to-r from-[#0F766E] via-[#14B8A6] to-[#0F766E] h-full rounded-full relative"
                  >
                    {/* Animated shine overlay */}
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent pointer-events-none" />
                  </motion.div>
                  <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                    <span className="text-xs font-black text-[#0F766E] tracking-wider drop-shadow-sm">
                      {percent}% ({streak} / {target} {language === 'hi' ? 'दिन' : language === 'kn' ? 'ದಿನಗಳು' : 'Days'})
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      })()}

      {/* Habits & Activity Chart Section */}
      <div className="premium-card p-6 sm:p-8 shadow-[0_12px_30px_rgba(15,118,110,0.06)]">
        <div>
          <h2 className="text-2xl font-extrabold text-[#1F2937] tracking-tight flex items-center space-x-2">
            <TrendingUp className="w-6 h-6 text-[#0F766E]" />
            <span>{habitLabels.title[language] || habitLabels.title['en']}</span>
          </h2>
          <p className="text-[#64748B] font-medium text-sm mt-1.5">
            {habitLabels.subtitle[language] || habitLabels.subtitle['en']}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mt-8 items-stretch">
          {/* Habits Checklist */}
          <div className="lg:col-span-5 space-y-4 flex flex-col justify-between">
            <div className="space-y-3">
              {[
                { key: 'tip', icon: <Lightbulb className="w-6 h-6 text-[#0F766E]" /> },
                { key: 'game', icon: <Gamepad2 className="w-6 h-6 text-[#14B8A6]" /> },
                { key: 'bot', icon: <MessageSquare className="w-6 h-6 text-[#0F766E]" /> },
                { key: 'sos', icon: <PhoneCall className="w-6 h-6 text-rose-500" /> }
              ].map(({ key, icon }) => {
                const labelText = (habitLabels as any)[key][language] || (habitLabels as any)[key]['en'];
                const isChecked = todayHabits[key];
                return (
                  <label
                    key={key}
                    className={`flex items-center space-x-4 p-4 rounded-2xl border cursor-pointer transition-all ${
                      isChecked
                        ? 'bg-[#EAF6F8] border-[#0F766E]/40 text-[#1F2937]'
                        : 'bg-white border-[#D6E9EC] text-[#1F2937] hover:bg-[#EAF6F8]/40'
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={isChecked}
                      onChange={() => handleToggleHabit(key)}
                      className="w-6 h-6 rounded-lg text-[#0F766E] bg-white border-[#D6E9EC] focus:ring-[#0F766E] focus:ring-2 cursor-pointer transition-transform duration-200 active:scale-90"
                    />
                    <div className="flex items-center space-x-3">
                      <div className="p-1 rounded-lg bg-teal-50 shrink-0">{icon}</div>
                      <span className="text-base font-extrabold tracking-tight">{labelText}</span>
                    </div>
                  </label>
                );
              })}
            </div>

            {/* Quick Summary status text */}
            <div className="bg-[#EAF6F8] border border-[#D6E9EC] p-4 rounded-2xl text-center">
              <span className="text-sm font-bold text-[#1F2937]">
                {language === 'hi' ? 'आज पूरे हुए:' : language === 'kn' ? 'ಇಂದು ಪೂರ್ಣಗೊಂಡಿದೆ:' : 'Completed Today:'}{' '}
                <strong className="text-[#0F766E] text-lg">
                  {Object.values(todayHabits).filter(Boolean).length} / 4
                </strong>
              </span>
            </div>
          </div>

          {/* Activity Line Chart */}
          <div className="lg:col-span-7 bg-white border border-[#D6E9EC] p-4 rounded-2xl flex flex-col justify-between min-h-[300px]">
            <div className="mb-4 flex items-center justify-between">
              <span className="text-xs font-black text-[#64748B] uppercase tracking-wider">
                {language === 'hi' ? '7-दिवसीय गतिविधि स्तर' : language === 'kn' ? '7 ದಿನಗಳ ಚಟುವಟಿಕೆ ಮಟ್ಟ' : '7-Day Activity Level'}
              </span>
              <div className="flex items-center space-x-1.5 text-xs text-[#0F766E] font-extrabold bg-[#EAF6F8] border border-[#D6E9EC] px-2.5 py-1 rounded-full">
                <span className="w-2 h-2 bg-[#14B8A6] rounded-full animate-pulse"></span>
                <span>{language === 'hi' ? 'लाइव प्रगति' : language === 'kn' ? 'ಲೈವ್ ಪ್ರಗತಿ' : 'Live Progress'}</span>
              </div>
            </div>

            <div className="w-full h-[230px]">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={chartData} margin={{ top: 10, right: 15, left: -25, bottom: 0 }}>
                  <defs>
                    <linearGradient id="lineGrad" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0%" stopColor="#0F766E" />
                      <stop offset="100%" stopColor="#14B8A6" />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#EAF6F8" />
                  <XAxis
                    dataKey="name"
                    stroke="#64748B"
                    fontSize={11}
                    fontWeight="bold"
                    tickLine={false}
                    axisLine={false}
                  />
                  <YAxis
                    stroke="#64748B"
                    fontSize={11}
                    fontWeight="bold"
                    domain={[0, 4]}
                    tickCount={5}
                    tickLine={false}
                    axisLine={false}
                  />
                  <Tooltip content={<CustomTooltip />} />
                  <Line
                    type="monotone"
                    dataKey="completed"
                    stroke="url(#lineGrad)"
                    strokeWidth={4}
                    activeDot={{ r: 8, strokeWidth: 0 }}
                    dot={{ r: 5, strokeWidth: 2, stroke: '#FFFFFF', fill: '#0F766E' }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>

      {/* Hands-Free Voice Journal & Notes Card */}
      <div className="premium-card p-6 sm:p-8 shadow-[0_12px_30px_rgba(15,118,110,0.06)] border border-[#D6E9EC]">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-4">
          <div>
            <h2 className="text-2xl font-extrabold text-[#1F2937] tracking-tight flex items-center space-x-2">
              <Mic className="w-6 h-6 text-[#0F766E]" />
              <span>
                {language === 'hi'
                  ? 'हैंड्स-फ्री वॉयस नोट्स और जर्नल'
                  : language === 'kn'
                  ? 'ಹ್ಯಾಂಡ್ಸ್-ಫ್ರೀ ಧ್ವನಿ ಟಿಪ್ಪಣಿಗಳು'
                  : 'Hands-Free Voice Journal & Practice Notes'}
              </span>
            </h2>
            <p className="text-[#64748B] font-medium text-xs sm:text-sm mt-1">
              {language === 'hi'
                ? 'माइक दबाएं और अपनी आवाज से विचार या संदेश बोलें।'
                : language === 'kn'
                ? 'ಮೈಕ್ ಒತ್ತಿ ಮತ್ತು ನಿಮ್ಮ ಧ್ವನಿಯೊಂದಿಗೆ ಸಂದೇಶವನ್ನು ಹೇಳಿ.'
                : 'Tap the microphone button to dictate messages, practice voice typing, or save daily reminders.'}
            </p>
          </div>
          <div className="shrink-0 flex items-center gap-2">
            <VoiceMicButton 
              size="lg" 
              label="Dictate"
              onTranscript={(text) => setDailyNote(prev => prev ? `${prev} ${text}` : text)}
              placeholderPrompt="Dictate your note or practice message:"
            />
          </div>
        </div>

        <div className="relative">
          <textarea
            rows={3}
            value={dailyNote}
            onChange={(e) => setDailyNote(e.target.value)}
            placeholder={
              language === 'hi'
                ? 'अपनी आवाज या कीबोर्ड से यहां टाइप/डिक्टेट करें...'
                : language === 'kn'
                ? 'ಇಲ್ಲಿ ಧ್ವನಿ ಅಥವಾ ಕೀಬೋರ್ಡ್ ಮೂಲಕ ಟೈಪ್ ಮಾಡಿ...'
                : 'Tap the microphone above or type here to compose notes hands-free...'
            }
            className="w-full p-4 bg-white border border-[#D6E9EC] rounded-2xl text-[#1F2937] placeholder-[#94A3B8] font-medium text-sm focus:outline-none focus:ring-2 focus:ring-[#0F766E]/20 focus:border-[#0F766E] shadow-inner transition-all resize-none"
          />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 mt-3">
          <div className="flex items-center gap-2 text-xs font-bold text-[#0F766E]">
            {savedNoteMessage && (
              <span className="bg-emerald-50 text-emerald-700 px-3 py-1 rounded-full border border-emerald-200 animate-fadeIn flex items-center gap-1">
                <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                <span>{savedNoteMessage}</span>
              </span>
            )}
          </div>
          <div className="flex gap-2">
            {dailyNote && (
              <button
                onClick={() => setDailyNote('')}
                className="px-4 py-2 font-bold text-xs text-rose-600 bg-rose-50 hover:bg-rose-100 rounded-xl transition-all"
              >
                Clear
              </button>
            )}
            <button
              onClick={handleSaveNote}
              disabled={!dailyNote.trim()}
              className="premium-btn-primary px-5 py-2.5 text-xs font-extrabold shadow-md disabled:opacity-40"
            >
              Save Note
            </button>
          </div>
        </div>
      </div>

      <div>
        <h2 className="text-2xl font-extrabold text-[#1F2937] mb-5 tracking-tight flex items-center space-x-2">
          <BookOpen className="w-6 h-6 text-[#0F766E]" />
          <span>{t('learnBasics')}</span>
        </h2>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {guides.map(guide => (
            <GuideCard
              key={guide.id}
              id={guide.id}
              title={t('guides', guide.id, 'title')}
              desc={t('guides', guide.id, 'desc')}
              icon={guide.icon}
              color={guide.color}
            />
          ))}
        </div>
      </div>

      <div>
        <h2 className="text-2xl font-extrabold text-[#1F2937] mb-5 tracking-tight flex items-center space-x-2">
          <PartyPopper className="w-6 h-6 text-[#0F766E]" />
          <span>{t('relaxFun')}</span>
        </h2>
        <div 
          onClick={() => navigate('/fun')}
          className="p-6 premium-card cursor-pointer group select-none relative overflow-hidden"
        >
           <div className="flex items-center space-x-5 relative z-10">
              <div className="p-4 rounded-2xl bg-gradient-to-tr from-[#14B8A6] to-[#7DD3C7] text-white shadow-lg group-hover:scale-105 transition-transform duration-300">
                <Gamepad2 className="w-8 h-8" />
              </div>
              <div>
                <h3 className="text-2xl font-extrabold text-[#1F2937] tracking-tight group-hover:text-[#0F766E] transition-colors">{t('funZone')}</h3>
                <p className="mt-1 text-[#64748B] font-medium leading-relaxed text-sm sm:text-base">{t('fun', 'memory', 'desc')}</p>
              </div>
            </div>
        </div>
      </div>
    </motion.div>
  );
};

export default HomePage;
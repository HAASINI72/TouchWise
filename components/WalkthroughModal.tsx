import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Type, Phone, Camera, CreditCard, Video, Bot, ShieldAlert, Compass } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import { Language } from '../types';
import { TouchWiseLogo } from './TouchWiseLogo';

interface WalkthroughModalProps {
  onClose: () => void;
}

const WALKTHROUGH_TRANSLATIONS = {
  [Language.EN]: {
    welcomeTitle: "Welcome to TouchWise!",
    welcomeDesc: "We are here to help you use technology with absolute confidence, safety, and comfort. Let's take a quick look around!",
    
    sosTitle: "Quick Emergency SOS Help",
    sosDesc: "The red SOS button at the top right of your screen lets you view and immediately dial your trusted family members, friends, or local authorities with one easy tap.",
    
    fontTitle: "Easy Text Sizing (Small, Medium, Large)",
    fontDesc: "Look at the top of your screen! You can tap these buttons at any time to instantly make all text on the screen larger or smaller. Try previewing it below:",
    fontPreviewLabel: "Tap to test text size preview:",
    fontDemoText: "This is how large your text will look! Easy to read.",
    
    guidesTitle: "Safe Practice Guides",
    guidesDesc: "Touch and practice without any worry! Our simulated guides let you practice using the Camera, making Video Calls, or sending virtual Money safely with absolutely zero real risk.",
    
    botTitle: "Meet WiseBot - Your Companion",
    botDesc: "Tap the floating purple chat icon in the bottom-right corner to speak to WiseBot. It is your personal learning partner, ready to answer questions slowly, patiently, and clearly at any time.",
    
    backBtn: "Back",
    nextBtn: "Next",
    finishBtn: "Get Started!",
    skipTour: "Skip Tour"
  },
  [Language.HI]: {
    welcomeTitle: "टचवाइज़ में आपका स्वागत है!",
    welcomeDesc: "हम यहां आपको बिना किसी चिंता के पूरे आत्मविश्वास, सुरक्षा और आराम के साथ अपना फोन इस्तेमाल करना सिखाने के लिए हैं। आइए एक त्वरित नज़र डालें!",
    
    sosTitle: "त्वरित आपातकालीन एसओएस सहायता",
    sosDesc: "स्क्रीन के शीर्ष दाईं ओर लाल रंग का एसओएस (SOS) बटन आपको अपने विश्वसनीय परिवार के सदस्यों, दोस्तों या अधिकारियों के नंबर देखने और एक टैप में तुरंत कॉल करने की सुविधा देता है।",
    
    fontTitle: "आसान फ़ॉन्ट आकार (छोटा, मध्यम, बड़ा)",
    fontDesc: "स्क्रीन के शीर्ष पर देखें! आप स्क्रीन पर मौजूद सभी अक्षरों को तुरंत बड़ा या छोटा करने के लिए किसी भी समय इन बटनों को टैप कर सकते हैं। नीचे इसका पूर्वावलोकन करके देखें:",
    fontPreviewLabel: "टेक्स्ट का आकार बदलने का प्रयास करें:",
    fontDemoText: "आपके अक्षर इतने बड़े दिखाई देंगे! पढ़ना बहुत आसान है।",
    
    guidesTitle: "सुरक्षित अभ्यास मार्गदर्शिकाएँ",
    guidesDesc: "बिना किसी चिंता के छुएं और अभ्यास करें! हमारे सिम्युलेटर गाइड आपको कैमरे का उपयोग करने, वीडियो कॉल करने या बिना किसी वास्तविक जोखिम के सुरक्षित रूप से पैसे भेजने का अभ्यास करने की अनुमति देते हैं।",
    
    botTitle: "वाइज़बॉट से मिलें - आपका साथी",
    botDesc: "वाइज़बॉट से बात करने के लिए नीचे दाईं ओर तैरते हुए चैट आइकन पर टैप करें। यह आपका निजी सीखने का साथी है, जो किसी भी समय धैर्यपूर्वक और धीरे-धीरे सवालों के जवाब देने के लिए तैयार है।",
    
    backBtn: "पीछे",
    nextBtn: "आगे",
    finishBtn: "शुरू करें!",
    skipTour: "टूर छोड़ें"
  },
  [Language.KN]: {
    welcomeTitle: "ಟಚ್‌ವೈಸ್‌ಗೆ ಸುಸ್ವಾಗತ!",
    welcomeDesc: "ಯಾವುದೇ ಭಯವಿಲ್ಲದೆ ಸಂಪೂರ್ಣ ಆತ್ಮವಿಶ್ವಾಸ, ಸುರಕ್ಷತೆ ಮತ್ತು ಆರಾಮದಾಯಕವಾಗಿ ತಂತ್ರಜ್ಞಾನವನ್ನು ಬಳಸಲು ನಿಮಗೆ ಸಹಾಯ ಮಾಡಲು ನಾವು ಇಲ್ಲಿದ್ದೇವೆ. ಒಮ್ಮೆ ಅಪ್ಲಿಕೇಶನ್ ಪರಿಚಯ ಮಾಡಿಕೊಳ್ಳೋಣ ಬನ್ನಿ!",
    
    sosTitle: "ತುರ್ತು ಎಸ್‌ಒಎಸ್ ಸಹಾಯ",
    sosDesc: "ನಿಮ್ಮ ಸ್ಕ್ರೀನ್‌ನ ಮೇಲಿನ ಬಲಭಾಗದಲ್ಲಿರುವ ಕೆಂಪು ಎಸ್‌ಒಎಸ್ (SOS) ಬಟನ್ ನಿಮ್ಮ ವಿಶ್ವಾಸಾರ್ಹ ಕುಟುಂಬದ ಸದಸ್ಯರು, ಸ್ನೇಹಿತರು ಅಥವಾ ತುರ್ತು ಸಹಾಯ ಸಂಖ್ಯೆಗಳನ್ನು ನೋಡಲು ಮತ್ತು ತಕ್ಷಣ ಕರೆ ಮಾಡಲು ಸಹಾಯ ಮಾಡುತ್ತದೆ.",
    
    fontTitle: "ಸುಲಭ ಅಕ್ಷರ ಗಾತ್ರ (ಸಣ್ಣ, ಮಧ್ಯಮ, ದೊಡ್ಡದು)",
    fontDesc: "ಸ್ಕ್ರೀನ್‌ನ ಮೇಲ್ಭಾಗದಲ್ಲಿ ನೋಡಿ! ಸ್ಕ್ರೀನ್‌ನಲ್ಲಿರುವ ಅಕ್ಷರಗಳ ಗಾತ್ರವನ್ನು ತಕ್ಷಣ ದೊಡ್ಡದಾಗಿ ಅಥವಾ ಚಿಕ್ಕದಾಗಿ ಮಾಡಲು ನೀವು ಯಾವುದೇ ಸಮಯದಲ್ಲಿ ಈ ಬಟನ್‌ಗಳನ್ನು ಒತ್ತಬಹುದು. ಕೆಳಗೆ ಪರೀಕ್ಷಿಸಿ ನೋಡಿ:",
    fontPreviewLabel: "ಅಕ್ಷರ ಗಾತ್ರ ಬದಲಾಯಿಸಲು ಇಲ್ಲಿ ಒತ್ತಿ ನೋಡಿ:",
    fontDemoText: "ನಿಮ್ಮ ಅಕ್ಷರಗಳು ಇಷ್ಟು ದೊಡ್ಡದಾಗಿ ಕಾಣಿಸುತ್ತವೆ! ಓದಲು ತುಂಬಾ ಸುಲಭ.",
    
    guidesTitle: "ಸುರಕ್ಷಿತ ಅಭ್ಯಾಸ ಮಾರ್ಗದರ್ಶಿಗಳು",
    guidesDesc: "ಯಾವುದೇ ಚಿಂತೆಯಿಲ್ಲದೆ ಕ್ಲಿಕ್ ಮಾಡಿ ಮತ್ತು ಕಲಿಯಿರಿ! ನಮ್ಮ ಅಭ್ಯಾಸ ಸಿಮ್ಯುಲೇಟರ್ ಗೈಡ್ ಬಳಸಿ ಕ್ಯಾಮೆರಾ ಬಳಕೆ, ವೀಡಿಯೊ ಕರೆಗಳು ಅಥವಾ ಹಣ ಕಳುಹಿಸುವುದನ್ನು ಯಾವುದೇ ನೈಜ ಅಪಾಯವಿಲ್ಲದೆ ಸುರಕ್ಷಿತವಾಗಿ ಕಲಿಯಿರಿ.",
    
    botTitle: "ವೈಸ್ ಬಾಟ್ ಭೇಟಿ ಮಾಡಿ - ನಿಮ್ಮ ಸಂಗಾತಿ",
    botDesc: "ವೈಸ್‌ಬಾಟ್‌ನೊಂದಿಗೆ ಮಾತನಾಡಲು ಕೆಳಗೆ ಬಲಭಾಗದಲ್ಲಿರುವ ಫ್ಲೋಟಿಂಗ್ ಚಾಟ್ ಐಕಾನ್ ಮೇಲೆ ಟ್ಯಾಪ್ ಮಾಡಿ. ಇದು ನಿಮ್ಮ ವೈಯಕ್ತಿಕ ಕಲಿಕಾ ಸಂಗಾತಿಯಾಗಿದ್ದು, ಯಾವುದೇ ಪ್ರಶ್ನೆಗೆ ತಾಳ್ಮೆಯಿಂದ ಉತ್ತರಿಸಲು ಸಿದ್ಧವಾಗಿದೆ.",
    
    backBtn: "ಹಿಂದೆ",
    nextBtn: "ಮುಂದೆ",
    finishBtn: "ಪ್ರಾರಂಭಿಸಿ!",
    skipTour: "ಪ್ರವಾಸ ಬಿಟ್ಟುಬಿಡಿ"
  }
};

export const WalkthroughModal: React.FC<WalkthroughModalProps> = ({ onClose }) => {
  const { language } = useAppContext();
  const [currentStep, setCurrentStep] = useState(0);
  const [demoFontSize, setDemoFontSize] = useState<'normal' | 'medium' | 'large'>('medium');

  const t = WALKTHROUGH_TRANSLATIONS[language] || WALKTHROUGH_TRANSLATIONS[Language.EN];
  const totalSteps = 5;

  const handleNext = () => {
    if (currentStep < totalSteps - 1) {
      setCurrentStep(prev => prev + 1);
    } else {
      onClose();
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(prev => prev - 1);
    }
  };

  const getDemoTextClass = () => {
    switch (demoFontSize) {
      case 'normal': return 'text-base';
      case 'medium': return 'text-xl';
      case 'large': return 'text-2xl font-extrabold';
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      className="fixed inset-0 bg-[#0F766E]/40 backdrop-blur-md z-50 flex items-center justify-center p-4"
    >
      <motion.div 
        initial={{ opacity: 0, scale: 0.95, y: 25 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 25 }}
        transition={{ type: "spring", stiffness: 350, damping: 25 }}
        className="relative bg-white border border-[#D6E9EC] rounded-[28px] w-full max-w-2xl overflow-hidden shadow-[0_15px_35px_rgba(15,118,110,0.1)] flex flex-col text-[#1F2937]"
        id="walkthrough-modal-container"
      >
        {/* Progress Bar Header */}
        <div className="bg-[#EAF6F8] p-5 border-b border-[#D6E9EC] flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#14B8A6] animate-pulse"></span>
            <span className="text-sm font-black tracking-wider uppercase text-[#64748B]">
              TouchWise Tour &bull; Step {currentStep + 1} of {totalSteps}
            </span>
          </div>
          <button 
            onClick={onClose}
            className="text-[#64748B] hover:text-[#0F766E] font-black text-sm uppercase tracking-wider py-2 px-4 premium-btn-secondary"
            id="walkthrough-skip-btn"
          >
            {t.skipTour}
          </button>
        </div>

        {/* Dynamic Progress Indicator */}
        <div className="w-full bg-[#EAF6F8] h-2.5">
          <motion.div 
            className="bg-gradient-to-r from-[#0F766E] to-[#14B8A6] h-full"
            initial={{ width: "0%" }}
            animate={{ width: `${((currentStep + 1) / totalSteps) * 100}%` }}
            transition={{ duration: 0.3 }}
          />
        </div>

        {/* Content Container */}
        <div className="p-6 md:p-8 flex-grow overflow-y-auto min-h-[350px] md:min-h-[380px] max-h-[75vh] flex flex-col justify-between">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentStep}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.25 }}
              className="space-y-6"
            >
              {currentStep === 0 && (
                <div className="text-center space-y-6 py-4">
                  {/* Step 1 Visual */}
                  <div className="mx-auto w-24 h-24 rounded-[28px] bg-white/90 dark:bg-slate-800/90 backdrop-blur-md flex items-center justify-center shadow-[0_8px_20px_rgba(15,118,110,0.15)] border border-[#7DD3C7]/40 dark:border-teal-700/50 text-[#0F766E] dark:text-[#2DD4BF] animate-bounce">
                    <TouchWiseLogo className="w-14 h-14" />
                  </div>
                  <div className="space-y-3">
                    <h2 className="text-3xl md:text-4xl font-black text-[#1F2937] tracking-tight leading-tight">
                      {t.welcomeTitle}
                    </h2>
                    <p className="text-[#64748B] text-lg md:text-xl font-medium leading-relaxed max-w-lg mx-auto">
                      {t.welcomeDesc}
                    </p>
                  </div>
                </div>
              )}

              {currentStep === 1 && (
                <div className="space-y-5">
                  <div className="flex flex-col items-center justify-center p-6 bg-[#EAF6F8]/40 border border-[#D6E9EC] rounded-[20px]">
                    {/* Pulsing SOS Button Visual Representation */}
                    <div className="relative w-28 h-28 flex items-center justify-center">
                      <div className="absolute inset-0 bg-red-600/30 rounded-full animate-ping"></div>
                      <div className="absolute inset-2 bg-red-500/20 rounded-full animate-[pulse_1.5s_infinite]"></div>
                      <button 
                        className="relative w-20 h-20 rounded-full bg-gradient-to-tr from-red-600 to-rose-600 border border-red-400/40 text-white font-black text-xl flex items-center justify-center shadow-[0_0_25px_rgba(239,68,68,0.5)] cursor-default"
                        disabled
                      >
                        SOS
                      </button>
                    </div>
                  </div>
                  
                  <div className="space-y-2 text-center sm:text-left">
                    <h2 className="text-2xl font-extrabold text-red-500 tracking-tight flex items-center justify-center sm:justify-start gap-2">
                      <ShieldAlert className="w-6 h-6 text-red-500" />
                      <span>{t.sosTitle}</span>
                    </h2>
                    <p className="text-[#64748B] text-base md:text-lg font-medium leading-relaxed">
                      {t.sosDesc}
                    </p>
                  </div>
                </div>
              )}

              {currentStep === 2 && (
                <div className="space-y-5">
                  <div className="p-5 bg-[#EAF6F8]/40 border border-[#D6E9EC] rounded-[20px] space-y-4">
                    <p className="text-[#64748B] text-xs font-black uppercase tracking-wider text-center">
                      {t.fontPreviewLabel}
                    </p>
                    <div className="flex justify-center gap-3">
                      <button 
                        onClick={() => setDemoFontSize('normal')}
                        className={`px-4 py-2 rounded-xl text-base font-bold border transition-all ${
                          demoFontSize === 'normal' 
                            ? 'bg-gradient-to-r from-[#0F766E] to-[#14B8A6] border-none text-white font-black shadow-md' 
                            : 'bg-white border border-[#D6E9EC] text-[#64748B] hover:text-[#0F766E]'
                        }`}
                      >
                        {language === 'hi' ? 'छोटा' : language === 'kn' ? 'ಸಣ್ಣ' : 'Small'}
                      </button>
                      <button 
                        onClick={() => setDemoFontSize('medium')}
                        className={`px-4 py-2 rounded-xl text-lg font-bold border transition-all ${
                          demoFontSize === 'medium' 
                            ? 'bg-gradient-to-r from-[#0F766E] to-[#14B8A6] border-none text-white font-black shadow-md' 
                            : 'bg-white border border-[#D6E9EC] text-[#64748B] hover:text-[#0F766E]'
                        }`}
                      >
                        {language === 'hi' ? 'मध्यम' : language === 'kn' ? 'ಮಧ್ಯಮ' : 'Medium'}
                      </button>
                      <button 
                        onClick={() => setDemoFontSize('large')}
                        className={`px-4 py-2 rounded-xl text-xl font-bold border transition-all ${
                          demoFontSize === 'large' 
                            ? 'bg-gradient-to-r from-[#0F766E] to-[#14B8A6] border-none text-white font-black shadow-md' 
                            : 'bg-white border border-[#D6E9EC] text-[#64748B] hover:text-[#0F766E]'
                        }`}
                      >
                        {language === 'hi' ? 'बड़ा' : language === 'kn' ? 'ದೊಡ್ಡದು' : 'Large'}
                      </button>
                    </div>

                    <div className="p-4 bg-[#EAF6F8] border border-[#D6E9EC] rounded-xl flex items-center justify-center min-h-[80px] text-center">
                      <p className={`text-[#1F2937] transition-all duration-200 ${getDemoTextClass()}`}>
                        {t.fontDemoText}
                      </p>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <h2 className="text-2xl font-extrabold text-[#0F766E] tracking-tight flex items-center gap-2">
                      <Type className="w-6 h-6 text-[#0F766E]" />
                      <span>{t.fontTitle}</span>
                    </h2>
                    <p className="text-[#64748B] text-base md:text-lg font-medium leading-relaxed">
                      {t.fontDesc}
                    </p>
                  </div>
                </div>
              )}

              {currentStep === 3 && (
                <div className="space-y-5">
                  <div className="grid grid-cols-2 gap-3 max-w-md mx-auto">
                    <div className="p-4 bg-[#EAF6F8]/40 border border-[#D6E9EC] rounded-xl text-center space-y-2">
                      <Phone className="w-7 h-7 mx-auto text-[#0F766E]" />
                      <span className="text-xs font-black block text-[#1F2937]">Contacts</span>
                    </div>
                    <div className="p-4 bg-[#EAF6F8]/40 border border-[#D6E9EC] rounded-xl text-center space-y-2">
                      <Camera className="w-7 h-7 mx-auto text-[#0F766E]" />
                      <span className="text-xs font-black block text-[#1F2937]">Camera</span>
                    </div>
                    <div className="p-4 bg-[#EAF6F8]/40 border border-[#D6E9EC] rounded-xl text-center space-y-2">
                      <CreditCard className="w-7 h-7 mx-auto text-[#0F766E]" />
                      <span className="text-xs font-black block text-[#1F2937]">Payments</span>
                    </div>
                    <div className="p-4 bg-[#EAF6F8]/40 border border-[#D6E9EC] rounded-xl text-center space-y-2">
                      <Video className="w-7 h-7 mx-auto text-[#0F766E]" />
                      <span className="text-xs font-black block text-[#1F2937]">Video Calls</span>
                    </div>
                  </div>

                  <div className="space-y-2 text-center sm:text-left">
                    <h2 className="text-2xl font-extrabold text-[#0F766E] tracking-tight flex items-center justify-center sm:justify-start gap-2">
                      <Compass className="w-6 h-6 text-[#0F766E]" />
                      <span>{t.guidesTitle}</span>
                    </h2>
                    <p className="text-[#64748B] text-base md:text-lg font-medium leading-relaxed">
                      {t.guidesDesc}
                    </p>
                  </div>
                </div>
              )}

              {currentStep === 4 && (
                <div className="space-y-5">
                  <div className="flex justify-center">
                    <div className="flex items-center space-x-3 bg-[#EAF6F8]/40 p-4 border border-[#D6E9EC] rounded-2xl">
                      <div className="w-12 h-12 rounded-xl bg-[#0F766E]/10 border border-[#0F766E]/30 flex items-center justify-center">
                        <Bot className="w-7 h-7 text-[#0F766E]" />
                      </div>
                      <div className="space-y-1">
                        <span className="text-xs font-bold text-[#0F766E] block tracking-wider uppercase">WiseBot Simulator</span>
                        <div className="flex items-center space-x-1.5 bg-white border border-[#D6E9EC] rounded-xl px-3 py-1.5">
                          <span className="w-2 h-2 bg-[#14B8A6] rounded-full animate-bounce" style={{animationDelay: '0s'}}></span>
                          <span className="w-2 h-2 bg-[#14B8A6] rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></span>
                          <span className="w-2 h-2 bg-[#14B8A6] rounded-full animate-bounce" style={{animationDelay: '0.4s'}}></span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2 text-center sm:text-left">
                    <h2 className="text-2xl font-extrabold text-[#0F766E] tracking-tight flex items-center justify-center sm:justify-start gap-2">
                      <Bot className="w-6 h-6 text-[#0F766E]" />
                      <span>{t.botTitle}</span>
                    </h2>
                    <p className="text-[#64748B] text-base md:text-lg font-medium leading-relaxed">
                      {t.botDesc}
                    </p>
                  </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>

          {/* Action Footer Buttons */}
          <div className="mt-8 pt-5 border-t border-[#D6E9EC] flex items-center justify-between gap-4">
            <button
              onClick={handleBack}
              disabled={currentStep === 0}
              className={`px-5 py-3 rounded-xl text-[#64748B] font-bold transition-all text-base tracking-wide flex items-center gap-1.5 ${
                currentStep === 0 
                  ? 'opacity-0 pointer-events-none' 
                  : 'premium-btn-secondary transform active:scale-95'
              }`}
              id="walkthrough-prev-btn"
            >
              &larr; {t.backBtn}
            </button>

            <button
              onClick={handleNext}
              className="px-6 py-3.5 premium-btn-primary font-extrabold text-base tracking-wider flex items-center gap-2"
              id="walkthrough-next-btn"
            >
              {currentStep === totalSteps - 1 ? (
                <>
                  {t.finishBtn} &bull;
                </>
              ) : (
                <>
                  {t.nextBtn} &rarr;
                </>
              )}
            </button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

import { GoogleGenAI, Type } from "@google/genai";
import { ChatMessage } from "../types";

const getApiKey = (): string | undefined => {
  return (
    process.env.GEMINI_API_KEY ||
    process.env.API_KEY ||
    (typeof import.meta !== 'undefined' && import.meta.env ? (import.meta.env.VITE_GEMINI_API_KEY as string) : undefined)
  );
};

// Curated fallback trivia questions by language
const TRIVIA_QUESTIONS: Record<string, Array<{ question: string; options: string[]; answer: string }>> = {
  en: [
    {
      question: "What does 'WWW' stand for in a website address?",
      options: ["World Wide Web", "World Wide Work", "Web Wide World", "World Web Wide"],
      answer: "World Wide Web"
    },
    {
      question: "Which button is typically used to refresh or reload a webpage?",
      options: ["Circular Arrow icon", "House icon", "Lock icon", "Magnifying glass"],
      answer: "Circular Arrow icon"
    },
    {
      question: "What is a strong password requirement?",
      options: ["A mix of letters, numbers & symbols", "Your name and birth year", "12345678", "The word 'password'"],
      answer: "A mix of letters, numbers & symbols"
    },
    {
      question: "What does Wi-Fi allow your smartphone to do?",
      options: ["Connect wirelessly to the Internet", "Charge the battery faster", "Take higher resolution photos", "Increase speaker volume"],
      answer: "Connect wirelessly to the Internet"
    },
    {
      question: "What should you do if you receive a suspicious message asking for your bank PIN?",
      options: ["Never share PIN & delete/ignore it", "Reply with your PIN", "Forward it to friends", "Click any link in the message"],
      answer: "Never share PIN & delete/ignore it"
    }
  ],
  hi: [
    {
      question: "वेबसाइट पते में 'WWW' का क्या अर्थ है?",
      options: ["वर्ल्ड वाइड वेब", "वर्ल्ड वाइड वर्क", "वेब वाइड वर्ल्ड", "वर्ल्ड वेब वर्ड"],
      answer: "वर्ल्ड वाइड वेब"
    },
    {
      question: "वेबपेज को रिफ्रेश करने के लिए किस आइकन का उपयोग किया जाता है?",
      options: ["गोलाकार तीर (Circular Arrow) आइकन", "होम आइकन", "ताला (Lock) आइकन", "सर्च आइकन"],
      answer: "गोलाकार तीर (Circular Arrow) आइकन"
    },
    {
      question: "एक मजबूत पासवर्ड में क्या होना चाहिए?",
      options: ["अक्षर, संख्या और विशेष प्रतीकों का मिश्रण", "आपका नाम और जन्म वर्ष", "12345678", "शब्द 'password'"],
      answer: "अक्षर, संख्या और विशेष प्रतीकों का मिश्रण"
    },
    {
      question: "वाई-फाई (Wi-Fi) से आपके फोन में क्या सुविधा मिलती है?",
      options: ["बिना तार के इंटरनेट कनेक्ट करना", "बैटरी जल्दी चार्ज करना", "कैमरा क्वालिटी बढ़ाना", "आवाज बढ़ाना"],
      answer: "बिना तार के इंटरनेट कनेक्ट करना"
    }
  ],
  kn: [
    {
      question: "ವೆಬ್‌ಸೈಟ್ ವಿಳಾಸದಲ್ಲಿ 'WWW' ಎಂದರೆ ಏನು?",
      options: ["ವರ್ಲ್ಡ್ ವೈಡ್ ವೆಬ್", "ವರ್ಲ್ಡ್ ವೈಡ್ ವರ್ಕ್", "ವೆಬ್ ವೈಡ್ ವರ್ಲ್ಡ್", "ವರ್ಲ್ಡ್ ವೆಬ್ ವರ್ಡ್"],
      answer: "ವರ್ಲ್ಡ್ ವೈಡ್ ವೆಬ್"
    },
    {
      question: "ವೆಬ್‌ಪುಟವನ್ನು ರಿಫ್ರೆಶ್ ಮಾಡಲು ಯಾವ ಐಕಾನ್ ಬಳಸಲಾಗುತ್ತದೆ?",
      options: ["ವೃತ್ತಾಕಾರದ ಬಾಣದ ಐಕಾನ್", "ಮನೆಯ ಐಕಾನ್", "ಬೀಗದ ಐಕಾನ್", "ಹುಡುಕಾಟ ಐಕಾನ್"],
      answer: "ವೃತ್ತಾಕಾರದ ಬಾಣದ ಐಕಾನ್"
    },
    {
      question: "ಬಲವಾದ ಪಾಸ್‌ವರ್ಡ್‌ನಲ್ಲಿ ಏನಿರಬೇಕು?",
      options: ["ಅಕ್ಷರಗಳು, ಸಂಖ್ಯೆಗಳು ಮತ್ತು ಚಿಹ್ನೆಗಳ ಮಿಶ್ರಣ", "ನಿಮ್ಮ ಹೆಸರು ಮತ್ತು ಜನ್ಮ ವರ್ಷ", "12345678", "ಪಾಸ್‌ವರ್ಡ್ ಪದ"],
      answer: "ಅಕ್ಷರಗಳು, ಸಂಖ್ಯೆಗಳು ಮತ್ತು ಚಿಹ್ನೆಗಳ ಮಿಶ್ರಣ"
    }
  ]
};

export const getAIChatResponse = async (history: ChatMessage[], newMessage: string, language: string): Promise<string> => {
  const apiKey = getApiKey();
  if (apiKey) {
    try {
      const ai = new GoogleGenAI({ apiKey });
      const chat = ai.chats.create({
        model: 'gemini-2.5-flash',
        config: {
          systemInstruction: `You are a friendly and patient AI assistant for TouchWise, an app that helps new technology users and seniors. Your name is WiseBot. Speak in simple, encouraging terms. Respond in the user's language: ${language}. Keep answers short, clear, and easy to understand.`,
        },
        history: history.map(msg => ({
          role: msg.role,
          parts: msg.parts.map(part => part.text),
        })),
      });

      const response = await chat.sendMessage({ message: newMessage });
      if (response.text) {
        return response.text;
      }
    } catch (error) {
      console.warn("Gemini Chat API unavailable, using friendly fallback response:", error);
    }
  }

  return getFallbackChatResponse(newMessage, language);
};

export const generateAITrivia = async (language: string): Promise<string> => {
  const apiKey = getApiKey();
  if (apiKey) {
    try {
      const ai = new GoogleGenAI({ apiKey });
      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: `Generate a fun, easy multiple-choice trivia question for digital literacy beginners. The question and options should be in ${language === 'hi' ? 'Hindi' : language === 'kn' ? 'Kannada' : 'English'}.`,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              question: { type: Type.STRING },
              options: {
                type: Type.ARRAY,
                items: { type: Type.STRING }
              },
              answer: { type: Type.STRING }
            },
            required: ["question", "options", "answer"]
          },
        },
      });

      if (response.text) {
        return response.text;
      }
    } catch (error) {
      console.warn("Gemini Trivia API unavailable, using curated fallback trivia:", error);
    }
  }

  const langKey = (language === 'hi' || language === 'kn') ? language : 'en';
  const list = TRIVIA_QUESTIONS[langKey] || TRIVIA_QUESTIONS.en;
  const item = list[Math.floor(Math.random() * list.length)];
  return JSON.stringify(item);
};

export const generateAIBlog = async (topic: string, language: string): Promise<string> => {
  const apiKey = getApiKey();
  if (apiKey) {
    try {
      const ai = new GoogleGenAI({ apiKey });
      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: `Write a simple, easy-to-read guide or blog post for digital beginners about "${topic}". Use short sentences and clear language. Respond in ${language === 'hi' ? 'Hindi' : language === 'kn' ? 'Kannada' : 'English'}. Use markdown formatting with a main heading starting with # and subheadings starting with ##.`,
      });

      if (response.text) {
        return response.text;
      }
    } catch (error) {
      console.warn("Gemini Blog API unavailable, using fallback blog builder:", error);
    }
  }

  return getFallbackBlog(topic, language);
};

function getFallbackChatResponse(message: string, language: string): string {
  const lower = message.toLowerCase();
  
  if (language === 'hi') {
    if (lower.includes('पासवर्ड') || lower.includes('सुरक्षा')) {
      return "सुरक्षित पासवर्ड बनाने के लिए उसमें अक्षर (A-Z), नंबर (0-9) और स्पेशल कैरेक्टर (@,#) का उपयोग करें। अपना पासवर्ड किसी के साथ साझा न करें!";
    }
    return `नमस्ते! TouchWise में आपका स्वागत है। डिजिटल दुनिया में हर कदम आसान है। अपने सवाल "${message}" के बारे में चिंता न करें, आप ऐप के गाइड्स और ट्यूटोरियल्स का भी उपयोग कर सकते हैं।`;
  }
  
  if (language === 'kn') {
    if (lower.includes('ಪಾಸ್‌ವರ್ಡ್') || lower.includes('ಸುರಕ್ಷತೆ')) {
      return "ಸುರಕ್ಷಿತ ಪಾಸ್‌ವರ್ಡ್ ರಚಿಸಲು ಅಕ್ಷರಗಳು, ಸಂಖ್ಯೆಗಳು ಮತ್ತು ಚಿಹ್ನೆಗಳನ್ನು ಬಳಸಿ. ನಿಮ್ಮ ಪಾಸ್‌ವರ್ಡ್ ಅನ್ನು ಯಾರೊಂದಿಗೂ ಹಂಚಿಕೊಳ್ಳಬೇಡಿ!";
    }
    return `ನಮಸ್ಕಾರ! TouchWise ಗೆ ಸುಸ್ವಾಗತ. ಡಿಜಿಟಲ್ ತಂತ್ರಜ್ಞಾನ ಕಲಿಯುವುದು ತುಂಬಾ ಸರಳ. ನಿಮ್ಮ ಪ್ರಶ್ನೆಗೆ ಸಹಾಯ ಮಾಡಲು ನಾವಿದ್ದೇವೆ!`;
  }

  if (lower.includes('password') || lower.includes('security')) {
    return "To create a strong password, use a combination of uppercase letters, numbers, and symbols like @ or #. Never share your passwords with anyone!";
  }
  if (lower.includes('photo') || lower.includes('picture') || lower.includes('image')) {
    return "To share photos easily, open your Camera app or Gallery, select the photo, and tap the 'Share' icon (3 connected dots or arrow). Select WhatsApp or Email!";
  }
  return `Hello! I'm WiseBot. Tech is simple when taken step by step! Regarding "${message}", remember to always look for clear icons and take your time. How else can I help you today?`;
}

function getFallbackBlog(topic: string, language: string): string {
  const cleanTopic = topic.trim() || 'Digital Essentials';

  if (language === 'hi') {
    return `# डिजिटल गाइड: ${cleanTopic}

## 1. मुख्य परिचय
"${cleanTopic}" का उपयोग करना बहुत आसान है। डिजिटल तकनीक आपके दैनिक कार्यों को सरल और तेज़ बनाने के लिए डिज़ाइन की गई है।

## 2. शुरुआत कैसे करें
- अपने स्मार्टफोन या कंप्यूटर की स्क्रीन पर स्पष्ट आइकन खोजें।
- सुरक्षा के नियमों का हमेशा ध्यान रखें।
- नियमित अभ्यास से आप आसानी से सीख जाएंगे।

## 3. सुरक्षा टिप्स
- कभी भी अनजान लिंक पर क्लिक न करें।
- व्यक्तिगत जानकारी या ओटीपी किसी के साथ साझा न करें।`;
  }

  if (language === 'kn') {
    return `# ಡಿಜಿಟಲ್ ಮಾರ್ಗದರ್ಶಿ: ${cleanTopic}

## 1. ಪರಿಚಯ
"${cleanTopic}" ಬಳಸುವುದು ಅತ್ಯಂತ ಸುಲಭ. ಇದು ನಿಮ್ಮ ದೈನಂದಿನ ಕೆಲಸಗಳನ್ನು ಸುಲಭಗೊಳಿಸಲು ಸಹಾಯ ಮಾಡುತ್ತದೆ.

## 2. ಪ್ರಾರಂಭಿಸುವುದು ಹೇಗೆ
- ನಿಮ್ಮ ಫೋನ್‌ನಲ್ಲಿ ಸ್ಪಷ್ಟವಾದ ಐಕಾನ್‌ಗಳನ್ನು ಗಮನಿಸಿ.
- ಸುರಕ್ಷತಾ ನಿಯಮಗಳನ್ನು ಯಾವಾಗಲೂ ಪಾಲಿಸಿ.
- ದಿನನಿತ್ಯ ಅಭ್ಯಾಸ ಮಾಡುವುದರಿಂದ ಸುಲಭವಾಗಿ ಕಲಿಯಬಹುದು.

## 3. ಸುರಕ್ಷತಾ ಸಲಹೆಗಳು
- ಅಪರಿಚಿತ ಲಿಂಕ್‌ಗಳ ಮೇಲೆ ಕ್ಲಿಕ್ ಮಾಡಬೇಡಿ.
- ನಿಮ್ಮ ಗೌಪ್ಯ ಮಾಹಿತಿ ಮತ್ತು ಓಟಿಪಿಯನ್ನು ಯಾರೊಂದಿಗೂ ಹಂಚಿಕೊಳ್ಳಬೇಡಿ.`;
  }

  return `# Beginner's Guide: ${cleanTopic}

## 1. What is ${cleanTopic}?
Learning about **${cleanTopic}** is a great step toward feeling confident with modern technology. It helps you stay connected, safe, and independent in your daily activities.

## 2. Simple Steps to Get Started
- **Take Your Time**: Look closely at icons on your screen before tapping.
- **Practice Regularly**: Trying small tasks each day builds familiarity and confidence.
- **Ask WiseBot Anytime**: If you ever get stuck, touch the AI assistant icon for instant guidance.

## 3. Essential Security & Peace of Mind
- Never share personal PINs, passcodes, or One-Time Passwords (OTP).
- Always ensure you are on trusted websites or official smartphone applications.`;
}

import React, { useState, useEffect, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { 
  Brain, 
  Type, 
  HelpCircle, 
  PenTool, 
  Check, 
  X, 
  Sparkles, 
  BookOpen, 
  Heart, 
  Star, 
  Smile, 
  Sun, 
  Moon, 
  Zap, 
  Coffee, 
  Music, 
  Globe,
  Award
} from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import { generateAITrivia, generateAIBlog } from '../services/geminiService';

const FunZonePage: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const { t } = useAppContext();

    const funItems = [
        { id: 'memory', title: t('fun', 'memory', 'title'), desc: t('fun', 'memory', 'desc'), color: 'from-[#0F766E] to-[#14B8A6]', icon: <Brain className="w-8 h-8" /> },
        { id: 'word', title: t('fun', 'word', 'title'), desc: t('fun', 'word', 'desc'), color: 'from-[#14B8A6] to-[#7DD3C7]', icon: <Type className="w-8 h-8" /> },
        { id: 'trivia', title: t('fun', 'trivia', 'title'), desc: t('fun', 'trivia', 'desc'), color: 'from-[#0F766E] to-[#7DD3C7]', icon: <HelpCircle className="w-8 h-8" /> },
        { id: 'blog', title: t('fun', 'blog', 'title'), desc: t('fun', 'blog', 'desc'), color: 'from-[#14B8A6] to-[#CFFAFE]', icon: <PenTool className="w-8 h-8" /> },
    ];

    const renderContent = () => {
        switch (id) {
            case 'memory': return <MemoryMatch />;
            case 'word': return <WordGuess />;
            case 'trivia': return <AITrivia />;
            case 'blog': return <AIBlog />;
            default: return (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 select-none">
                    {funItems.map(item => (
                        <div 
                          key={item.id} 
                          onClick={() => navigate(`/fun/${item.id}`)} 
                          className="p-6 premium-card cursor-pointer group flex items-center space-x-5 relative overflow-hidden"
                        >
                            <div className={`p-4 rounded-2xl bg-gradient-to-tr ${item.color} text-white shadow-lg shrink-0 transition-transform duration-300 group-hover:scale-105`}>
                                {item.icon}
                            </div>
                            <div>
                                <h3 className="text-xl font-extrabold text-[#1F2937] tracking-tight group-hover:text-[#0F766E] transition-colors">{item.title}</h3>
                                <p className="text-[#64748B] text-sm font-medium mt-1 leading-relaxed">{item.desc}</p>
                            </div>
                        </div>
                    ))}
                </div>
            );
        }
    };
    
    const currentItem = funItems.find(item => item.id === id);

    return (
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -15 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="container mx-auto p-4 max-w-5xl pb-12"
        >
             <button 
               onClick={() => navigate(id ? '/fun' : '/')} 
               className="mb-6 premium-btn-secondary py-3 px-6 text-sm font-extrabold flex items-center space-x-2 shadow-md"
             >
                 <span className="text-xl">&larr;</span>
                 <span>{id ? 'Back to Fun Zone' : 'Back to Home'}</span>
            </button>
            <h1 className="text-4xl font-extrabold text-center mb-6 text-transparent bg-clip-text bg-gradient-to-r from-[#0F766E] via-[#14B8A6] to-[#0F766E] drop-shadow-sm">{currentItem ? currentItem.title : t('funZone')}</h1>
            <div className="premium-card p-6 sm:p-10 shadow-[0_15px_35px_rgba(15,118,110,0.06)] min-h-[60vh] flex flex-col justify-center relative overflow-hidden">
                <div className="relative z-10">
                    {renderContent()}
                </div>
            </div>
        </motion.div>
    );
};

const MemoryMatch = () => {
    const symbolComponents: Record<string, React.ReactNode> = {
        Heart: <Heart className="w-8 h-8 text-rose-300" />,
        Star: <Star className="w-8 h-8 text-amber-300" />,
        Smile: <Smile className="w-8 h-8 text-teal-300" />,
        Sun: <Sun className="w-8 h-8 text-yellow-300" />,
        Moon: <Moon className="w-8 h-8 text-indigo-300" />,
        Zap: <Zap className="w-8 h-8 text-orange-300" />,
        Coffee: <Coffee className="w-8 h-8 text-amber-200" />,
        Music: <Music className="w-8 h-8 text-emerald-300" />
    };
    const symbolKeys = Object.keys(symbolComponents);
    const createShuffledCards = () => [...symbolKeys, ...symbolKeys]
        .sort(() => Math.random() - 0.5)
        .map((symbol, index) => ({ id: index, symbol, isFlipped: false, isMatched: false }));

    const [cards, setCards] = useState(createShuffledCards);
    const [flipped, setFlipped] = useState<number[]>([]);
    const [moves, setMoves] = useState(0);

    const handleCardClick = (index: number) => {
        if (flipped.length === 2 || cards[index].isFlipped || cards[index].isMatched) return;

        const newFlipped = [...flipped, index];
        setFlipped(newFlipped);
        
        const newCards = cards.map(c => c.id === index ? {...c, isFlipped: true} : c);
        setCards(newCards);

        if (newFlipped.length === 2) {
            setMoves(m => m + 1);
            const [firstIndex, secondIndex] = newFlipped;
            if (cards[firstIndex].symbol === cards[secondIndex].symbol) {
                setTimeout(() => {
                    setCards(prev => prev.map(c => c.symbol === cards[firstIndex].symbol ? {...c, isMatched: true} : c));
                    setFlipped([]);
                }, 500);
            } else {
                setTimeout(() => {
                    setCards(prev => prev.map(c => (c.id === firstIndex || c.id === secondIndex) ? {...c, isFlipped: false} : c));
                    setFlipped([]);
                }, 1200);
            }
        }
    };
    
    const isGameWon = cards.every(c => c.isMatched);

    return (
        <div className="text-center max-w-md mx-auto py-4">
            <p className="mb-6 text-slate-700 font-extrabold text-xl tracking-wide">
                Moves: <span className="text-[#0F766E] bg-[#EAF6F8] px-4 py-1.5 rounded-lg border border-[#D6E9EC]">{moves}</span>
            </p>
            <div className="grid grid-cols-4 gap-4 max-w-sm mx-auto">
                {cards.map((card, index) => (
                    <div 
                      key={index} 
                      onClick={() => handleCardClick(index)} 
                      className={`cursor-pointer aspect-square flex items-center justify-center rounded-2xl transition-all duration-300 transform active:scale-95 shadow-md ${
                        card.isFlipped || card.isMatched 
                          ? 'bg-gradient-to-tr from-[#0F766E] to-[#14B8A6] text-white scale-100 rotate-0 animate-gentle-fade-in' 
                          : 'bg-[#EAF6F8] hover:bg-[#CFFAFE] border-2 border-[#D6E9EC] text-transparent hover:scale-[1.03]'
                      }`}
                    >
                         {card.isFlipped || card.isMatched ? symbolComponents[card.symbol] : <HelpCircle className="w-6 h-6 text-[#0F766E]/40" />}
                    </div>
                ))}
            </div>
             {isGameWon && (
                <div className="mt-8 p-6 bg-emerald-50 border border-emerald-200 rounded-2xl animate-gentle-fade-in text-center">
                    <p className="text-2xl font-extrabold text-emerald-700 flex items-center justify-center gap-2">
                      <Sparkles className="w-7 h-7 text-emerald-600" /> You matched them all!
                    </p>
                    <button 
                      onClick={() => { setCards(createShuffledCards()); setMoves(0); }} 
                      className="mt-4 bg-[#0F766E] hover:bg-[#0D645E] text-white font-extrabold py-3 px-6 rounded-2xl shadow-md transition-all duration-300"
                    >
                      Play Again
                    </button>
                </div>
            )}
        </div>
    );
};

const WordGuess = () => {
    const words = ['REACT', 'TOUCH', 'GUIDE', 'PHONE', 'SENIOR', 'CLICK'];
    const [word, setWord] = useState(() => words[Math.floor(Math.random() * words.length)]);
    const [guesses, setGuesses] = useState<string[]>([]);
    const [currentGuess, setCurrentGuess] = useState('');

    const handleGuess = (e: React.FormEvent) => {
        e.preventDefault();
        if (currentGuess.length === word.length) {
            setGuesses([...guesses, currentGuess.toUpperCase()]);
            setCurrentGuess('');
        }
    };

    const isGameOver = guesses.length >= 6 || guesses[guesses.length -1] === word;
    
    const resetGame = () => {
        setWord(words[Math.floor(Math.random() * words.length)]);
        setGuesses([]);
        setCurrentGuess('');
    };

    return (
        <div className="text-center max-w-sm mx-auto py-4">
            <p className="mb-6 text-slate-300 font-medium text-base sm:text-lg">
              Guess the {word.length}-letter word. You have <span className="font-extrabold text-indigo-400">{6 - guesses.length}</span> guesses left.
            </p>
            <div className="space-y-3 mb-6">
                {[...Array(6)].map((_, i) => (
                    <div key={i} className="flex justify-center space-x-2">
                        {word.split('').map((_, j) => {
                            const letter = guesses[i]?.[j];
                            let bgColor = 'bg-slate-900/60 border-slate-700 text-slate-300';
                            if (letter) {
                                if (letter === word[j]) bgColor = 'bg-emerald-500/20 border-emerald-500/40 text-emerald-300';
                                else if (word.includes(letter)) bgColor = 'bg-amber-500/20 border-amber-500/40 text-amber-300';
                                else bgColor = 'bg-slate-800 border-slate-700 text-slate-500';
                            }
                            return (
                                <div key={j} className={`w-12 h-12 flex items-center justify-center text-2xl font-black rounded-xl border-2 ${bgColor}`}>
                                    {letter || ''}
                                </div>
                            );
                        })}
                    </div>
                ))}
            </div>
            {!isGameOver && (
                <form onSubmit={handleGuess} className="flex items-center space-x-3">
                    <input 
                      type="text" 
                      value={currentGuess} 
                      onChange={e => setCurrentGuess(e.target.value.toUpperCase())} 
                      maxLength={word.length} 
                      className="flex-grow p-3 bg-[#0F172A]/80 border-2 border-[#334155] rounded-[18px] text-2xl text-center text-white focus:outline-none focus:ring-2 focus:ring-[#6366F1] font-extrabold" 
                    />
                    <button 
                      type="submit" 
                      className="p-4 premium-btn-primary"
                    >
                      Guess
                    </button>
                </form>
            )}
            {isGameOver && (
                <div className="mt-6 p-6 bg-indigo-500/10 border border-indigo-500/20 rounded-[20px] animate-gentle-fade-in">
                     <p className="text-xl font-extrabold text-indigo-300 mb-3 flex items-center justify-center gap-2">
                       {guesses[guesses.length -1] === word ? (
                         <>
                           <Check className="w-6 h-6 text-emerald-400" />
                           <span>You got it!</span>
                         </>
                       ) : `The word was ${word}.`}
                     </p>
                     <button 
                       onClick={resetGame} 
                       className="premium-btn-primary px-6 py-3"
                     >
                       Play Again
                     </button>
                </div>
            )}
        </div>
    );
};

const AITrivia = () => {
    const { language } = useAppContext();
    const [trivia, setTrivia] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    const [selected, setSelected] = useState<string | null>(null);
    const [isCorrect, setIsCorrect] = useState<boolean | null>(null);

    const fetchTrivia = useCallback(async () => {
        setLoading(true);
        setSelected(null);
        setIsCorrect(null);
        try {
            const result = await generateAITrivia(language);
            setTrivia(JSON.parse(result));
        } catch (error) {
            console.error(error);
            setTrivia(null);
        } finally {
            setLoading(false);
        }
    }, [language]);

    useEffect(() => {
        fetchTrivia();
    }, [fetchTrivia]);
    
    const handleAnswer = (option: string) => {
        if (selected) return;
        setSelected(option);
        setIsCorrect(option === trivia.answer);
    };

    if (loading) {
        return (
          <div className="text-center p-12">
            <div className="inline-block w-8 h-8 border-4 border-[#0F766E] border-t-transparent rounded-full animate-spin mb-4"></div>
            <p className="text-lg font-extrabold text-[#64748B]">Loading your AI trivia question...</p>
          </div>
        );
    }

    if (!trivia) {
        return (
          <div className="text-center text-lg p-8 text-[#64748B]">
            Could not load trivia. <button onClick={fetchTrivia} className="text-[#0F766E] hover:underline font-bold">Try again</button>
          </div>
        );
    }
    
    return (
        <div className="text-center max-w-xl mx-auto py-4">
            <span className="text-xs bg-[#EAF6F8] text-[#0F766E] px-3.5 py-1.5 rounded-full border border-[#D6E9EC] font-extrabold tracking-wider uppercase">AI Trivia</span>
            <h2 className="text-2xl sm:text-3xl font-extrabold mb-8 text-[#1F2937] mt-4 leading-normal tracking-tight">{trivia.question}</h2>
            <div className="space-y-4">
                {trivia.options.map((option: string, index: number) => {
                    let buttonColor = 'bg-[#EAF6F8] border border-[#D6E9EC] text-[#1F2937] hover:bg-[#CFFAFE] hover:border-[#14B8A6]';
                    if (selected) {
                        if (option === trivia.answer) {
                            buttonColor = 'bg-emerald-50 border-emerald-300 text-green-700 font-extrabold';
                        } else if (option === selected) {
                            buttonColor = 'bg-red-50 border-red-300 text-[#E76F51] font-extrabold';
                        } else {
                            buttonColor = 'bg-gray-50 border-gray-100 text-gray-400 opacity-40';
                        }
                    }
                    return (
                        <button 
                            key={index} 
                            onClick={() => handleAnswer(option)}
                            disabled={!!selected}
                            className={`w-full p-4.5 text-left text-lg font-bold rounded-2xl border transition-all duration-300 flex items-center justify-between ${buttonColor}`}
                        >
                            <span>{option}</span>
                            {selected && option === trivia.answer && <Check className="w-5 h-5 text-emerald-500 font-extrabold shrink-0" />}
                            {selected && option === selected && option !== trivia.answer && <X className="w-5 h-5 text-rose-500 font-extrabold shrink-0" />}
                        </button>
                    )
                })}
            </div>
            {selected !== null && (
                 <div className="mt-8 p-6 bg-white border border-[#D6E9EC] rounded-[24px] animate-gentle-fade-in">
                    <p className={`text-xl font-black flex items-center justify-center gap-2 ${isCorrect ? 'text-emerald-500' : 'text-rose-500'}`}>
                        {isCorrect ? (
                          <>
                            <Check className="w-6 h-6 text-emerald-500" />
                            <span>Correct!</span>
                          </>
                        ) : (
                          <>
                            <X className="w-6 h-6 text-rose-500" />
                            <span>Not quite! The answer was {trivia.answer}.</span>
                          </>
                        )}
                    </p>
                    <button 
                      onClick={fetchTrivia} 
                      className="mt-4 premium-btn-primary px-6 py-3.5"
                    >
                      Next Question
                    </button>
                </div>
            )}
        </div>
    );
};

const AIBlog = () => {
    const { language } = useAppContext();
    const [topic, setTopic] = useState('');
    const [blogContent, setBlogContent] = useState('');
    const [loading, setLoading] = useState(false);
    
    const handleGenerate = async () => {
        if (!topic.trim()) return;
        setLoading(true);
        setBlogContent('');
        try {
            const content = await generateAIBlog(topic, language);
            setBlogContent(content);
        } catch (error) {
             setBlogContent("Sorry, I couldn't write about that topic. Please try another one.");
        } finally {
            setLoading(false);
        }
    };
    
    const renderMarkdown = (text: string) => {
        return text.split('\n').map((line, index) => {
            if (line.startsWith('# ')) {
                return <h2 key={index} className="text-2xl sm:text-3xl font-black mt-6 mb-3 text-[#1F2937] tracking-tight">{line.substring(2)}</h2>
            }
             if (line.startsWith('## ')) {
                return <h3 key={index} className="text-xl sm:text-2xl font-extrabold mt-5 mb-2 text-[#0F766E] tracking-tight">{line.substring(3)}</h3>
            }
            if (line.trim() === '') {
                return null;
            }
            return <p key={index} className="mb-4 text-[#64748B] font-medium leading-relaxed text-sm sm:text-base">{line}</p>
        });
    };

    return (
        <div className="max-w-2xl mx-auto py-2">
            <div className="flex flex-col sm:flex-row gap-3 mb-8">
                <input 
                    type="text" 
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    placeholder="What topic interests you?" 
                    className="flex-grow p-4 bg-white border-2 border-[#D6E9EC] rounded-[18px] focus:outline-none focus:ring-2 focus:ring-[#0F766E] text-[#1F2937] placeholder-slate-400 font-extrabold animate-gentle-fade-in" 
                />
                <button 
                    onClick={handleGenerate} 
                    disabled={loading || !topic.trim()}
                    className="premium-btn-primary px-6 py-4 text-base shrink-0"
                >
                    {loading ? 'Thinking...' : 'Generate Article'}
                </button>
            </div>

            {loading && (
              <div className="text-center p-12">
                <div className="inline-block w-8 h-8 border-4 border-[#0F766E] border-t-transparent rounded-full animate-spin mb-4"></div>
                <p className="text-lg font-extrabold text-[#64748B] animate-pulse">Writing a custom article for you...</p>
              </div>
            )}
            
            {blogContent && (
                <article className="prose prose-invert max-w-none p-6 sm:p-8 bg-[#EAF6F8]/40 border border-[#D6E9EC] rounded-[24px] shadow-inner text-[#1F2937]">
                    {renderMarkdown(blogContent)}
                </article>
            )}

            {!blogContent && !loading && (
                 <div className="text-center text-[#64748B] pt-8 max-w-md mx-auto">
                    <BookOpen className="w-10 h-10 mx-auto mb-3 text-[#0F766E]" />
                    <p className="text-base sm:text-lg font-medium leading-relaxed text-[#64748B]">
                      Enter any topic above, like <span className="text-[#0F766E] font-extrabold">"the solar system"</span> or <span className="text-[#14B8A6] font-extrabold">"how to make tea"</span>, and WiseBot will write a simple, friendly article for you!
                    </p>
                </div>
            )}
        </div>
    );
};

export default FunZonePage;

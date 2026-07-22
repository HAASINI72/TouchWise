
import React, { useEffect } from 'react';
import { TouchWiseLogo } from './TouchWiseLogo';

interface SplashProps {
  onFinished: () => void;
}

const Splash: React.FC<SplashProps> = ({ onFinished }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onFinished();
    }, 3500); // Display for 3.5 seconds

    return () => clearTimeout(timer);
  }, [onFinished]);

  return (
    <div className="relative flex flex-col items-center justify-center h-screen bg-gradient-to-b from-[#F5FBFC] to-[#EAF6F8] text-[#1F2937] overflow-hidden">
      {/* Calming Glowing Ambient Background Lights */}
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] rounded-full bg-[#7DD3C7]/15 blur-[100px] pointer-events-none"></div>
      <div className="absolute bottom-1/4 right-1/4 translate-x-1/2 translate-y-1/2 w-[400px] h-[400px] rounded-full bg-[#14B8A6]/10 blur-[120px] pointer-events-none"></div>

      <div className="relative z-10 text-center px-6">
        {/* modern emblem container matching background */}
        <div className="mb-8 mx-auto w-24 h-24 rounded-[28px] bg-white/80 dark:bg-slate-800/80 backdrop-blur-md flex items-center justify-center shadow-[0_10px_30px_rgba(15,118,110,0.15)] border border-[#7DD3C7]/40 dark:border-teal-700/50 animate-gentle-fade-in text-[#0F766E] dark:text-[#2DD4BF]">
          <TouchWiseLogo className="w-14 h-14" />
        </div>
        
        <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-[#0F766E] via-[#14B8A6] to-[#0F766E] drop-shadow-sm">
          TouchWise
        </h1>
        
        <p className="mt-4 text-lg md:text-xl font-medium tracking-wide text-[#64748B] max-w-md mx-auto">
          Inspiring Confidence in Every Click!
        </p>
        
        {/* Premium subtle loader bar */}
        <div className="mt-12 w-48 h-1 bg-[#D6E9EC] rounded-full mx-auto overflow-hidden relative border border-[#D6E9EC]/50">
          <div className="absolute top-0 left-0 h-full bg-gradient-to-r from-[#0F766E] to-[#14B8A6] rounded-full w-full origin-left transform scale-x-0 transition-transform duration-[3000ms] ease-out animate-[pulse_1.5s_infinite]" style={{ animationDuration: '3.5s', animationIterationCount: 'infinite' }}></div>
        </div>
      </div>
    </div>
  );
};

export default Splash;
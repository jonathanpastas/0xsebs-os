"use client";
import { Terminal, ChevronRight,Target } from "lucide-react";

import { useLanguage } from "@/context/LanguageContext";
import { dictionaries } from "@/data/dictionaries";

export default function ProfileView({ onEnterTerminal, imageUrl }) {
 
  const { language } = useLanguage();
  const t = dictionaries[language].ui;

  return (
    <div className="w-full max-w-5xl bg-black/40 backdrop-blur-sm border border-gray-700/50 rounded-2xl p-6 md:p-12 shadow-[0_0_50px_rgba(0,0,0,0.5)] animate-in zoom-in-95 duration-500 animate-profile-enter">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center">
        
   
        <div className="flex justify-center md:justify-end order-1 md:order-1">
          <div className="relative group">
            <div className="absolute inset-0 bg-blue-500 rounded-full blur opacity-20 group-hover:opacity-40 transition-opacity duration-500"></div>
            <div className="relative w-48 h-48 md:w-64 md:h-64 rounded-full overflow-hidden border-4 border-gray-800 shadow-2xl">
               <img src={imageUrl} alt="Profile" className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"/>
            </div>
           
            <div className="absolute bottom-2 right-2 bg-black border border-green-500 text-green-500 text-xs px-3 py-1 rounded-full font-bold flex items-center gap-1 shadow-lg">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              {t.badge}
            </div>
          </div>
        </div>

    
        <div className="text-center md:text-left order-2 md:order-2 space-y-6">
          <div className="space-y-2">
            <h2 className="text-blue-500 text-sm font-bold tracking-[0.2em] uppercase">System Identity</h2>
            <h1 className="text-4xl md:text-3xl font-black text-white leading-tight">
              {t.greeting} <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-green-400">0xSebs</span>
            </h1>
            <h3 className="text-4xl md:text-4xl font-black text-white leading-tight">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-green-400">Jonathan Sebastian Pastas</span>
            </h3>
          </div>
          
         
          <p className="text-gray-400 text-sm md:text-lg leading-relaxed max-w-md mx-auto md:mx-0 border-l-2 border-gray-700 pl-4">
            {t.role}
          </p>

         
      
        <div className="mt-8 pt-6 border-t border-slate-800/50">
            <div className="flex items-center gap-2 mb-4">
              <Target size={16} className="text-red-500 animate-pulse" />
              <h3 className="text-xs font-bold text-red-400 tracking-widest uppercase">
            
                {t.thmStats}
              </h3>
            </div>
            
            <div className="flex flex-col items-center md:items-start space-y-3">
            
              <p className="text-gray-500 text-xs italic border-l-2 border-red-900/30 pl-3">
            
                {t.thmDirectNote}
              </p>

           
              <a 
                href="https://tryhackme.com/p/0xSebs" 
                target="_blank" 
                rel="noopener noreferrer"
                className="group relative inline-flex items-center gap-3 px-6 py-3 bg-red-950/20 hover:bg-red-950/40 border border-red-900 hover:border-red-500 text-red-300 rounded-lg transition-all duration-300 hover:shadow-[0_0_25px_rgba(185,28,28,0.3)] transform hover:-translate-y-0.5"
              >
                <span className="absolute inset-0 rounded-lg bg-red-600 opacity-0 group-hover:opacity-10 blur-xl transition-opacity"></span>
                
                <Target size={20} className="text-red-500 group-hover:scale-110 transition-transform" />
                
                <span className="font-bold tracking-wide text-sm md:text-base">
              
                  {t.thmViewProfile}
                </span>
                
          
                <svg 
                  className="w-4 h-4 text-red-600 group-hover:translate-x-1 transition-transform" 
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </a>
            </div>
          </div>

          
          <div className="pt-4 flex justify-center md:justify-start">
           
            <button onClick={onEnterTerminal} className="group relative px-8 py-3 bg-blue-600/10 hover:bg-blue-600/20 border border-blue-500 text-blue-400 font-bold tracking-widest uppercase rounded flex items-center gap-3 transition-all hover:shadow-[0_0_20px_rgba(37,99,235,0.3)] hover:scale-105 active:scale-95">
              <Terminal size={18} /> {t.btnEnter} <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform"/>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
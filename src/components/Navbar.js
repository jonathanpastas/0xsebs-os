"use client";
import { Github, Linkedin, Terminal, Power, BookOpen, Globe,Target } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export default function Navbar({ sysStats }) {

  const { language, toggleLanguage } = useLanguage();

  return (
    <header className="relative z-10 w-full h-14 bg-black/60 border-b border-gray-700/50 flex items-center justify-between px-4 md:px-6 backdrop-blur-md">
      <div className="flex items-center gap-2 md:gap-3">
        <div className="bg-blue-600 p-1 rounded-full">
          <Terminal size={14} className="text-white md:w-4 md:h-4"/>
        </div>
        <span className="font-bold text-gray-200 tracking-wider text-xs md:text-base">
          0xSebs.OS
        </span>
      </div>
      
      <div className="flex items-center gap-2 md:gap-4 text-gray-400 font-mono text-[10px] md:text-xs">
          <div className={`flex items-center gap-1 transition-colors duration-500 ${sysStats.cpu > 40 ? 'text-red-400 font-bold animate-pulse' : 'text-gray-400'}`}>
            <span className="hidden md:inline">CPU:</span>
            <span>{sysStats.cpu}%</span>
          </div>
          <div className="flex items-center gap-1 transition-all duration-500">
            <span className="hidden md:inline">RAM:</span>
            <span>{sysStats.mem}GB</span>
            <span className="text-gray-600 hidden md:inline">/ {sysStats.totalMem}GB</span>
          </div>
          <div className="h-4 w-px bg-gray-600 hidden md:block"></div>
          
          <div className="flex items-center gap-2 md:gap-3">
            
          
            <button 
              onClick={toggleLanguage}
              className="flex items-center gap-1 text-blue-400 hover:text-white transition-colors font-bold mr-1 md:mr-2"
              title={language === 'es' ? "Cambiar a Inglés" : "Switch to Spanish"}
            >
              <Globe size={16} className="md:w-[18px] md:h-[18px]" />
              <span>{language === 'es' ? 'EN' : 'ES'}</span>
            </button>
           

            <a href="https://github.com/jonathanpastas" className="hover:text-white transition-colors" target="_blank"><Github size={16} className="md:w-[18px] md:h-[18px]" /></a>
            <a href="https://www.linkedin.com/in/jonathan-sebastian-pastas-49837913b/" className="hover:text-blue-400 transition-colors" target="_blank"><Linkedin size={16} className="md:w-[18px] md:h-[18px]" /></a>
            <a href="https://medium.com/@sebasdev14" target="_blank" rel="noopener noreferrer" className="hover:text-green-400 transition-colors" title="Artículos y Write-ups">
              <BookOpen size={16} className="md:w-[18px] md:h-[18px]" />
            </a>
            
            <a 
              href="https://tryhackme.com/p/jtsebs?tab=completed-rooms" 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-3 py-1 bg-red-950/20 border border-red-900/50 rounded-full group hover:border-red-500 transition-all duration-300 shadow-[0_0_10px_rgba(153,27,27,0.1)] hover:shadow-[0_0_15px_rgba(220,38,38,0.2)]"
            >
             
              <Target size={14} className="text-red-500 group-hover:scale-110 transition-transform" />
              
              <span className="text-[10px] font-black tracking-tighter text-red-400 uppercase hidden sm:block">
                THM RANK
              </span>

             
              <div className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-red-600"></span>
              </div>
            </a>
            <Power size={16} className="hover:text-red-500 cursor-pointer md:w-[18px] md:h-[18px]" onClick={() => window.location.reload()} />
          </div>
      </div>
    </header>
  );
}
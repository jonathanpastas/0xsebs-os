"use client";
import { useLanguage } from "@/context/LanguageContext";
import { Terminal } from "lucide-react";

export default function LanguageSelector({ onSelect }) {
  const { setLanguage } = useLanguage();

  const handleLanguageChoice = (lang) => {
    setLanguage(lang);
    onSelect(); 
  };

  return (
    <div className="w-full max-w-2xl bg-black/60 backdrop-blur-sm border border-gray-700/50 rounded-lg p-8 md:p-12 shadow-[0_0_30px_rgba(0,0,0,0.8)] animate-in zoom-in-95 duration-700 flex flex-col items-center text-center">
      <Terminal size={48} className="text-blue-500 mb-6 animate-pulse" />
      <h2 className="text-xl md:text-2xl font-bold text-gray-200 mb-2 tracking-[0.2em] uppercase">
        System Initialized / Sistema Inicializado
      </h2>
      <p className="text-gray-500 text-sm md:text-base mb-10 font-mono">
        Please select your interface language / Por favor seleccione el idioma
      </p>
      <div className="flex flex-col md:flex-row gap-6 w-full justify-center">
        <button onClick={() => handleLanguageChoice("es")} className="group relative px-8 py-4 bg-green-900/10 hover:bg-green-600/20 border border-green-500/50 hover:border-green-400 text-green-400 font-bold tracking-widest uppercase rounded transition-all hover:scale-105">
          [ ES ] Español
        </button>
        <button onClick={() => handleLanguageChoice("en")} className="group relative px-8 py-4 bg-blue-900/10 hover:bg-blue-600/20 border border-blue-500/50 hover:border-blue-400 text-blue-400 font-bold tracking-widest uppercase rounded transition-all hover:scale-105">
          [ EN ] English
        </button>
      </div>
    </div>
  );
}
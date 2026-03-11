"use client";
import { useRef, useEffect } from "react";
import { Terminal, Download, LogOut } from "lucide-react";
import Typewriter from "./Typewriter";
import { useLanguage } from "@/context/LanguageContext";
import { dictionaries } from "@/data/dictionaries";

export default function TerminalView({ 
  history, 
  input, 
  setInput, 
  handleKeyDown, 
  isBooting, 
  onClose, 
  cvLink 
}) {
  const inputRef = useRef(null);
  const bottomRef = useRef(null);
  const scrollContainerRef = useRef(null);
  const lastCommandRef = useRef(null);


  const { language } = useLanguage();
  const t = dictionaries[language].ui;

  useEffect(() => {
    if (lastCommandRef.current) {
      setTimeout(() => {
        lastCommandRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 50);
    } else if (bottomRef.current) {
      bottomRef.current.scrollIntoView({ behavior: "smooth", block: "end" });
    }
  }, [history]);
  
  useEffect(() => {
    if (!isBooting) inputRef.current?.focus();
  }, [isBooting, history]);

  return (
    <div className="w-full max-w-4xl h-[75vh] flex flex-col rounded-lg overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.5)] border border-gray-700 animate-in fade-in slide-in-from-bottom-4 duration-700"
         onClick={() => !isBooting && inputRef.current?.focus()}>
      
  
      <div className="bg-[#1f2937] border-b border-gray-800 p-2 flex items-center justify-between select-none">
          <div className="text-gray-400 text-xs ml-3 font-semibold flex items-center gap-2">
             <Terminal size={12} /> root@0xSebs: ~
          </div>
          <div className="flex items-center gap-4 mr-2">
            <a href={cvLink} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 px-2 py-0.5 rounded hover:bg-white/10 text-gray-400 hover:text-green-400 transition-all cursor-pointer group">
              <Download size={14} className="group-hover:scale-110 transition-transform"/>
           
              <span className="text-[10px] font-bold tracking-wide hidden md:block">{t.cv}</span>
            </a>
            <button onClick={onClose} className="flex items-center gap-1.5 px-2 py-0.5 rounded hover:bg-white/10 text-gray-400 hover:text-blue-400 transition-all cursor-pointer group">
              <LogOut size={14} className="group-hover:scale-110 transition-transform"/>
             
              <span className="text-[10px] font-bold tracking-wide hidden md:block">{t.exit}</span>
            </button>
            <div className="w-px h-3 bg-gray-600 opacity-50"></div>
            <div className="flex gap-2 group">
              <div className="w-3 h-3 rounded-full bg-gray-600"></div>
              <div className="w-3 h-3 rounded-full bg-gray-600"></div>
              <div onClick={onClose} className="w-3 h-3 rounded-full bg-red-500 hover:bg-red-400 cursor-pointer shadow-sm"></div>
            </div>
          </div>
      </div>

 
      <div className="flex-1 bg-gradient-to-br from-[#0f172a] via-[#020617] to-black p-3 md:p-6 overflow-y-auto scrollbar-thin scrollbar-thumb-gray-700 scrollbar-track-transparent">
          <div ref={scrollContainerRef} className="space-y-3 w-full">
             {history.map((entry, i) => (
               <div 
                 key={i} 
                 className="w-full" 
                 ref={entry.type === "command" ? lastCommandRef : null}
               >
                 {entry.type === "command" && (
                   <div className="flex flex-wrap items-center mt-4 mb-1 gap-x-2 pt-2">
                     <div className="flex items-center text-sm md:text-base font-bold whitespace-nowrap">
                       <span className="text-blue-400">┌──(</span><span className="text-red-500">root💀0xSebs</span><span className="text-blue-400">)-[</span><span className="text-white">~</span><span className="text-blue-400">]</span>
                     </div>
                     <div className="flex items-center text-sm md:text-base font-bold">
                        <span className="text-blue-400 mr-2">└─#</span><span className="text-white break-all">{entry.content}</span>
                     </div>
                   </div>
                 )}
                 
                 {entry.type === "ascii" && (
                   <pre className={`text-[8px] md:text-xs font-bold leading-tight my-4 opacity-90 ${entry.color} overflow-x-hidden`}>{entry.content}</pre>
                 )}
                 
                 {(entry.type === "output" || entry.type === "error") && (
                   <div className={`w-full text-sm md:text-base leading-relaxed break-words whitespace-pre-wrap ${entry.type === 'error' ? 'text-red-400' : (entry.color || 'text-gray-300')}`}>
                     {entry.content.map((line, idx) => (
                       <div key={idx} className="mb-1 w-full">
                         {entry.animate ? <Typewriter text={line} speed={3} /> : line}
                       </div>
                     ))}
                   </div>
                 )}
               </div>
             ))}
             <div ref={bottomRef} className="h-4" />
          </div>
      </div>

  
      <div className="bg-[#020617] p-3 flex flex-col justify-center border-t border-gray-800">
          {!isBooting && (
            <div className="w-full">
              <div className="flex items-center text-sm md:text-base font-bold mb-1">
                 <span className="text-blue-400 mr-0.5">┌──(</span><span className="text-red-500 mr-0.5">root💀0xSebs</span><span className="text-blue-400 mr-0.5">)-[</span><span className="text-white mr-0.5">~</span><span className="text-blue-400 mr-2">]</span>
              </div>
              <div className="flex items-center text-sm md:text-base w-full">
                 <span className="text-blue-400 font-bold mr-2">└─#</span>
                 <input ref={inputRef} type="text" value={input} onChange={(e) => setInput(e.target.value)} onKeyDown={handleKeyDown} className="flex-1 bg-transparent outline-none text-green-400 font-bold placeholder-gray-700 min-w-0" autoFocus spellCheck="false" autoComplete="off"/>
                 <span className="w-2 h-5 bg-gray-400 animate-pulse block ml-1"></span>
              </div>
            </div>
          )}
      </div>
    </div>
  );
}
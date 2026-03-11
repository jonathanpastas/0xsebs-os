"use client";

import { useState, useEffect } from "react";
import BootScreen from "@/components/BootScreen";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProfileView from "@/components/ProfileView";
import TerminalView from "@/components/TerminalView";
import LanguageSelector from "@/components/LanguageSelector";
import { useSystemStats } from "@/hooks/useSystemStats";

// Cambiamos la importación para usar el diccionario bilingüe
import { useLanguage } from "@/context/LanguageContext";
import { ASCII_ARTS, dictionaries } from "@/data/dictionaries";

export default function Home() {
  const { language } = useLanguage();
  const CONFIG = {
    CV_LINK: language === 'es' 
    ? "https://drive.google.com/file/d/1D-U-T9kA_AFKcUx23AoNXu1R8why-Df-/view?usp=sharing" 
    : "https://drive.google.com/file/d/1HhPX6MelDqFb7aCSaXo9ROy4Xkljllzm/view?usp=sharing",
    PROFILE_IMG: "/img/prof.jpg"
  };

  // 1. Extraemos el idioma actual
  //const { language } = useLanguage();
  const tTerm = dictionaries[language].terminal;

  // 2. Construimos los comandos dinámicamente según el idioma
  const comandos = {
    help: { lines: tTerm.helpLines },
    hashdump: { 
      color: "text-yellow-500", 
      lines: tTerm.hashLines || [
        "READING /etc/shadow...",
        "root:$6$S.L0xSebs$Y8kP9... [HASH FOUND]"
      ] 
    },
    whoami: { color: "text-emerald-400", lines: tTerm.whoamiLines },
    education: { color: "text-green-300", lines: tTerm.educationLines },
    projects: { color: "text-teal-300", lines: tTerm.projectsLines },
    contact: { color: "text-green-400", lines: tTerm.contactLines },
    writeups: { color: "text-teal-300", lines: tTerm.writeupsLines },
    cv: {
      color: "text-gray-200",
      lines: [
        language === 'es' ? "Curriculum Vitae Creado [OK]" : "Resume Generated [OK]",
        "-------------------------------",
        "",
        ...tTerm.whoamiLines,
        "",
        ...tTerm.educationLines,
        "",
        ...tTerm.projectsLines,
        "",
        ...tTerm.writeupsLines,
        "",
        ...tTerm.contactLines,
        ""
      ]
    },
      nmap: { 
      color: "text-blue-400", 
      lines: tTerm.nmapLines 
    },
    
    sudo: { 
      color: "text-red-500", 
      lines: language === 'es' 
        ? ["Acceso denegado: El usuario no está en el archivo sudoers. Este incidente será reportado."] 
        : ["Access denied: User is not in the sudoers file. This incident will be reported."]
    },

    // El "Easter Egg" oculto (no lo pongas en el comando help)
    exploit: {
      color: "text-yellow-500",
      lines: tTerm.secretLines
    },
    thm: {
    color: "text-red-500",
    lines: language === 'es' 
      ? [
          "CONSULTANDO EN  TRYHACKME...",
          "Usuario: jtsebs",
          "Rango: [Top 5% - 103451] ",
          "Insignias: Blue,Mr.Robot,Networking Nerd,Webbed,World Wide Web,etc.",
          "Perfil: https://tryhackme.com/p/jtsebs"
        ]
      : [
          "QUERYING TRYHACKME ...",
          "User: jtsebs",
          "Rank: [Top 5% - 103451]",
          "Badges: Blue,Mr.Robot,Networking Nerd,Webbed,World Wide Web,etc.",
          "Profile: https://tryhackme.com/p/jtsebs"
        ]
  }
  };

  const [viewState, setViewState] = useState("boot"); 
  const [input, setInput] = useState("");
  const [history, setHistory] = useState([]);
  const [isBooting, setIsBooting] = useState(true);
  
  const sysStats = useSystemStats();

  // --- LÓGICA DE COMANDOS (Tu lógica original intacta) ---
  const handleKeyDown = (e) => {
    if (e.key === "Tab") {
        e.preventDefault();
        const matchingCmd = Object.keys(comandos).find(cmd => cmd.startsWith(input));
        if (matchingCmd) setInput(matchingCmd);
        return;
    }
    if (e.key === "Enter" && !isBooting) {
      const cmd = input.trim().toLowerCase();
      
      if (cmd === "exit") {
          setViewState("profile");
          setInput("");
          return;
      }
      if (cmd === "clear") { setHistory([]); setInput(""); return; }

      let newLines = [{ type: "command", content: cmd }];
      if (comandos[cmd]) {
        newLines.push({ type: "output", content: comandos[cmd].lines, animate: true, color: comandos[cmd].color });
      } else if (cmd !== "") {
        const errorMsg = language === 'es' ? `bash: ${cmd}: orden no encontrada` : `bash: ${cmd}: command not found`;
        newLines.push({ type: "error", content: [errorMsg], animate: true });
      }

      if (cmd === "sudo su") {
          let newLines = [
              { type: "command", content: cmd },
              { type: "output", content: ["[sudo] password for root: **********"], color: "text-white" },
              { type: "error", content: ["Segmentation fault (core dumped)"], animate: true }
          ];
          setHistory(prev => [...prev, ...newLines]);
          setInput("");
          return;
      }
      setHistory(prev => [...prev, ...newLines]);
      setInput("");
    }
  };

  // --- SECUENCIA DE INICIO BILINGÜE ---
  useEffect(() => {
    if (viewState !== "terminal" || history.length > 0) return;

    const bootSequence = [
      { type: "ascii", content: ASCII_ARTS.logo, color: "text-blue-500", delay: 600 },
      { text: "0xSebs OS [Version 2026.1]", delay: 100 },
      { text: language === 'es' ? "Cargando Terminal..." : "Loading Terminal...", delay: 300 },
      { text: language === 'es' ? "Escriba 'help' para listar los comandos o 'cv' para desplegar toda la información" : "Type 'help' to list commands or 'cv' to display all info", delay: 900 },
    ];

    bootSequence.forEach((step, index) => {
      setTimeout(() => {
        setHistory(prev => {
          const newLine = step.type === 'ascii' 
            ? { type: "ascii", content: step.content, color: step.color }
            : { type: "output", content: [step.text], color: "text-gray-400" };
          return [...prev, newLine];
        });
        if (index === bootSequence.length - 1) setIsBooting(false);
      }, step.delay);
    });
  }, [viewState, language]);

  // --- RENDERIZADO CONDICIONAL ---
  if (viewState === "boot") {
    return <BootScreen onComplete={() => setViewState("language")} />;
  }

  return (
    <div className="min-h-screen flex flex-col font-mono animate-fade-in relative overflow-hidden text-gray-200">
      <div className="absolute inset-0 z-0 bg-[#020617]"></div>
      <div className="absolute inset-0 z-0 opacity-[0.08]" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%2394a3b8' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")` }}></div>
      <div className="absolute inset-0 z-0 bg-[radial-gradient(circle_at_center,transparent_10%,#000000_100%)]"></div>

      <Navbar sysStats={sysStats} />

      <main className="relative z-10 flex-1 flex items-center justify-center p-4 md:p-8">
        {viewState === "language" && (
          <LanguageSelector onSelect={() => setViewState("profile")} />
        )}
        {viewState === "profile" && (
          <ProfileView 
            onEnterTerminal={() => setViewState("terminal")} 
            imageUrl={CONFIG.PROFILE_IMG}
          />
        )}
        {viewState === "terminal" && (
          <TerminalView 
            history={history}
            input={input}
            setInput={setInput}
            handleKeyDown={handleKeyDown}
            isBooting={isBooting}
            onClose={() => setViewState("profile")}
            cvLink={CONFIG.CV_LINK}
          />
        )}
      </main>

      <Footer />
    </div>
  );
}
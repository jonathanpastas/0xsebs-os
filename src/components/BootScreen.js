"use client";

import { useState, useEffect } from "react";
import { Shield, Cpu, HardDrive, Lock, Wifi } from "lucide-react";

export default function BootScreen({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [log, setLog] = useState("Initializing Kernel...");

  const systemLogs = [
    "Loading 0xSebs OS Modules...",
    "Mounting /dev/sda1...",
    "Starting Network Manager...",
    "Applying Green Hat Patches...",
    "Decrypting Root Partition...",
    "Starting GUI..."
  ];

  useEffect(() => {
    const totalDuration = 2500;
    const intervalTime = 50;
    const steps = totalDuration / intervalTime;
    let currentStep = 0;

    const timer = setInterval(() => {
      currentStep++;
      const newProgress = Math.min(100, Math.floor((currentStep / steps) * 100));
      setProgress(newProgress);

      if (newProgress % 15 === 0 && newProgress < 90) {
        setLog(systemLogs[Math.floor(Math.random() * systemLogs.length)]);
      }

      if (currentStep >= steps) {
        clearInterval(timer);
        setTimeout(onComplete, 200);
      }
    }, intervalTime);

    return () => clearInterval(timer);
    
  }, []); 

  const barLength = 30;
  const filledLength = Math.floor((progress / 100) * barLength);
  const barString = "█".repeat(filledLength) + "░".repeat(barLength - filledLength);

  return (
    <div className="fixed inset-0 bg-black z-50 flex flex-col items-center justify-center font-mono text-green-500 select-none p-4">
      <div className="mb-8 animate-pulse">
        <Shield size={64} />
      </div>

      <div className="w-full max-w-md text-xs md:text-sm mb-2 flex justify-between text-green-400">
        <span>{log}</span>
        <span>{progress}%</span>
      </div>

      <div className="text-sm md:text-xl tracking-widest text-green-600 whitespace-pre">
        [{barString}]
      </div>

      <div className="mt-8 text-[10px] text-green-800/70 grid grid-cols-2 gap-x-8 gap-y-2">
        <span className="flex items-center gap-2"><Cpu size={10}/> 0xSebs OS KERNEL: LOADED</span>
        <span className="flex items-center gap-2"><HardDrive size={10}/> MEM: OK</span>
        <span className="flex items-center gap-2"><Lock size={10}/> ENCRYPTION: AES-256</span>
      </div>
    </div>
  );
}
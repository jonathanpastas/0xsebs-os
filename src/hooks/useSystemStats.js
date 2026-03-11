"use client";
import { useState, useEffect } from "react";

export function useSystemStats() {
  const [sysStats, setSysStats] = useState({ cpu: 10, mem: 2.4, totalMem: 8 });

  useEffect(() => {
    const realMem = typeof navigator !== 'undefined' && navigator.deviceMemory 
      ? navigator.deviceMemory 
      : 8;

    const interval = setInterval(() => {
      setSysStats(prev => {
        const load = Math.random() > 0.8 ? 20 : 5;
        const newCpu = Math.floor(Math.random() * load) + 10; 
        const baseMem = realMem * 0.3; 
        const jitter = Math.random() * 0.5;
        const newMem = (baseMem + jitter).toFixed(1);

        return { cpu: newCpu, mem: newMem, totalMem: realMem };
      });
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  return sysStats;
}
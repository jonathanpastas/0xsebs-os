"use client";

import { useState, useEffect, useRef } from "react";

export default function Typewriter({ text, speed = 10, onTyping }) {
  const [displayedText, setDisplayedText] = useState("");
  const onTypingRef = useRef(onTyping);

  useEffect(() => {
    onTypingRef.current = onTyping;
  }, [onTyping]);

  useEffect(() => {

    setDisplayedText(""); 
    
    let i = 0;
    
    const timer = setInterval(() => {
     
      if (i < text.length) {
       
        setDisplayedText(text.substring(0, i + 1));
        
        if (onTypingRef.current) onTypingRef.current();
        i++;
      } else {
        clearInterval(timer);
      }
    }, speed);

    return () => clearInterval(timer);
  }, [text, speed]);

  return <span>{displayedText}</span>;
}
'use client';

import { useState, useEffect } from 'react';

interface TerminalTextProps {
  text: string;
  delay?: number;
  speed?: number;
  className?: string;
  showCursor?: boolean;
}

export default function TerminalText({
  text,
  delay = 0,
  speed = 50,
  className = '',
  showCursor = true
}: TerminalTextProps) {
  const [displayedText, setDisplayedText] = useState('');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isTypingComplete, setIsTypingComplete] = useState(false);

  useEffect(() => {
    if (currentIndex === 0) {
      const delayTimeout = setTimeout(() => {
        setCurrentIndex(1);
      }, delay);
      return () => clearTimeout(delayTimeout);
    }

    if (currentIndex > 0 && currentIndex <= text.length) {
      const timeout = setTimeout(() => {
        setDisplayedText(text.slice(0, currentIndex));
        setCurrentIndex(currentIndex + 1);
      }, speed);

      return () => clearTimeout(timeout);
    } else if (currentIndex > text.length) {
      setIsTypingComplete(true);
    }
  }, [currentIndex, delay, speed, text]);

  return (
    <span className={className}>
      {displayedText}
      {showCursor && !isTypingComplete && (
        <span className="terminal-cursor"></span>
      )}
    </span>
  );
}

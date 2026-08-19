import { useEffect, useState } from 'react';
import confetti from 'canvas-confetti';

const KONAMI_CODE = [
  'ArrowUp',
  'ArrowUp',
  'ArrowDown',
  'ArrowDown',
  'ArrowLeft',
  'ArrowRight',
  'ArrowLeft',
  'ArrowRight',
  'b',
  'a'
];

export function useKonamiCode() {
  const [activated, setActivated] = useState(false);

  useEffect(() => {
    let inputSequence = [];

    const handleKeyDown = (event) => {
      const key = event.key;
      inputSequence.push(key);
      
      // Keep input sequence the same length as the Konami Code
      if (inputSequence.length > KONAMI_CODE.length) {
        inputSequence.shift();
      }

      // Check match
      const isMatch = KONAMI_CODE.every((val, index) => {
        if (val.toLowerCase() === 'b' || val.toLowerCase() === 'a') {
          return val.toLowerCase() === inputSequence[index]?.toLowerCase();
        }
        return val === inputSequence[index];
      });

      if (isMatch) {
        setActivated(true);
        triggerConfetti();
        inputSequence = [];
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const triggerConfetti = () => {
    const duration = 3 * 1000;
    const end = Date.now() + duration;

    (function frame() {
      confetti({
        particleCount: 5,
        angle: 60,
        spread: 55,
        origin: { x: 0, y: 0.8 },
        colors: ['#6366f1', '#a855f7', '#ec4899']
      });
      confetti({
        particleCount: 5,
        angle: 120,
        spread: 55,
        origin: { x: 1, y: 0.8 },
        colors: ['#6366f1', '#a855f7', '#ec4899']
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    }());
  };

  return { activated, setActivated };
}

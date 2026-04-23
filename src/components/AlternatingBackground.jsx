import React, { useState, useEffect } from 'react';
import { Meteors } from './Meteors';
import { CyberBackground } from './CyberBackground';
import { cn } from '../lib/utils';

export function AlternatingBackground({ className }) {
  const [activeBg, setActiveBg] = useState('meteors');

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveBg((prev) => (prev === 'meteors' ? 'cyber' : 'meteors'));
    }, 15000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className={cn("absolute inset-0 overflow-hidden bg-bg-primary", className)}>
      <div 
        className={cn(
          "absolute inset-0 transition-opacity duration-1000 ease-in-out",
          activeBg === 'meteors' ? "opacity-100 z-10" : "opacity-0 z-0 pointer-events-none"
        )}
      >
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-emerald-950/40 via-bg-primary to-bg-primary" />
        <Meteors number={30} />
      </div>

      <div 
        className={cn(
          "absolute inset-0 transition-opacity duration-1000 ease-in-out",
          activeBg === 'cyber' ? "opacity-100 z-10" : "opacity-0 z-0 pointer-events-none"
        )}
      >
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-emerald-950/20 via-bg-primary to-bg-primary" />
        <CyberBackground particleCount={800} />
      </div>
    </div>
  );
}

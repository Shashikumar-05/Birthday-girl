import React, { useState, useEffect } from 'react';
import { calculateBirthdayCountdown } from '../utils/dateUtils';
import type { CountdownResult } from '../utils/dateUtils';
import type { ThemeMode } from '../types';
import { SunflowerIcon } from './SunflowerIcon';
import { Sparkles, Gift, Calendar, Heart } from 'lucide-react';

interface BirthdayCountdownProps {
  birthdayDate: string;
  girlfriendName: string;
  theme?: ThemeMode;
}

export const BirthdayCountdown: React.FC<BirthdayCountdownProps> = ({
  birthdayDate,
  girlfriendName,
  theme = 'sunflower',
}) => {
  const [countdown, setCountdown] = useState<CountdownResult>(() =>
    calculateBirthdayCountdown(birthdayDate)
  );

  const [prevDate, setPrevDate] = useState(birthdayDate);
  if (birthdayDate !== prevDate) {
    setPrevDate(birthdayDate);
    setCountdown(calculateBirthdayCountdown(birthdayDate));
  }

  const isSunflower = theme === 'sunflower';

  useEffect(() => {
    const interval = setInterval(() => {
      setCountdown(calculateBirthdayCountdown(birthdayDate));
    }, 1000);

    return () => clearInterval(interval);
  }, [birthdayDate]);

  if (!countdown.isValid) {
    return (
      <div className="py-8 max-w-xl mx-auto px-4 text-center">
        <div className="glass-card rounded-2xl p-6 border border-champagne/20">
          <div className="flex items-center justify-center gap-2 text-champagne mb-2">
            <Calendar className="w-5 h-5" />
            <span className="font-cinzel text-xs tracking-widest uppercase">Birthday Countdown</span>
          </div>
          <p className="font-serif text-lg text-ivory/80">
            Set her birthday date in the Personalize menu to begin the live countdown.
          </p>
        </div>
      </div>
    );
  }

  // Celebration state when today is her birthday!
  if (countdown.isToday) {
    return (
      <div className="py-8 max-w-2xl mx-auto px-4">
        <div className="glass-card rounded-3xl p-8 text-center border-champagne/40 bg-gradient-to-b from-burgundy/40 via-midnight-card to-midnight relative overflow-hidden shadow-2xl shadow-champagne/10">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-champagne/20 border border-champagne/40 text-champagne-light text-xs font-cinzel tracking-widest mb-4 animate-pulse">
            {isSunflower ? <SunflowerIcon className="w-4 h-4" /> : <Sparkles className="w-4 h-4 text-champagne" />}
            TODAY IS THE DAY!
            {isSunflower ? <SunflowerIcon className="w-4 h-4" /> : <Sparkles className="w-4 h-4 text-champagne" />}
          </div>

          <h3 className="font-serif text-3xl md:text-5xl text-gold-gradient font-medium mb-3">
            Happy Birthday, {girlfriendName || (isSunflower ? 'My Sunflower' : 'My Love')}!
          </h3>

          <p className="font-sans text-sm md:text-base text-ivory-muted max-w-md mx-auto mb-6">
            May your day be as extraordinary, breathtaking, and endlessly joyful as you are to me.
          </p>

          <div className="inline-flex items-center gap-2 text-xs font-cinzel tracking-widest text-champagne">
            <Gift className="w-4 h-4" />
            <span>Celebrate Every Second</span>
            {isSunflower ? (
              <SunflowerIcon className="w-4 h-4" />
            ) : (
              <Heart className="w-4 h-4 text-rose fill-rose" />
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="py-8 max-w-3xl mx-auto px-4">
      <div className="glass-card rounded-3xl p-6 md:p-8 text-center border-champagne/20 relative overflow-hidden">
        {/* Glow accent */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-48 h-1 bg-gradient-to-r from-transparent via-champagne/60 to-transparent" />

        <div className="flex items-center justify-center gap-2 text-champagne mb-2">
          {isSunflower ? <SunflowerIcon className="w-4 h-4" /> : <Sparkles className="w-4 h-4 text-champagne" />}
          <span className="font-cinzel text-xs tracking-[0.25em] text-champagne uppercase">
            {isSunflower ? "Counting Down To My Sunflower's Special Day" : 'Counting Down To Your Special Day'}
          </span>
          {isSunflower ? <SunflowerIcon className="w-4 h-4" /> : <Sparkles className="w-4 h-4 text-champagne" />}
        </div>

        <p className="font-serif text-sm text-ivory-muted/80 mb-6">
          Every second brings us closer to celebrating the best day of the year ({countdown.formattedTargetDate})
        </p>

        {/* 4 Counter Blocks */}
        <div className="grid grid-cols-4 gap-3 md:gap-6 max-w-lg mx-auto">
          {[
            { label: 'DAYS', value: countdown.days },
            { label: 'HOURS', value: countdown.hours },
            { label: 'MINUTES', value: countdown.minutes },
            { label: 'SECONDS', value: countdown.seconds },
          ].map((item) => (
            <div
              key={item.label}
              className="flex flex-col items-center justify-center py-4 px-2 rounded-xl bg-midnight/80 border border-champagne/15 shadow-inner"
            >
              <span className="font-serif text-2xl md:text-4xl lg:text-5xl font-medium text-champagne-light tracking-tight">
                {String(item.value).padStart(2, '0')}
              </span>
              <span className="font-cinzel text-[10px] md:text-xs tracking-[0.2em] text-ivory-muted/70 mt-1">
                {item.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

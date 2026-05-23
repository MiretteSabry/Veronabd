import React, { useState, useEffect } from 'react';

const CountdownTimer = () => {
  // Verona's Birthday: Monday, May 25, 2026 at 4:00 PM
  const targetDate = new Date('2026-05-25T16:00:00+03:00'); // Egypt/Cairo local time is usually UTC+3 or +2. The user metadata local time was 17:48+03:00, so Cairo time is UTC+3.

  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
    isCompleted: false
  });

  useEffect(() => {
    const calculateTimeLeft = () => {
      const difference = +targetDate - +new Date();
      let newTimeLeft = { days: 0, hours: 0, minutes: 0, seconds: 0, isCompleted: true };

      if (difference > 0) {
        newTimeLeft = {
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((difference % (1000 * 60)) / 1000),
          isCompleted: false
        };
      }
      setTimeLeft(newTimeLeft);
    };

    calculateTimeLeft();
    const timer = setInterval(calculateTimeLeft, 1000);

    return () => clearInterval(timer);
  }, []);

  const timeBlocks = [
    { label: 'DAYS', value: timeLeft.days },
    { label: 'HOURS', value: timeLeft.hours },
    { label: 'MINUTES', value: timeLeft.minutes },
    { label: 'SECONDS', value: timeLeft.seconds },
  ];

  if (timeLeft.isCompleted) {
    return (
      <div className="text-center font-cursive text-4xl text-princess-red animate-pulse-glow drop-shadow-md py-4">
        👑 The Magical Day Has Arrived! Happy Birthday Verona! 👑
      </div>
    );
  }

  return (
    <div className="flex flex-wrap justify-center gap-4 md:gap-6 font-sans">
      {timeBlocks.map((block, index) => (
        <div key={index} className="relative group">
          {/* Outer glowing border */}
          <div className="absolute -inset-1 bg-gradient-to-r from-princess-gold via-princess-red to-princess-emerald rounded-2xl opacity-75 blur-sm group-hover:opacity-100 transition duration-1000 group-hover:duration-200"></div>
          
          {/* Main Card */}
          <div className="relative flex flex-col items-center justify-center bg-gradient-to-b from-princess-red to-princess-forest text-princess-cream rounded-xl p-4 w-20 h-24 md:w-28 md:h-32 border border-princess-gold/50 shadow-2xl">
            {/* Elegant tiny flower crown graphic on top */}
            <div className="absolute top-1 text-[8px] text-princess-gold opacity-60">✨ 👑 ✨</div>
            
            {/* Number */}
            <span className="text-3xl md:text-5xl font-serif font-bold text-princess-cream drop-shadow-md select-none tracking-tight">
              {String(block.value).padStart(2, '0')}
            </span>
            
            {/* Separator line */}
            <div className="w-10 h-[1px] bg-gradient-to-r from-transparent via-princess-gold to-transparent my-1 md:my-2" />
            
            {/* Label */}
            <span className="text-[10px] md:text-xs text-princess-gold font-bold tracking-widest uppercase">
              {block.label}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
};

export default CountdownTimer;

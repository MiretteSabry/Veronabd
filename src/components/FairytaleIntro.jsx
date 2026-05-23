import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import fionaCrownImg from '../assets/fiona_crown.png';

const FairytaleIntro = ({ onOpen }) => {
  const [isOpen, setIsOpen] = useState(false);

  const handleOpenClick = () => {
    setIsOpen(true);
    
    // Trigger confetti explosion
    const duration = 3 * 1000;
    const end = Date.now() + duration;

    // Elegant gold, emerald green, and deep crimson color scheme for confetti
    const colors = ['#D4AF37', '#13854E', '#C8102E', '#FF4D6D', '#FFFDF9'];

    (function frame() {
      confetti({
        particleCount: 5,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: colors
      });
      confetti({
        particleCount: 5,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: colors
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    }());

    // Let the exit animation finish before notifying the parent component
    setTimeout(() => {
      onOpen();
    }, 1200);
  };

  return (
    <AnimatePresence>
      {!isOpen && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center bg-gradient-to-br from-princess-forest via-black to-princess-forest overflow-hidden"
          exit={{ opacity: 0, scale: 1.1, filter: 'blur(10px)' }}
          transition={{ duration: 1.2, ease: 'easeInOut' }}
        >
          {/* Glowing background elements */}
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-princess-emerald/10 rounded-full blur-[100px] animate-pulse-glow" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-princess-red/10 rounded-full blur-[100px] animate-pulse-glow" />

          {/* Sparkles / Magic lights */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(19,133,78,0.15),transparent_60%)] pointer-events-none" />

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            className="relative max-w-lg w-[90%] bg-gradient-to-b from-princess-cream to-[#FFFBF0] rounded-3xl p-8 md:p-12 border-4 border-princess-gold shadow-[0_0_60px_rgba(212,175,55,0.3)] text-center text-princess-forest"
          >
            {/* Elegant Vintage Corner Accents */}
            <div className="absolute top-4 left-4 text-princess-gold text-2xl font-serif select-none">⚜</div>
            <div className="absolute top-4 right-4 text-princess-gold text-2xl font-serif select-none">⚜</div>
            <div className="absolute bottom-4 left-4 text-princess-gold text-2xl font-serif select-none">⚜</div>
            <div className="absolute bottom-4 right-4 text-princess-gold text-2xl font-serif select-none">⚜</div>

            {/* Glowing Fiona Crown Illustration */}
            <motion.div 
              className="flex justify-center mb-6 relative"
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
            >
              <div className="absolute -inset-4 bg-princess-gold/20 rounded-full blur-xl animate-pulse" />
              <img 
                src={fionaCrownImg} 
                alt="Fiona Princess Crown" 
                className="w-32 h-32 md:w-40 md:h-40 object-contain drop-shadow-[0_10px_20px_rgba(19,133,78,0.4)] z-10"
              />
            </motion.div>

            {/* Invitation Heading */}
            <h2 className="font-serif text-xs md:text-sm tracking-[0.25em] text-princess-emerald font-bold uppercase mb-2">
              Royal Decree & Magical Invitation
            </h2>
            
            <h1 className="font-cursive text-5xl md:text-7xl text-princess-red drop-shadow-sm mb-6 leading-tight select-none">
              Princess Verona
            </h1>

            <p className="font-sans text-sm md:text-base text-gray-700 leading-relaxed max-w-sm mx-auto mb-8 font-medium">
              You are cordially summoned to unlock a magical, fairytale evening prepared exclusively for your <span className="text-princess-red font-bold text-lg">22nd Birthday</span>.
            </p>

            {/* Glowing Royal Button */}
            <motion.button
              whileHover={{ scale: 1.05, boxShadow: '0 0 25px rgba(200, 16, 46, 0.4)' }}
              whileTap={{ scale: 0.95 }}
              onClick={handleOpenClick}
              className="relative px-8 py-4 bg-gradient-to-r from-princess-red to-princess-rose text-princess-cream rounded-full font-serif font-bold text-sm tracking-[0.15em] uppercase shadow-[0_10px_30px_rgba(200,16,46,0.3)] border border-princess-gold/50 cursor-pointer overflow-hidden group"
            >
              {/* Inner shimmer animation */}
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out" />
              
              <span className="flex items-center justify-center gap-2">
                Unlock Fairytale ✨
              </span>
            </motion.button>

            {/* Elegant instruction footer */}
            <div className="mt-6 text-[10px] text-gray-500 font-sans italic tracking-wider">
              *Enabling audio recommended for a magical experience*
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default FairytaleIntro;

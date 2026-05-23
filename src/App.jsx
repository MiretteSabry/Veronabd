import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Calendar, Clock, MapPin, Heart, Sparkles, Star, Map } from 'lucide-react';

import MusicPlayer from './components/MusicPlayer';
import FallingRoses from './components/FallingRoses';
import CountdownTimer from './components/CountdownTimer';

import redBow from './assets/red_bow.png';

function App() {
  const [showSurprise, setShowSurprise] = useState(false);
  const [showMapModal, setShowMapModal] = useState(false);

  const handleSurpriseClick = () => {
    setShowSurprise(true);
    
    // Play multiple massive celebratory confetti bursts
    const count = 200;
    const defaults = {
      origin: { y: 0.7 },
      colors: ['#C8102E', '#D4AF37', '#13854E', '#FF4D6D', '#FFFDF9']
    };

    function fire(particleRatio, opts) {
      confetti(Object.assign({}, defaults, opts, {
        particleCount: Math.floor(count * particleRatio)
      }));
    }

    fire(0.25, { spread: 26, startVelocity: 55 });
    fire(0.2, { spread: 60 });
    fire(0.35, { spread: 100, decay: 0.91, scalar: 0.8 });
    fire(0.1, { spread: 120, startVelocity: 25, decay: 0.92, scalar: 1.2 });
    fire(0.1, { spread: 120, startVelocity: 45 });
  };

  return (
    <div className="relative min-h-screen bg-[#F7F4EB] text-princess-forest overflow-x-hidden selection:bg-princess-red selection:text-white pb-20">
      
      {/* Animated Falling Red Bows, Hearts and Shrek-green Sparkles */}
      <FallingRoses />

      {/* Floating background music controller */}
      <MusicPlayer autoPlay={true} />

      {/* Gorgeous Cohesive Beige & Red Header */}
      <header className="relative py-20 px-6 text-center max-w-4xl mx-auto z-20 flex flex-col items-center">
        
        {/* Shimmering Bow Placement (Instead of Crown) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.5, y: -40 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1.2, type: 'spring' }}
          className="relative mb-6"
        >
          <div className="absolute -inset-4 bg-princess-red/10 rounded-full blur-xl animate-pulse-glow" />
          <img 
            src={redBow} 
            alt="Princess Red Bow" 
            className="w-28 h-28 md:w-36 md:h-36 object-contain drop-shadow-[0_8px_16px_rgba(200,16,46,0.25)] animate-float-medium"
          />
        </motion.div>

        {/* Title text */}
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="font-cursive text-7xl md:text-9xl text-princess-red drop-shadow-[0_2px_4px_rgba(200,16,46,0.1)] select-none"
        >
          Verona Turns 22
        </motion.h1>

        {/* Cursive Subheading */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 1 }}
          className="font-serif text-xs md:text-sm tracking-[0.25em] text-princess-emerald font-bold uppercase mt-4 mb-2 drop-shadow-sm"
        >
          ✨ Princess Birthday Celebration ✨
        </motion.p>

        {/* Main invitation details */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 1 }}
          className="font-sans text-sm md:text-lg text-gray-700 max-w-xl mx-auto leading-relaxed mt-6 mb-8 font-medium"
        >
          you are officially invited to celebrate your magical 22nd birthday.<br/>
          <span className="text-princess-red font-cursive text-2xl md:text-3xl block mt-2">A magical evening made especially for Verona.</span>
        </motion.p>

        {/* Countdown Timer Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1, duration: 0.8 }}
          className="w-full max-w-2xl mt-4"
        >
          <CountdownTimer />
        </motion.div>
      </header>

      {/* Main Details Card (Simpler elegant Red & Cream/Beige Container) */}
      <section className="relative px-6 z-20 max-w-xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="bg-white/70 backdrop-blur-md rounded-3xl p-8 md:p-10 border-2 border-princess-gold shadow-xl relative overflow-hidden"
        >
          {/* Top Decorative bows at card corner */}
          <img src={redBow} alt="Red Bow Corner" className="absolute -top-3 -right-3 w-12 h-12 object-contain rotate-12" />
          <img src={redBow} alt="Red Bow Corner" className="absolute -top-3 -left-3 w-12 h-12 object-contain -rotate-12" />

          <h3 className="font-serif text-2xl md:text-3xl text-princess-red text-center border-b border-princess-gold/30 pb-4 mb-6 tracking-wide font-bold">
            The Celebration Details
          </h3>

          <div className="space-y-6 font-sans text-gray-800">
            {/* Date */}
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-full bg-princess-lightrose flex items-center justify-center text-princess-red shrink-0 shadow-sm border border-princess-red/10">
                <Calendar className="w-5 h-5" />
              </div>
              <div>
                <p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest">Date</p>
                <p className="text-base font-semibold text-princess-forest mt-0.5">Monday, May 25th, 2026</p>
              </div>
            </div>

            {/* Time */}
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-full bg-princess-lightrose flex items-center justify-center text-princess-red shrink-0 shadow-sm border border-princess-red/10">
                <Clock className="w-5 h-5" />
              </div>
              <div>
                <p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest">Time</p>
                <p className="text-base font-semibold text-princess-forest mt-0.5">4:00 PM onwards</p>
              </div>
            </div>

            {/* Location */}
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-full bg-princess-lightrose flex items-center justify-center text-princess-red shrink-0 shadow-sm border border-princess-red/10">
                <MapPin className="w-5 h-5" />
              </div>
              <div className="flex-1">
                <p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest">Location</p>
                <p className="text-base font-semibold text-princess-forest mt-0.5">Al Azhar Park</p>
                <button
                  onClick={() => setShowMapModal(true)}
                  className="text-xs text-princess-red font-bold underline flex items-center gap-1 mt-1 hover:text-princess-rose cursor-pointer"
                >
                  <Map className="w-3 h-3" /> View Map Instructions
                </button>
              </div>
            </div>

            {/* Dress Code (Red Bow Red Dress theme) */}
            <div className="flex items-start gap-4 p-4 bg-princess-lightrose border border-princess-rose/20 rounded-2xl">
              <div className="w-10 h-10 rounded-full bg-princess-red flex items-center justify-center text-white shrink-0 shadow-md">
                <Heart className="w-5 h-5 fill-white" />
              </div>
              <div>
                <p className="text-[10px] text-princess-red font-bold uppercase tracking-widest">Dress Code</p>
                <p className="text-base font-bold text-princess-red mt-0.5">Red Dress Pls ❤️</p>
                <p className="text-xs text-gray-600 mt-0.5 italic">Let's dress up in gorgeous red to coordinate perfectly!</p>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Simplified Surprise Click Area */}
      <section className="relative mt-16 px-6 text-center z-20 max-w-md mx-auto">
        <h2 className="font-cursive text-5xl text-princess-red mb-4 drop-shadow-sm">
          A Magical Surprise ✨
        </h2>
        
        <p className="font-sans text-xs text-gray-600 mb-6 max-w-xs mx-auto leading-relaxed">
          Click below to trigger the magical princess celebration details and sparkles!
        </p>

        {/* Glowing Surprise Button */}
        <motion.button
          whileHover={{ scale: 1.05, boxShadow: '0 0 25px rgba(200, 16, 46, 0.4)' }}
          whileTap={{ scale: 0.95 }}
          onClick={handleSurpriseClick}
          className="relative px-8 py-4 bg-gradient-to-r from-princess-red via-princess-rose to-princess-red text-white font-serif font-bold text-xs tracking-[0.2em] uppercase rounded-full shadow-lg border border-princess-goldlight cursor-pointer group"
        >
          <span className="flex items-center justify-center gap-2">
            ✨ Click for Surprise 👑
          </span>
        </motion.button>
      </section>

      {/* Interactive Map/Instructions Modal */}
      <AnimatePresence>
        {showMapModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowMapModal(false)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-6"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="max-w-md w-full bg-[#FFFDF9] text-princess-forest border-4 border-princess-gold rounded-3xl p-6 md:p-8 relative shadow-2xl"
            >
              <button 
                onClick={() => setShowMapModal(false)}
                className="absolute top-4 right-4 text-2xl text-gray-400 hover:text-princess-red cursor-pointer font-sans"
              >
                ×
              </button>

              <h3 className="font-serif text-2xl text-princess-red mb-4">
                📍 Al Azhar Park Coordinates
              </h3>

              <div className="font-sans text-sm text-gray-700 space-y-4">
                <p className="leading-relaxed">
                  We will gather at the beautiful <strong>Al Azhar Park</strong>. Picked with love to watch the sunset over the Cairo skyline together and capture iconic group pictures!
                </p>
                
                <div className="bg-princess-lightrose border border-princess-rose/20 rounded-xl p-4">
                  <p className="font-bold text-princess-red">📍 Meeting Point Details</p>
                  <p className="text-xs text-gray-600 mt-1">Main entrance/sunset viewdecks. Meet up at 4:00 PM for the golden hour photos.</p>
                </div>

                <p className="text-xs text-gray-500 italic">
                  *Please don't forget to wear your beautiful red dress! ❤️
                </p>
              </div>

              <button
                onClick={() => setShowMapModal(false)}
                className="w-full mt-6 py-3 bg-princess-red text-white rounded-xl font-bold uppercase tracking-wider text-xs hover:bg-princess-rose cursor-pointer transition-colors shadow-lg"
              >
                Got it, Princess! ✨
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Celebration Surprise overlay popup */}
      <AnimatePresence>
        {showSurprise && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowSurprise(false)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-md p-6"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.8, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.8, y: 30 }}
              onClick={(e) => e.stopPropagation()}
              className="max-w-md w-full bg-gradient-to-b from-[#FFFDF9] to-[#FFFBF0] text-princess-forest border-4 border-princess-gold rounded-3xl p-8 text-center relative shadow-2xl"
            >
              {/* Bow ornaments on modal */}
              <img src={redBow} alt="Red Bow Corner" className="absolute -top-3 -right-3 w-10 h-10 object-contain rotate-12" />
              <img src={redBow} alt="Red Bow Corner" className="absolute -top-3 -left-3 w-10 h-10 object-contain -rotate-12" />

              <div className="absolute top-4 right-4 text-2xl text-gray-400 hover:text-princess-red cursor-pointer font-sans" onClick={() => setShowSurprise(false)}>
                ×
              </div>

              <Star className="w-12 h-12 text-princess-emerald fill-princess-emerald/20 mx-auto mb-4 animate-spin-slow" />

              <h3 className="font-cursive text-5xl text-princess-red mb-4">
                Verona's Special Magic 📜
              </h3>

              <p className="font-sans text-base text-gray-700 leading-relaxed font-semibold mb-6">
                “To the most iconic, beautiful best friend ever! May your 22nd year be filled with green forest sparkles, gorgeous red bows, fairytale endings, and endless magic! 👑✨❤️”
              </p>

              <div className="flex justify-center gap-2 text-2xl mb-6">
                <span>🎀</span><span>❤️</span><span>✨</span><span>🎀</span><span>💚</span>
              </div>

              <button
                onClick={() => setShowSurprise(false)}
                className="px-8 py-3 bg-gradient-to-r from-princess-red to-princess-rose text-white rounded-full font-serif font-bold text-xs tracking-widest uppercase hover:opacity-90 shadow-md cursor-pointer"
              >
                Close & Keep Celebrating 🎉
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Elegant Glowing Princess Footer */}
      <footer className="relative mt-20 py-16 px-6 text-center border-t border-princess-gold/20 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom,rgba(200,16,46,0.05),transparent_60%)] pointer-events-none" />
        
        <div className="max-w-md mx-auto relative z-20 flex flex-col items-center gap-2">
          <span className="text-xl text-princess-gold">🎀 👑 🎀</span>
          <h4 className="font-cursive text-4xl text-princess-red drop-shadow-md select-none animate-pulse-glow">
            See You There Princess 👑
          </h4>
          <p className="font-sans text-[9px] text-gray-500 tracking-[0.2em] uppercase font-bold mt-2">
            Verona Turns 22 • Monday, May 25, 2026
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;

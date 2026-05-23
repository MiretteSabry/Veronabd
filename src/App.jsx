import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Calendar, Clock, MapPin, Heart, Sparkles, Star, Map } from 'lucide-react';

import FairytaleIntro from './components/FairytaleIntro';
import MusicPlayer from './components/MusicPlayer';
import FallingRoses from './components/FallingRoses';
import CountdownTimer from './components/CountdownTimer';

import forestBg from './assets/forest_bg.png';
import fionaCrown from './assets/fiona_crown.png';
import redDressPrincess from './assets/red_dress_princess.png';

function App() {
  const [isOpened, setIsOpened] = useState(false);
  const [showSurprise, setShowSurprise] = useState(false);
  const [showMapModal, setShowMapModal] = useState(false);

  const handleOpenInvitation = () => {
    setIsOpened(true);
    // Initial big explosion of confetti when opened
    const end = Date.now() + (2.5 * 1000);
    const colors = ['#C8102E', '#D4AF37', '#13854E', '#FF4D6D', '#FFFDF9'];

    (function frame() {
      confetti({
        particleCount: 7,
        angle: 60,
        spread: 55,
        origin: { x: 0, y: 0.8 },
        colors: colors
      });
      confetti({
        particleCount: 7,
        angle: 120,
        spread: 55,
        origin: { x: 1, y: 0.8 },
        colors: colors
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    }());
  };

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

    fire(0.25, {
      spread: 26,
      startVelocity: 55,
    });
    fire(0.2, {
      spread: 60,
    });
    fire(0.35, {
      spread: 100,
      decay: 0.91,
      scalar: 0.8
    });
    fire(0.1, {
      spread: 120,
      startVelocity: 25,
      decay: 0.92,
      scalar: 1.2
    });
    fire(0.1, {
      spread: 120,
      startVelocity: 45,
    });
  };

  const quotes = [
    {
      text: "True friendship is like a fairytale—full of magic, green forest sparkles, and beautiful memories that last forever. Happy 22nd, my princess!",
      author: "Your Best Friend ❤️"
    },
    {
      text: "You are officially the Fiona to my Shrek, the sparkle in my forest, and the most iconic princess to ever exist! ✨💚",
      author: "Fairytale Decree 📜"
    },
    {
      text: "Growing up together has been the greatest adventure of my life. May your 22nd year be as beautiful and royal as you are in your red dress!",
      author: "Princess Verona Chronicles 👑"
    }
  ];

  return (
    <div className="relative min-h-screen bg-black text-princess-cream overflow-x-hidden selection:bg-princess-red selection:text-white">
      {/* Fairytale Gatekeeper Intro Page */}
      <FairytaleIntro onOpen={handleOpenInvitation} />

      {/* Main website starts when invitation is opened */}
      {isOpened && (
        <>
          {/* Animated Falling Roses, hearts and Shrek-green sparkles */}
          <FallingRoses />

          {/* Floating background music controller */}
          <MusicPlayer autoPlay={true} />

          {/* Magical Princess Hero / Celebrity Entrance Section */}
          <section 
            className="relative min-h-screen flex items-center justify-center bg-cover bg-center bg-no-repeat"
            style={{ 
              backgroundImage: `linear-gradient(to bottom, rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.85)), url(${forestBg})` 
            }}
          >
            {/* Celebrity Entrance animations */}
            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent pointer-events-none" />

            <div className="relative max-w-4xl w-[90%] mx-auto text-center flex flex-col items-center z-20 py-12">
              
              {/* Shimmering Floating Crown */}
              <motion.div
                initial={{ opacity: 0, scale: 0.5, y: -50 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 1.5, type: 'spring', bounce: 0.4 }}
                className="relative mb-6 cursor-pointer"
              >
                <div className="absolute -inset-4 bg-princess-emerald/30 rounded-full blur-xl animate-pulse-glow" />
                <motion.img 
                  src={fionaCrown} 
                  alt="Fiona Princess Crown" 
                  className="w-24 h-24 md:w-32 md:h-32 object-contain drop-shadow-[0_0_20px_rgba(212,175,55,0.7)]"
                  animate={{ y: [0, -10, 0], rotate: [0, 2, -2, 0] }}
                  transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                />
              </motion.div>

              {/* Title Section */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 1 }}
              >
                <h1 className="font-cursive text-6xl md:text-9xl text-transparent bg-clip-text bg-gradient-to-b from-[#FFFDF9] via-princess-goldlight to-princess-gold drop-shadow-[0_4px_12px_rgba(200,16,46,0.5)] select-none">
                  Verona Turns 22
                </h1>
                
                <h2 className="font-serif text-sm md:text-lg tracking-[0.3em] text-princess-rose uppercase font-bold mt-4 mb-2 drop-shadow-md">
                  ✨ A Royal Fairytale Invitation ✨
                </h2>
              </motion.div>

              {/* Subheading & Invitation statement */}
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1, duration: 1.2 }}
                className="font-sans text-sm md:text-lg text-princess-cream/80 max-w-xl mx-auto leading-relaxed mt-6 mb-8 font-medium px-4"
              >
                you are officially invited to celebrate your magical 22nd birthday.<br/>
                <span className="text-princess-gold font-serif italic text-base md:text-xl block mt-2">A magical evening made especially for Verona.</span>
              </motion.p>

              {/* Countdown Timer Wrapper */}
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1.3, duration: 1 }}
                className="w-full max-w-2xl"
              >
                <CountdownTimer />
              </motion.div>

              {/* Gentle scrolling indicator */}
              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ repeat: Infinity, duration: 2 }}
                className="mt-16 text-princess-gold/60 text-xs font-sans tracking-widest uppercase cursor-pointer"
                onClick={() => window.scrollTo({ top: window.innerHeight, behavior: 'smooth' })}
              >
                Scroll To Discover Magic
                <div className="text-sm mt-1">↓</div>
              </motion.div>
            </div>
          </section>

          {/* Magical Friendship Quotes & Custom Dedications Section */}
          <section className="relative py-20 bg-gradient-to-b from-black via-princess-forest/20 to-black overflow-hidden px-6">
            
            {/* Background elements */}
            <div className="absolute top-1/2 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-princess-gold/30 to-transparent" />

            <div className="max-w-5xl mx-auto relative z-20">
              <div className="text-center mb-16">
                <h2 className="font-cursive text-4xl md:text-6xl text-princess-red mb-3">
                  A magical day for the most iconic princess ever ✨
                </h2>
                <div className="h-[2px] w-24 bg-princess-gold mx-auto rounded-full" />
              </div>

              {/* Friendship Quotes Carousel / Grid */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {quotes.map((quote, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.2, duration: 0.8 }}
                    whileHover={{ y: -8, transition: { duration: 0.2 } }}
                    className="relative bg-black/60 border-2 border-princess-gold/30 rounded-2xl p-6 md:p-8 backdrop-blur-md shadow-2xl flex flex-col justify-between"
                  >
                    {/* Corner golden elements */}
                    <div className="absolute top-2 left-2 text-[10px] text-princess-gold/50">✦</div>
                    <div className="absolute top-2 right-2 text-[10px] text-princess-gold/50">✦</div>
                    
                    <Heart className="w-8 h-8 text-princess-red/80 mb-4 fill-princess-red/20" />
                    
                    <p className="font-sans text-sm text-gray-300 leading-relaxed italic mb-6">
                      "{quote.text}"
                    </p>
                    
                    <div className="border-t border-princess-gold/20 pt-4 flex items-center justify-between">
                      <span className="font-serif text-xs tracking-wider uppercase font-bold text-princess-gold">
                        {quote.author}
                      </span>
                      <Sparkles className="w-4 h-4 text-princess-emerald" />
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>

          {/* Invitation Details Card Section (Red & White Theme) */}
          <section className="relative py-20 px-6 bg-black">
            <div className="max-w-4xl mx-auto relative z-20">
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                
                {/* Princess Portrait Image container */}
                <motion.div
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1 }}
                  className="relative group rounded-3xl overflow-hidden shadow-[0_0_50px_rgba(200,16,46,0.3)] border-2 border-princess-gold"
                >
                  {/* Floating particles inside frame */}
                  <div className="absolute inset-0 bg-gradient-to-t from-princess-red/40 via-transparent to-transparent z-10" />
                  <img 
                    src={redDressPrincess} 
                    alt="Princess in Red Dress Illustration" 
                    className="w-full h-[400px] object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute bottom-6 left-6 right-6 z-20 bg-black/55 backdrop-blur-md p-4 rounded-xl border border-princess-gold/30 text-center">
                    <p className="font-cursive text-2xl text-princess-gold">Princess Verona</p>
                    <p className="font-sans text-[10px] tracking-widest text-princess-cream/80 uppercase mt-1">A Fairytale Vision in Red</p>
                  </div>
                </motion.div>

                {/* Details list card */}
                <motion.div
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1 }}
                  className="bg-gradient-to-b from-[#FFFDF9] to-[#FFFBF0] text-princess-forest rounded-3xl p-8 md:p-10 border-4 border-princess-gold shadow-2xl relative"
                >
                  <div className="absolute top-4 right-4 text-princess-red font-serif text-xl">❦</div>

                  <h3 className="font-serif text-2xl md:text-3xl text-princess-red border-b border-princess-gold/30 pb-4 mb-6 tracking-wide font-bold">
                    The Grand Celebration
                  </h3>

                  <div className="space-y-6 font-sans">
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
                          <Map className="w-3 h-3" /> View Map & Instructions
                        </button>
                      </div>
                    </div>

                    {/* Dress Code */}
                    <div className="flex items-start gap-4 p-4 bg-princess-lightrose border border-princess-rose/20 rounded-2xl">
                      <div className="w-10 h-10 rounded-full bg-princess-red flex items-center justify-center text-white shrink-0 shadow-md">
                        <Heart className="w-5 h-5 fill-white" />
                      </div>
                      <div>
                        <p className="text-[10px] text-princess-red font-bold uppercase tracking-widest">Dress Code</p>
                        <p className="text-base font-bold text-princess-red mt-0.5">Red Dress Pls ❤️</p>
                        <p className="text-xs text-gray-600 mt-0.5 italic">Let's coordinate to make our pictures iconic!</p>
                      </div>
                    </div>
                  </div>

                </motion.div>
              </div>

            </div>
          </section>

          {/* Interactive Surprise Button Section */}
          <section className="relative py-20 px-6 text-center bg-gradient-to-b from-black via-princess-forest/10 to-black overflow-hidden">
            <div className="absolute -top-24 left-1/4 w-96 h-96 bg-princess-emerald/5 rounded-full blur-[100px]" />
            <div className="absolute -bottom-24 right-1/4 w-96 h-96 bg-princess-red/5 rounded-full blur-[100px]" />

            <div className="max-w-2xl mx-auto relative z-20">
              <h2 className="font-cursive text-5xl md:text-7xl text-princess-gold mb-6 drop-shadow-md">
                Are you ready for your surprise?
              </h2>
              
              <p className="font-sans text-sm text-gray-400 mb-8 max-w-md mx-auto leading-relaxed">
                Click below to unlock a special blessing from the Fairytale Forest and release Verona's magical royal sparks!
              </p>

              {/* Glowing Surprise Button */}
              <motion.button
                whileHover={{ scale: 1.05, boxShadow: '0 0 35px rgba(212, 175, 55, 0.6)' }}
                whileTap={{ scale: 0.95 }}
                onClick={handleSurpriseClick}
                className="relative px-10 py-5 bg-gradient-to-r from-princess-red via-princess-rose to-princess-gold text-white font-serif font-bold text-sm tracking-[0.2em] uppercase rounded-full shadow-[0_15px_40px_rgba(200,16,46,0.4)] border-2 border-princess-goldlight cursor-pointer overflow-hidden group animate-pulse-glow"
              >
                <span className="flex items-center justify-center gap-2">
                  ✨ Click for Surprise 👑
                </span>
              </motion.button>
            </div>
          </section>

          {/* Interactive Map/Instructions Modal */}
          <AnimatePresence>
            {showMapModal && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setShowMapModal(false)}
                className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-6"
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
                      We will gather at the breathtaking <strong>Al Azhar Park</strong>, overlooking the historical Citadel and Cairo skyline. Perfect spots have been picked for our princess group photos!
                    </p>
                    
                    <div className="bg-princess-lightrose border border-princess-rose/20 rounded-xl p-4">
                      <p className="font-bold text-princess-red">📍 Meeting Point Details</p>
                      <p className="text-xs text-gray-600 mt-1">Main entrance/view decks. Meet up at 4:00 PM for the sunset magic hour photos.</p>
                    </div>

                    <p className="text-xs text-gray-500 italic">
                      *Please make sure to have your gorgeous red dress on before arriving. The cameras are ready! ❤️
                    </p>
                  </div>

                  <button
                    onClick={() => setShowMapModal(false)}
                    className="w-full mt-6 py-3 bg-princess-emerald text-princess-cream rounded-xl font-bold uppercase tracking-wider text-xs hover:bg-princess-forest cursor-pointer transition-colors shadow-lg"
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
                className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-lg p-6"
              >
                <motion.div
                  initial={{ opacity: 0, scale: 0.8, y: 30 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.8, y: 30 }}
                  onClick={(e) => e.stopPropagation()}
                  className="max-w-lg w-full bg-gradient-to-b from-princess-cream to-[#FFFBF0] text-princess-forest border-4 border-princess-gold rounded-3xl p-8 text-center relative shadow-[0_0_60px_rgba(212,175,55,0.4)]"
                >
                  <div className="absolute top-4 right-4 text-2xl text-gray-400 hover:text-princess-red cursor-pointer font-sans" onClick={() => setShowSurprise(false)}>
                    ×
                  </div>

                  {/* Shreky green Sparkles / Star */}
                  <Star className="w-12 h-12 text-princess-emerald fill-princess-emerald/20 mx-auto mb-4 animate-spin-slow" />

                  <h3 className="font-cursive text-5xl text-princess-red mb-4">
                    The Princess Decree 📜
                  </h3>

                  <p className="font-sans text-base text-gray-700 leading-relaxed font-semibold mb-6">
                    “You are the most iconic, beautiful princess, Verona! May your 22nd year be filled with green sparkles, fairytale endings, romantic adventures, and endless magic! 👑✨❤️”
                  </p>

                  <div className="flex justify-center gap-2 text-2xl mb-6">
                    <span>👑</span><span>❤️</span><span>✨</span><span>🌹</span><span>💚</span>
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
          <footer className="relative py-16 px-6 bg-black text-center border-t border-princess-gold/25 overflow-hidden">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom,rgba(19,133,78,0.1),transparent_60%)] pointer-events-none" />
            
            <div className="max-w-md mx-auto relative z-20 flex flex-col items-center gap-3">
              <span className="text-xl text-princess-gold">⚜ 👑 ⚜</span>
              <h4 className="font-cursive text-4xl md:text-5xl text-princess-red drop-shadow-md select-none animate-pulse-glow">
                See You There Princess 👑
              </h4>
              <p className="font-sans text-[10px] text-gray-500 tracking-[0.2em] uppercase font-bold mt-2">
                Verona Turns 22 • Monday, May 25, 2026
              </p>
            </div>
          </footer>
        </>
      )}
    </div>
  );
}

export default App;

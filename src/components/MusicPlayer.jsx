import React, { useState, useEffect, useRef } from 'react';
import { Volume2, VolumeX, Music } from 'lucide-react';

const MusicPlayer = ({ autoPlay }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.4);
  const audioRef = useRef(null);

  // High-quality, magical royalty-free fantasy instrumental track URL
  const MUSIC_URL = 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3'; 

  useEffect(() => {
    // Standard audio initialization
    audioRef.current = new Audio(MUSIC_URL);
    audioRef.current.loop = true;
    audioRef.current.volume = volume;

    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, []);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume;
    }
  }, [volume]);

  useEffect(() => {
    if (autoPlay && audioRef.current) {
      const playPromise = audioRef.current.play();
      if (playPromise !== undefined) {
        playPromise
          .then(() => {
            setIsPlaying(true);
          })
          .catch((err) => {
            console.log("Autoplay blocked by browser. User interaction needed.", err);
          });
      }
    }
  }, [autoPlay]);

  const togglePlay = () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current.play()
        .then(() => {
          setIsPlaying(true);
        })
        .catch(err => console.error("Error playing audio", err));
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-center gap-2">
      {/* Floating Control Button */}
      <button
        onClick={togglePlay}
        className={`w-14 h-14 rounded-full flex items-center justify-center shadow-lg transition-all duration-500 border-2 border-princess-gold backdrop-blur-md cursor-pointer group ${
          isPlaying 
            ? 'bg-princess-red text-white animate-pulse-glow shadow-princess-red/50' 
            : 'bg-princess-cream text-princess-red hover:bg-princess-red hover:text-white shadow-princess-gold/30'
        }`}
        title={isPlaying ? 'Pause Fairytale Music' : 'Play Fairytale Music'}
      >
        {isPlaying ? (
          <div className="relative">
            <Volume2 className="w-6 h-6 animate-bounce" />
            <Music className="w-3 h-3 absolute -top-2 -right-2 text-princess-gold animate-spin-slow" />
          </div>
        ) : (
          <VolumeX className="w-6 h-6 group-hover:scale-110 transition-transform" />
        )}
      </button>

      {/* Floating volume indicator when hover */}
      <div className="opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 pointer-events-none group-hover:pointer-events-auto bg-princess-forest/90 border border-princess-gold/30 text-princess-cream text-xs px-2 py-1 rounded shadow-md mt-1 font-sans">
        {isPlaying ? 'Fairytale Music Playing ✨' : 'Music Paused 🔇'}
      </div>
    </div>
  );
};

export default MusicPlayer;

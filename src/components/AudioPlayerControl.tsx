import React, { useState, useEffect } from 'react';
import { Volume2, VolumeX, Music, Play, Pause } from 'lucide-react';
import { pianoSynth } from '../utils/audioSynth';

export const AudioPlayerControl: React.FC = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);

  useEffect(() => {
    setIsPlaying(pianoSynth.getIsPlaying());
    setIsMuted(pianoSynth.getIsMuted());
  }, []);

  const togglePlay = () => {
    if (isPlaying) {
      pianoSynth.stop();
      setIsPlaying(false);
    } else {
      pianoSynth.start();
      setIsPlaying(true);
    }
  };

  const toggleMute = () => {
    const muted = pianoSynth.toggleMute();
    setIsMuted(muted);
  };

  return (
    <div className="fixed top-4 right-4 z-50 flex items-center gap-2 p-2 rounded-full bg-[#3a2238]/80 backdrop-blur-md border border-[#d4af37]/40 shadow-xl text-[#f3e5ab]">
      <button
        onClick={togglePlay}
        className="p-2 rounded-full hover:bg-[#8b263e]/60 transition-colors flex items-center justify-center"
        title={isPlaying ? 'संगीत रोकें' : 'संगीत शुरू करें'}
      >
        {isPlaying ? (
          <Pause className="w-4 h-4 text-[#f8e7e7]" />
        ) : (
          <Play className="w-4 h-4 text-[#f3e5ab] fill-current" />
        )}
      </button>

      <div className="hidden sm:flex items-center gap-1.5 px-2 font-kalam text-xs text-[#e6c3c7]">
        <Music className={`w-3.5 h-3.5 text-[#d4af37] ${isPlaying ? 'animate-pulse' : ''}`} />
        <span>धीमी पियानो धुन</span>
      </div>

      <button
        onClick={toggleMute}
        className="p-2 rounded-full hover:bg-[#8b263e]/60 transition-colors flex items-center justify-center"
        title={isMuted ? 'आवाज़ चालू करें' : 'आवाज़ बंद करें'}
      >
        {isMuted ? (
          <VolumeX className="w-4 h-4 text-[#b76e79]" />
        ) : (
          <Volume2 className="w-4 h-4 text-[#f3e5ab]" />
        )}
      </button>
    </div>
  );
};

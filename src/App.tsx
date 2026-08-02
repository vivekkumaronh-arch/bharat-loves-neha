import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { StarsBackground } from './components/StarsBackground';
import { PetalsCanvas } from './components/PetalsCanvas';
import { OpeningEnvelope } from './components/OpeningEnvelope';
import { LetterContent } from './components/LetterContent';
import { ClosingSurrender } from './components/ClosingSurrender';
import { AudioPlayerControl } from './components/AudioPlayerControl';
import { pianoSynth } from './utils/audioSynth';
import { PlaybackState } from './types';

export default function App() {
  const [playbackState, setPlaybackState] = useState<PlaybackState>('envelope');

  const handleOpenEnvelope = () => {
    setPlaybackState('reading');
    pianoSynth.start();
  };

  const handleOpenFinalSurprise = () => {
    setPlaybackState('closing_surrender');
  };

  const handleReopenLetter = () => {
    setPlaybackState('reading');
  };

  return (
    <div className="min-h-screen bg-[#0f0d15] text-[#2c222e] relative overflow-x-hidden selection:bg-[#f8e7e7] selection:text-[#8b263e]">
      {/* Moving Starfield Background */}
      <StarsBackground />

      {/* Floating Petals Canvas during letter reading */}
      {playbackState === 'reading' && <PetalsCanvas density={28} />}

      {/* Subtle Audio Controller */}
      <AudioPlayerControl />

      {/* Screen Views */}
      <AnimatePresence mode="wait">
        {playbackState === 'envelope' && (
          <motion.div
            key="envelope"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.8 }}
          >
            <OpeningEnvelope onOpen={handleOpenEnvelope} />
          </motion.div>
        )}

        {playbackState === 'reading' && (
          <motion.div
            key="reading"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 1 }}
          >
            <LetterContent onOpenFinalSurprise={handleOpenFinalSurprise} />
          </motion.div>
        )}

        {playbackState === 'closing_surrender' && (
          <motion.div
            key="closing"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1 }}
          >
            <ClosingSurrender onReopenLetter={handleReopenLetter} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

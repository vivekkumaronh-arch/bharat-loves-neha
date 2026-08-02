import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Heart, RotateCcw } from 'lucide-react';
import { pianoSynth } from '../utils/audioSynth';
import { FloralCornerTopLeft, FloralCornerBottomRight } from './FloralCornerDecoration';

interface ClosingSurrenderProps {
  onReopenLetter: () => void;
}

export const ClosingSurrender: React.FC<ClosingSurrenderProps> = ({ onReopenLetter }) => {
  const [step, setStep] = useState<number>(0);

  // Timed sequence for authentic handwritten ink flow
  useEffect(() => {
    const t1 = setTimeout(() => setStep(1), 1800);
    const t2 = setTimeout(() => setStep(2), 4800);
    const t3 = setTimeout(() => setStep(3), 7800);
    const t4 = setTimeout(() => setStep(4), 10000);
    const t5 = setTimeout(() => setStep(5), 14000);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
      clearTimeout(t5);
    };
  }, []);

  useEffect(() => {
    pianoSynth.playPianoNote(220 + step * 40, 3, 0.15);
  }, [step]);

  return (
    <div className="fixed inset-0 z-40 flex flex-col items-center justify-center p-4 sm:p-6 text-center overflow-hidden">
      {/* Quiet Deep Starry Sky Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0a050d] via-[#120816] to-[#050207] pointer-events-none" />

      {/* Stage 1 to 4: Parchment Ink Writing */}
      <AnimatePresence mode="wait">
        {step < 5 && (
          <motion.div
            key="parchment_writing"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8, rotateX: 60, y: 100 }}
            transition={{ duration: 1.5, ease: 'easeInOut' }}
            className="relative w-full max-w-2xl luxury-stationery deckled-border rounded-xl p-8 sm:p-12 shadow-2xl z-10 space-y-6 text-center overflow-hidden"
          >
            <FloralCornerTopLeft />
            <FloralCornerBottomRight />

            {/* Top Ornamental Heart */}
            <div className="w-8 h-8 mx-auto rounded-full bg-[#f8e7e7] flex items-center justify-center border border-[#b76e79]/30 relative z-10">
              <Heart className="w-4 h-4 text-[#8b263e] fill-current animate-pulse" />
            </div>

            {/* Line 1 */}
            <motion.h3
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2 }}
              className="font-rozha text-3xl sm:text-4xl text-[#8b263e] relative z-10"
            >
              नेहा...
            </motion.h3>

            {/* Line 2 */}
            {step >= 1 && (
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1.2 }}
                className="font-kalam text-xl sm:text-2xl text-[#2c222e] leading-relaxed relative z-10"
              >
                "शायद इस पूरे ख़त में मैंने जितना लिखा है,
                <br />
                उससे कहीं ज़्यादा वो है जो शब्दों में कभी लिखा ही नहीं जा सकता।"
              </motion.p>
            )}

            {/* Line 3 */}
            {step >= 2 && (
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1.2 }}
                className="font-kalam text-xl sm:text-2xl text-[#8b263e] italic pt-2 relative z-10"
              >
                "तुम जहाँ भी रहो... बस हमेशा ख़ुश रहना।"
              </motion.p>
            )}

            {/* Line 4 */}
            {step >= 3 && (
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1.2 }}
                className="font-kalam text-lg sm:text-xl text-[#5c3e58] pt-2 relative z-10"
              >
                "बाक़ी, मिलने पर बातें पूरी कर लेंगे।"
              </motion.p>
            )}

            {/* Line 5: Signature */}
            {step >= 4 && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1.2 }}
                className="pt-6 border-t border-[#b76e79]/20 font-tiro text-lg text-[#8b263e] relative z-10"
              >
                — हमेशा तुम्हारा,
                <div className="font-rozha text-2xl text-[#3b2438] font-bold mt-1">
                  भारत ❤️
                </div>
              </motion.div>
            )}
          </motion.div>
        )}

        {/* Stage 5: Paper Folds, Envelope Closes, Pure Quiet Night */}
        {step >= 5 && (
          <motion.div
            key="sealed_envelope"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 2, ease: 'easeOut' }}
            className="relative z-10 flex flex-col items-center justify-center space-y-8"
          >
            {/* Sealed Envelope Container */}
            <div className="relative w-72 sm:w-80 h-48 rounded-2xl bg-gradient-to-br from-[#3b2438] via-[#2a1728] to-[#1d0f1b] border-2 border-[#b76e79]/40 shadow-2xl flex flex-col items-center justify-center p-6 border-gold-gradient">
              {/* Wax Seal Centered */}
              <motion.div
                initial={{ scale: 1.5, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 1 }}
                className="wax-seal w-16 h-16 rounded-full flex items-center justify-center text-[#fbf7ee] font-cinzel font-bold text-sm tracking-widest shadow-2xl border border-[#f8e7e7]/30"
              >
                <span>B ❤️ N</span>
              </motion.div>

              <p className="font-kalam text-sm text-[#e6c3c7] mt-4">
                पत्र सुरक्षित रख दिया गया है...
              </p>
            </div>

            <div className="text-center space-y-2 max-w-sm">
              <p className="font-dancing text-xl text-[#f3e5ab] opacity-90">
                "हवाओं में घुली एक शांत-सी शाम..."
              </p>
            </div>

            {/* Subtle option to reopen if desired */}
            <motion.button
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.7 }}
              whileHover={{ opacity: 1, scale: 1.05 }}
              onClick={onReopenLetter}
              className="mt-8 px-5 py-2 rounded-full bg-[#3a2238]/60 text-[#e6c3c7] font-tiro text-xs border border-[#b76e79]/30 flex items-center gap-2 backdrop-blur-xs cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5 text-[#d4af37]" />
              <span>पत्र फिर से पढ़ें</span>
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};


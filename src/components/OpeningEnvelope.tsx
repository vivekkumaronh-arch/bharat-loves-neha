import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Heart, MailOpen, Sparkles } from 'lucide-react';

interface OpeningEnvelopeProps {
  onOpen: () => void;
}

export const OpeningEnvelope: React.FC<OpeningEnvelopeProps> = ({ onOpen }) => {
  const [isOpenClicked, setIsOpenClicked] = useState(false);

  const handleOpen = () => {
    setIsOpenClicked(true);
    setTimeout(() => {
      onOpen();
    }, 1800);
  };

  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center p-4 z-20 text-center">
      {/* Soft Ambient Radial Glow */}
      <div className="absolute w-80 h-80 sm:w-96 sm:h-96 rounded-full bg-gradient-to-r from-[#b76e79]/20 via-[#d4af37]/15 to-[#e6e1f5]/20 blur-3xl pointer-events-none animate-pulse-glow" />

      {/* Intro Header text */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2, delay: 0.3 }}
        className="max-w-md mx-auto mb-8 px-4"
      >
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#3a2238]/60 border border-[#b76e79]/30 text-[#f8e7e7] text-xs font-tiro tracking-wider mb-4 shadow-sm backdrop-blur-md">
          <Sparkles className="w-3.5 h-3.5 text-[#d4af37] animate-spin" style={{ animationDuration: '6s' }} />
          <span>खास तुम्हारे लिए, मेरी नेहा</span>
          <Heart className="w-3.5 h-3.5 text-[#e6c3c7] fill-current" />
        </div>

        <h1 className="font-rozha text-2xl sm:text-3xl md:text-4xl text-[#fbf7ee] leading-relaxed drop-shadow-md">
          "कुछ बातें हमेशा दिल में रह जाती हैं...
        </h1>
        <p className="font-kalam text-lg sm:text-xl text-[#e6c3c7] mt-2 font-light">
          आज उन्हें तुम्हारे नाम लिख दिया। ❤️
        </p>
      </motion.div>

      {/* Envelope Card Container */}
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1, delay: 0.6 }}
        className="relative w-80 sm:w-96 h-64 sm:h-72 cursor-pointer group perspective-1000"
        onClick={!isOpenClicked ? handleOpen : undefined}
      >
        {/* Envelope Base */}
        <div className="relative w-full h-full rounded-2xl bg-gradient-to-br from-[#3b2438] via-[#2a1728] to-[#1d0f1b] border-2 border-[#b76e79]/40 shadow-2xl overflow-hidden flex flex-col justify-between p-6 transition-all duration-500 group-hover:border-[#d4af37]/60 group-hover:shadow-[0_10px_40px_rgba(212,175,55,0.25)]">
          {/* Subtle Golden Filigree Border inside */}
          <div className="absolute inset-2 border border-[#d4af37]/20 rounded-xl pointer-events-none" />

          {/* Envelope Flap Top */}
          <motion.div
            animate={isOpenClicked ? { rotateX: 180, opacity: 0.2 } : { rotateX: 0 }}
            transition={{ duration: 1, ease: 'easeInOut' }}
            className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-[#4a2e47] to-[#3b2438] border-b border-[#b76e79]/30 origin-top flex items-center justify-center shadow-lg rounded-t-2xl z-20"
            style={{ clipPath: 'polygon(0 0, 100% 0, 50% 100%)' }}
          >
            {/* Wax Seal Centered */}
            <div className="wax-seal w-16 h-16 rounded-full flex items-center justify-center text-[#fbf7ee] font-cinzel font-bold text-sm tracking-widest shadow-2xl transform transition-transform group-hover:scale-105 border border-[#f8e7e7]/30 mt-[-20px]">
              <span className="drop-shadow-md">B ❤️ N</span>
            </div>
          </motion.div>

          {/* Letter Peek inside when opening */}
          <motion.div
            animate={isOpenClicked ? { y: -60, opacity: 1 } : { y: 0, opacity: 0.9 }}
            transition={{ duration: 1.2, ease: 'easeOut' }}
            className="absolute bottom-4 left-6 right-6 h-36 bg-[#fbf7ee] rounded-t-lg p-4 shadow-inner text-left font-kalam text-xs text-[#3b2438] overflow-hidden border border-[#d4af37]/40 z-10"
          >
            <div className="opacity-80 space-y-1">
              <p className="font-bold text-[#8b263e]">मेरी प्यारी पत्नी नेहा,</p>
              <p className="line-clamp-3 leading-relaxed text-[#4a2e47]">
                बस आज यूँ ही लगा कि तुमसे थोड़ी देर बातें कर लूँ... काम का शोर तो दिन भर रहता है, पर तुम्हारे बिना शाम अधूरी सी लगती है...
              </p>
            </div>
          </motion.div>

          {/* Bottom Card Front Decoration */}
          <div className="relative z-30 mt-auto flex items-center justify-between text-xs font-tiro text-[#e6c3c7]/80 pt-2 border-t border-[#b76e79]/20">
            <span>सदा के लिए...</span>
            <span className="font-dancing text-sm text-[#d4af37]">Bharat's Heart</span>
          </div>
        </div>
      </motion.div>

      {/* Unfold Action Button */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 1 }}
        className="mt-8"
      >
        <button
          onClick={handleOpen}
          disabled={isOpenClicked}
          className="relative group px-8 py-3.5 rounded-full bg-gradient-to-r from-[#b76e79] via-[#8b263e] to-[#6a1b2d] text-[#fbf7ee] font-tiro text-lg tracking-wide font-medium shadow-xl hover:shadow-[0_0_25px_rgba(183,110,121,0.6)] transform hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300 flex items-center gap-3 border border-[#f8e7e7]/30"
        >
          <MailOpen className="w-5 h-5 text-[#f3e5ab] animate-bounce" style={{ animationDuration: '2s' }} />
          <span>{isOpenClicked ? 'पत्र खुल रहा है...' : 'खोलूँ? ❤️'}</span>
        </button>
      </motion.div>
    </div>
  );
};

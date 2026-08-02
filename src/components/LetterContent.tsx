import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { LETTER_PARAGRAPHS, MARGIN_NOTES } from '../data/letterData';
import { PaperFragmentsSection } from './PaperFragmentsSection';
import { FloralCornerTopLeft, FloralCornerBottomRight } from './FloralCornerDecoration';
import { Heart, Sparkles, BookOpen } from 'lucide-react';
import { pianoSynth } from '../utils/audioSynth';

interface LetterContentProps {
  onOpenFinalSurprise: () => void;
}

export const LetterContent: React.FC<LetterContentProps> = ({ onOpenFinalSurprise }) => {
  const [typedCount, setTypedCount] = useState<number>(1);
  const [isDone, setIsDone] = useState<boolean>(false);

  useEffect(() => {
    if (typedCount < LETTER_PARAGRAPHS.length) {
      const timer = setTimeout(() => {
        setTypedCount((prev) => prev + 1);
      }, 1400);
      return () => clearTimeout(timer);
    } else {
      setIsDone(true);
    }
  }, [typedCount]);

  const handleShowAll = () => {
    setTypedCount(LETTER_PARAGRAPHS.length);
    setIsDone(true);
  };

  const playNoteOnHover = () => {
    pianoSynth.playPianoNote(220 + Math.random() * 240, 2.5, 0.12);
  };

  return (
    <div className="relative min-h-screen py-8 sm:py-14 px-3 sm:px-6 md:px-12 z-20 max-w-3xl mx-auto">
      {/* Show full letter button if typing */}
      {!isDone && (
        <div className="fixed bottom-6 right-6 z-40">
          <button
            onClick={handleShowAll}
            className="px-4 py-2 rounded-full bg-[#3a2238]/90 text-[#f3e5ab] text-xs font-tiro border border-[#d4af37]/40 shadow-xl backdrop-blur-md hover:bg-[#8b263e] transition-colors flex items-center gap-1.5 cursor-pointer"
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>पूरा पत्र एक साथ देखें</span>
          </button>
        </div>
      )}

      {/* Main Luxury Handmade Stationery Sheet */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2 }}
        className="luxury-stationery deckled-border rounded-xl p-6 sm:p-12 md:p-16 shadow-2xl relative overflow-hidden my-4"
      >
        {/* Subtle Horizontal Paper Fold Crease */}
        <div className="paper-crease" />

        {/* Very Subtle Watercolor Corner Florals (Framing the letter) */}
        <FloralCornerTopLeft />
        <FloralCornerBottomRight />

        {/* Tiny Random Ink Blot Smudges for Handmade Realism */}
        <div className="absolute top-12 right-12 opacity-30 pointer-events-none">
          <span className="ink-blot-dot" />
        </div>
        <div className="absolute bottom-28 left-8 opacity-25 pointer-events-none">
          <span className="ink-blot-dot" style={{ width: '6px', height: '6px' }} />
        </div>

        {/* Top Header */}
        <div className="text-center mb-10 pb-6 border-b border-[#b76e79]/20 relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#f8e7e7]/80 text-[#8b263e] font-kalam text-xs mb-3 border border-[#b76e79]/30">
            <Heart className="w-3.5 h-3.5 fill-current" />
            <span>रात के सन्नाटे में लिखा पत्र</span>
          </div>

          <h2 className="font-rozha text-3xl sm:text-4xl text-[#3b2438] tracking-wide">
            मेरी प्रिय पत्नी नेहा ❤️
          </h2>
          <p className="font-dancing text-lg text-[#b76e79] mt-1">
            — Bharat's Heart
          </p>
        </div>

        {/* Continuous Handwritten Paragraphs Flow */}
        <div className="space-y-8 relative z-10">
          {LETTER_PARAGRAPHS.slice(0, typedCount).map((p) => (
            <motion.div
              key={p.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9 }}
              className="relative group"
            >
              <p
                onMouseEnter={playNoteOnHover}
                className={`font-kalam text-lg sm:text-xl text-[#2c222e] leading-relaxed tracking-wide hover:text-[#8b263e] transition-colors cursor-default ${
                  p.hasUnderline ? 'handwritten-underline' : ''
                }`}
              >
                {p.text}
              </p>

              {/* Handwritten Margin Note if present */}
              {p.marginNote && (
                <div className="mt-2 sm:mt-0 sm:absolute sm:-right-24 sm:top-0 sm:w-28 font-dancing text-xs sm:text-sm text-[#b76e79] italic opacity-85 group-hover:opacity-100 transition-opacity pointer-events-none">
                  ✎ {p.marginNote}
                </div>
              )}
            </motion.div>
          ))}
        </div>

        {/* Scattered Mini Margin Quotes */}
        <div className="my-10 p-4 rounded-xl bg-[#f8e7e7]/40 border border-[#b76e79]/20 text-center space-y-2 relative z-10">
          {MARGIN_NOTES.slice(0, 3).map((mn) => (
            <p key={mn.id} className="font-kalam text-sm text-[#8b263e] italic">
              ✨ "{mn.text}"
            </p>
          ))}
        </div>

        {/* Paper Fragments and Universal Feelings */}
        {isDone && <PaperFragmentsSection />}

        {/* Final Surprise Action Button */}
        {isDone && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="mt-14 pt-8 border-t border-[#b76e79]/30 text-center relative z-10"
          >
            <button
              onClick={onOpenFinalSurprise}
              className="relative group px-10 py-4 sm:py-5 rounded-full bg-gradient-to-r from-[#d4af37] via-[#b76e79] to-[#8b263e] text-[#fbf7ee] font-rozha text-lg sm:text-xl tracking-wider shadow-[0_0_30px_rgba(212,175,55,0.4)] hover:shadow-[0_0_50px_rgba(212,175,55,0.7)] transition-all duration-300 flex items-center gap-3 mx-auto border-2 border-[#f3e5ab]/50 animate-pulse-glow cursor-pointer"
            >
              <Sparkles className="w-5 h-5 text-[#f3e5ab] animate-spin" style={{ animationDuration: '6s' }} />
              <span>दिल की आख़िरी बात ❤️</span>
              <Heart className="w-5 h-5 text-[#f8e7e7] fill-current" />
            </button>
            <p className="font-kalam text-xs text-[#6e4e6a] mt-3">
              (नेहा, इस बटन पर टैप करके आख़िरी पन्ना देखो...)
            </p>
          </motion.div>
        )}
      </motion.div>
    </div>
  );
};


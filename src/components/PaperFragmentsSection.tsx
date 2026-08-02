import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { EMOTION_NOTES, PAPER_FRAGMENTS } from '../data/letterData';
import { EmotionNote, PaperFragment } from '../types';
import { Sparkles, X, Heart, FileText, Bookmark, Feather } from 'lucide-react';

export const PaperFragmentsSection: React.FC = () => {
  const [activeEmotion, setActiveEmotion] = useState<EmotionNote | null>(null);
  const [activeFragment, setActiveFragment] = useState<PaperFragment | null>(null);

  const getFragmentIcon = (type: PaperFragment['type']) => {
    switch (type) {
      case 'folded_note':
        return <FileText className="w-4 h-4 text-[#8b263e]" />;
      case 'paper_slip':
        return <Bookmark className="w-4 h-4 text-[#b76e79]" />;
      case 'diary_fragment':
        return <Feather className="w-4 h-4 text-[#d4af37]" />;
      case 'wax_sealed_slip':
        return <Heart className="w-4 h-4 text-[#8b263e]" />;
    }
  };

  return (
    <div className="my-12 space-y-12 relative z-10">
      {/* SECTION 1: Universal Emotion Notes (Emotion-based handwritten notes) */}
      <div>
        <div className="text-center mb-6">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#f8e7e7]/80 text-[#8b263e] font-tiro text-xs border border-[#b76e79]/30">
            <Sparkles className="w-3.5 h-3.5 text-[#d4af37]" />
            <span>मन के कुछ ख़ामोश ख़याल</span>
          </span>
          <h3 className="font-rozha text-2xl text-[#3b2438] mt-2">
            अधूरी बातें, गहरा अहसास
          </h3>
          <p className="font-kalam text-xs text-[#6e4e6a] mt-1">
            (पन्नों पर लिखे इन ख़यालों पर टैप करके देखो...)
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {EMOTION_NOTES.map((note) => (
            <motion.div
              key={note.id}
              whileHover={{ y: -3, rotate: -0.5 }}
              onClick={() => setActiveEmotion(note)}
              className="p-5 rounded-2xl bg-[#faf6ed]/90 border border-[#d4af37]/40 shadow-xs hover:shadow-md hover:border-[#b76e79] transition-all cursor-pointer relative overflow-hidden group"
            >
              <div className="flex items-center justify-between mb-1">
                <span className="font-rozha text-lg text-[#8b263e] group-hover:text-[#3b2438] transition-colors">
                  {note.tagline}
                </span>
                <span className="text-[10px] font-kalam text-[#b76e79] opacity-70">
                  ✎ handwritten
                </span>
              </div>
              <p className="font-kalam text-base text-[#2c222e] leading-snug mb-2">
                "{note.feeling}"
              </p>
              <p className="font-kalam text-xs text-[#6e4e6a] line-clamp-1 italic">
                {note.reflection}
              </p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* SECTION 2: Paper Fragments (Physical Keepsake Slips) */}
      <div>
        <div className="text-center mb-6">
          <h4 className="font-tiro text-lg font-bold text-[#3b2438]">
            काग़ज़ के टुकड़े और पुरानी पंक्तियाँ
          </h4>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
          {PAPER_FRAGMENTS.map((fragment) => (
            <motion.div
              key={fragment.id}
              whileHover={{ scale: 1.03, rotate: 1 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => setActiveFragment(fragment)}
              className="p-4 rounded-xl bg-[#fbf7ee] border border-[#d4af37]/40 shadow-sm cursor-pointer flex flex-col items-center text-center hover:border-[#b76e79] transition-all relative group overflow-hidden"
            >
              {/* Paper Fold Crease Simulation */}
              <div className="absolute top-0 right-0 w-5 h-5 bg-[#e5d9c5]/80 shadow-xs transform rotate-45 translate-x-2.5 -translate-y-2.5 pointer-events-none" />

              <div className="w-9 h-9 rounded-full bg-[#f8e7e7] flex items-center justify-center border border-[#b76e79]/30 mb-2 group-hover:scale-110 transition-transform">
                {getFragmentIcon(fragment.type)}
              </div>

              <h5 className="font-tiro text-xs font-bold text-[#3b2438] mb-0.5">
                {fragment.title}
              </h5>
              <span className="font-kalam text-[10px] text-[#8c6b88]">
                {fragment.subtitle}
              </span>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Modal for Emotion Note */}
      <AnimatePresence>
        {activeEmotion && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-md p-6 sm:p-8 rounded-2xl luxury-stationery shadow-2xl text-center border-2 border-[#d4af37]/40"
            >
              <button
                onClick={() => setActiveEmotion(null)}
                className="absolute top-4 right-4 p-2 rounded-full bg-[#f8e7e7] text-[#8b263e] hover:bg-[#8b263e] hover:text-[#f8e7e7] transition-colors"
              >
                <X className="w-4 h-4" />
              </button>

              <span className="font-dancing text-xl text-[#d4af37] block mb-1">
                {activeEmotion.tagline}
              </span>

              <p className="font-kalam text-xl text-[#8b263e] leading-relaxed font-bold mb-4">
                "{activeEmotion.feeling}"
              </p>

              <p className="font-kalam text-base text-[#2c222e] leading-relaxed mb-6">
                {activeEmotion.reflection}
              </p>

              <div className="pt-4 border-t border-[#b76e79]/20 font-kalam text-xs text-[#8b263e]">
                — दिल से लिखा एक सच ❤️
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Modal for Paper Fragment */}
      <AnimatePresence>
        {activeFragment && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-md p-6 sm:p-8 rounded-2xl luxury-stationery shadow-2xl text-center border-2 border-[#b76e79]/40"
            >
              <button
                onClick={() => setActiveFragment(null)}
                className="absolute top-4 right-4 p-2 rounded-full bg-[#f8e7e7] text-[#8b263e] hover:bg-[#8b263e] hover:text-[#f8e7e7] transition-colors"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="w-10 h-10 mx-auto mb-2 rounded-full bg-[#f8e7e7] flex items-center justify-center border border-[#b76e79]/40">
                {getFragmentIcon(activeFragment.type)}
              </div>

              <h4 className="font-rozha text-2xl text-[#8b263e] mb-0.5">
                {activeFragment.title}
              </h4>
              <p className="font-dancing text-sm text-[#d4af37] mb-4">
                {activeFragment.subtitle}
              </p>

              <p className="font-kalam text-lg text-[#2c222e] leading-relaxed mb-6">
                "{activeFragment.content}"
              </p>

              {activeFragment.handwrittenFootnote && (
                <div className="pt-4 border-t border-[#b76e79]/20 font-kalam text-xs text-[#8b263e] italic">
                  ✎ {activeFragment.handwrittenFootnote}
                </div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

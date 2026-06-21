import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  BookOpen, 
  ChevronLeft, 
  ChevronRight, 
  Award, 
  RotateCcw, 
  Sparkles, 
  Wrench, 
  Settings, 
  Volume2, 
  VolumeX,
  Compass,
  ArrowRight
} from 'lucide-react';
import { storyData, StoryPage } from './data/story';
import CosmicPuzzles from './components/CosmicPuzzles';

export default function App() {
  const [currentPageIndex, setCurrentPageIndex] = useState<number>(-1); // -1 is the cover page
  const [solvedPages, setSolvedPages] = useState<Record<number, boolean>>({});
  const [isAudioMuted, setIsAudioMuted] = useState<boolean>(true);
  const [soundPulse, setSoundPulse] = useState<boolean>(false);

  // Mark current page as solved
  const handleSolvePage = (pageNumber: number) => {
    setSolvedPages((prev) => ({ ...prev, [pageNumber]: true }));
    // Trigger a light tactile success chime visually
    setSoundPulse(true);
    setTimeout(() => setSoundPulse(false), 1200);
  };

  // Check if current page is solved
  const isPageSolved = (pageNumber: number) => {
    return !!solvedPages[pageNumber];
  };

  // Progress calculations
  const totalPages = storyData.length;
  const numSolved = Object.keys(solvedPages).filter(k => solvedPages[Number(k)]).length;
  const syncPercentage = Math.round((numSolved / totalPages) * 100);

  // Jump page
  const goToNextPage = () => {
    if (currentPageIndex < totalPages - 1) {
      setCurrentPageIndex((prev) => prev + 1);
    }
  };

  const goToPrevPage = () => {
    if (currentPageIndex > -1) {
      setCurrentPageIndex((prev) => prev - 1);
    }
  };

  const resetJourney = () => {
    setCurrentPageIndex(-1);
    setSolvedPages({});
  };

  // Render static SVG or mock illustration canvas for pages that don't have custom watercolor paths
  const renderIllustration = (page: StoryPage) => {
    if (page.imageSrc) {
      return (
        <div className="relative rounded-2xl overflow-hidden border border-white/10 aspect-[4/3] bg-slate-950">
          <img 
            src={page.imageSrc} 
            alt={page.title} 
            className="w-full h-full object-cover shadow-2xl transition duration-500 hover:scale-105"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-80" />
          <div className="absolute bottom-3 left-4 right-4 bg-[#0B1026]/90 border border-[#FFD700]/20 p-2.5 rounded-xl backdrop-blur-md">
            <span className="font-mono text-[10px] tracking-widest text-[#FFD700] uppercase font-semibold">Watercolor Scan • Maeve's Logbook</span>
          </div>
        </div>
      );
    }

    // Dynamic SVGs
    return (
      <div className="rounded-2xl border border-white/10 aspect-[4/3] bg-gradient-to-br from-[#0B1026] via-[#1A1F4D] to-[#0B1026] flex flex-col items-center justify-center p-6 relative overflow-hidden">
        {/* Watercolor Glows */}
        <div className="absolute top-10 left-10 w-44 h-44 bg-[#4FD1C5] rounded-full mix-blend-screen filter blur-[40px] opacity-10" />
        <div className="absolute bottom-10 right-10 w-52 h-52 bg-[#FFD700] rounded-full mix-blend-overlay filter blur-[50px] opacity-10" />

        {page.puzzleType === 'reverse_flow' && (
          <svg className="w-40 h-40 text-[#4FD1C5] stroke-[1.2]" viewBox="0 0 100 100" fill="none">
            {/* Clock Tower Gear */}
            <motion.g animate={{ rotate: -180 }} transition={{ repeat: Infinity, duration: 15, ease: "linear" }}>
              <circle cx="50" cy="50" r="30" stroke="currentColor" strokeWidth="1.5" strokeDasharray="3 3" />
              {[...Array(12)].map((_, i) => (
                <line 
                  key={i} 
                  x1="50" y1="12" x2="50" y2="20" 
                  transform={`rotate(${i * 30} 50 50)`} 
                  stroke="currentColor" 
                  strokeWidth="2" 
                />
              ))}
            </motion.g>
            {/* Hour hands going counter-clockwise */}
            <motion.line 
              x1="50" y1="50" x2="50" y2="28" 
              stroke="#FFD700" strokeWidth="2.5" strokeLinecap="round" 
              animate={{ rotate: -360 }}
              transition={{ repeat: Infinity, duration: 8, ease: "linear" }}
            />
            {/* Reversed Fountain Stream representation */}
            <motion.path 
              d="M 20,80 Q 50,30 80,80" 
              stroke="#4FD1C5" strokeWidth="1.5" strokeDasharray="2 3"
              className="opacity-40"
            />
            <circle cx="50" cy="50" r="6" fill="#0B1026" stroke="currentColor" strokeWidth="1.5" />
          </svg>
        )}

        {page.puzzleType === 'sail_glider' && (
          <svg className="w-44 h-44 stroke-[1.2] text-[#4FD1C5]" viewBox="0 0 100 100" fill="none">
            {/* Celestial stars */}
            <circle cx="15" cy="20" r="1.5" fill="#FFD700" />
            <circle cx="85" cy="25" r="1" fill="#fff" />
            <circle cx="75" cy="80" r="2" fill="#FFD700" className="animate-ping" style={{ animationDuration: '3s' }} />

            {/* Sail Glider Wings */}
            <motion.g
              animate={{ y: [-3, 3, -3] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
            >
              {/* Main wing bar */}
              <line x1="20" y1="50" x2="80" y2="50" stroke="currentColor" strokeWidth="2" />
              {/* Sail arches */}
              <path d="M 20,50 Q 50,15 80,50" stroke="#FFD700" strokeWidth="1.5" fill="rgba(255, 215, 0, 0.05)" />
              {/* Cabin pod */}
              <rect x="44" y="50" width="12" height="16" rx="3" fill="#0B1026" stroke="currentColor" strokeWidth="1.5" />
              {/* Rear Propeller */}
              <motion.g animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }} transform="origin-center">
                <line x1="50" y1="66" x2="50" y2="78" stroke="#4FD1C5" strokeWidth="2" />
              </motion.g>
            </motion.g>
          </svg>
        )}

        {page.puzzleType === 'gear_labyrinth' && (
          <svg className="w-40 h-40 stroke-[1.2] text-slate-500" viewBox="0 0 100 100" fill="none">
            {/* Interlaced Space Channels */}
            <circle cx="50" cy="50" r="42" stroke="#334155" strokeWidth="1" />
            <circle cx="50" cy="50" r="32" stroke="#FFD700" strokeWidth="1.5" strokeDasharray="6 4" className="opacity-70" />
            <circle cx="50" cy="50" r="22" stroke="#334155" strokeWidth="1" />

            {/* Floating golden obstacle elements */}
            <motion.g animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 25, ease: "linear" }} style={{ transformOrigin: '50px 50px' }}>
              <circle cx="50" cy="18" r="4" fill="#FFD700" />
              <circle cx="50" cy="82" r="5" fill="#4FD1C5" />
              <rect x="15" y="47" width="6" height="6" rx="1.5" fill="#ca8a04" />
            </motion.g>

            {/* Traveler node */}
            <motion.polygon 
              points="47,44 53,44 50,36" 
              fill="#FFD700"
              className="shadow-2xl"
              animate={{ y: [-1, 1, -1] }}
            />
          </svg>
        )}

        {page.puzzleType === 'meteorite_inspection' && (
          <svg className="w-40 h-40 text-[#4FD1C5] stroke-[1.2]" viewBox="0 0 100 100" fill="none">
            {/* Locked Teeth Close-up */}
            <line x1="10" y1="80" x2="90" y2="80" stroke="#334155" strokeWidth="2" />
            {/* Gear A (Left) */}
            <path d="M 20,80 L 30,50 L 45,50 L 50,80" stroke="#FFD700" strokeWidth="1.5" fill="rgba(255, 215, 0, 0.1)" />
            {/* Meteorite wedged */}
            <motion.path 
              d="M 42,42 L 58,40 L 62,56 L 46,58 Z" 
              fill="#1A1F4D" 
              stroke="#4FD1C5" 
              strokeWidth="2"
              animate={{ scale: [1, 1.04, 1] }}
              transition={{ repeat: Infinity, duration: 1.5 }}
            />
            {/* Laser scanning beam */}
            <motion.line 
              x1="5" y1="50" x2="95" y2="50" 
              stroke="#FFD700" strokeWidth="1"
              animate={{ y: [35, 65, 35] }}
              transition={{ repeat: Infinity, duration: 3, ease: 'easeInOut' }}
            />
            <span className="absolute top-2 left-3 font-mono text-[8px] text-[#4FD1C5] tracking-widest uppercase">SONIC FOCUS MATRIX</span>
          </svg>
        )}

        {page.puzzleType === 'mechanical_lever' && (
          <svg className="w-40 h-40 text-[#FFD700] stroke-[1.2]" viewBox="0 0 100 100" fill="none">
            {/* Ground */}
            <line x1="10" y1="75" x2="90" y2="75" stroke="#334155" strokeWidth="1.5" />
            {/* Fulcrum triangular */}
            <polygon points="70,75 75,65 80,75" fill="#4FD1C5" stroke="#4FD1C5" strokeWidth="1" />
            {/* Leverage bar */}
            <line x1="15" y1="64" x2="85" y2="67" stroke="currentColor" strokeWidth="2.5" />
            {/* Giant Rock */}
            <circle cx="83" cy="55" r="10" fill="#1A1F4D" stroke="#FFD700" strokeWidth="1.5" />
            {/* Mechanical vector arrow */}
            <motion.path 
              d="M 18,34 L 18,58 M 14,50 L 18,58 L 22,50" 
              stroke="#4FD1C5" strokeWidth="1.5" strokeLinecap="round"
              animate={{ y: [-5, 5, -5] }}
              transition={{ repeat: Infinity, duration: 1.5 }}
            />
          </svg>
        )}

        {page.puzzleType === 'celestial_synchronizer' && (
          <svg className="w-44 h-44 text-[#FFD700] stroke-[1.2]" viewBox="0 0 100 100" fill="none">
            {/* Planetary Rings */}
            <ellipse cx="50" cy="50" rx="35" ry="12" stroke="#334155" strokeWidth="1" />
            <ellipse cx="50" cy="50" rx="45" ry="16" stroke="#475569" strokeWidth="1" />
            {/* Inner Core Gear */}
            <motion.g animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 16, ease: "linear" }}>
              <circle cx="50" cy="50" r="18" stroke="#4FD1C5" strokeWidth="1.5" />
              {[...Array(6)].map((_, i) => (
                <line 
                  key={i} 
                  x1="50" y1="26" x2="50" y2="32" 
                  transform={`rotate(${i * 60} 50 50)`} 
                  stroke="#4FD1C5" 
                  strokeWidth="2" 
                />
              ))}
            </motion.g>
            {/* Star sparkle core */}
            <circle cx="50" cy="50" r="4" fill="#FFD700" className="animate-ping" />
          </svg>
        )}

        {page.puzzleType === 'golden_watch' && (
          <svg className="w-40 h-40 text-[#4FD1C5] stroke-[1.2]" viewBox="0 0 100 100" fill="none">
            {/* Pocket watch round frame */}
            <circle cx="50" cy="53" r="34" stroke="currentColor" strokeWidth="2" fill="rgba(79, 209, 197, 0.02)" />
            <rect x="46" y="10" width="8" height="9" rx="1.5" fill="currentColor" />
            <circle cx="50" cy="12" r="3" fill="#0B1026" />
            {/* Watch Dial ticks */}
            {[...Array(12)].map((_, i) => {
              const theta = (i * 30 * Math.PI) / 180;
              return (
                <circle 
                  key={i} 
                  cx={50 + 29 * Math.cos(theta)} 
                  cy={53 + 29 * Math.sin(theta)} 
                  r="1" 
                  fill="#FFD700" 
                />
              );
            })}
            {/* Balance Wheel spiral */}
            <motion.path 
              d="M 50,53 Q 54,49 52,45 T 46,51 T 56,58" 
              stroke="#FFD700" strokeWidth="1.5" 
              animate={{ rotate: [0, 45, -45, 0] }}
              transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
              style={{ transformOrigin: '50px 53px' }}
            />
          </svg>
        )}

        <div className="absolute bottom-3 text-[9px] font-mono text-[#FFD700]/70 tracking-[0.2em] uppercase font-semibold">
          Editorial Vector Canvas
        </div>
      </div>
    );
  };

  // Extract Drop Cap characters for elegant editorial text layout
  const renderStoryText = (text: string) => {
    if (!text) return null;
    const firstChar = text.charAt(0);
    const rest = text.substring(1);
    return (
      <p className="font-serif text-slate-200 text-[17px] leading-relaxed tracking-wide">
        <span className="text-5xl float-left mr-3 mt-1.5 font-serif font-bold text-[#FFD700] leading-none">
          {firstChar}
        </span>
        {rest}
      </p>
    );
  };

  return (
    <div className="min-h-screen bg-[#0B1026] text-slate-100 flex flex-col font-sans relative selection:bg-[#4FD1C5]/30 selection:text-white">
      
      {/* Success pulse feedback */}
      {soundPulse && (
        <div className="absolute inset-0 pointer-events-none bg-[#4FD1C5]/5 border-4 border-[#4FD1C5]/30 z-50 animate-ping" />
      )}

      {/* Narrative Metadata Header */}
      <header className="h-20 px-6 sm:px-10 flex items-center justify-between border-b border-white/5 bg-[#0B1026]/80 backdrop-blur-md relative z-30 sticky top-0">
        <div className="flex flex-col">
          <span className="text-[10px] uppercase tracking-[0.3em] text-[#FFD700] opacity-60">Project / Children's Literature</span>
          <h1 className="text-xl sm:text-2xl font-serif italic text-[#FFD700] tracking-wide">The Clockwork Nebula</h1>
        </div>

        <div className="flex items-center gap-4 sm:gap-8">
          <div className="hidden sm:flex flex-col items-end">
            <span className="text-[10px] uppercase tracking-[0.2em] opacity-40">Reader Mode</span>
            <span className="text-xs font-semibold uppercase tracking-widest text-[#4FD1C5]">Immersive Editorial Canvas</span>
          </div>

          {/* Mute toggle button */}
          <button
              onClick={() => setIsAudioMuted(!isAudioMuted)}
              className="p-2 rounded-full border border-white/10 bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white transition-all text-xs flex items-center gap-1.5 font-mono"
              title={isAudioMuted ? "Enable sound visualizer pulses" : "Mute visualizer pulses"}
            >
              {isAudioMuted ? (
                <VolumeX className="w-4 h-4 text-slate-400" />
              ) : (
                <Volume2 className="w-4 h-4 text-[#4FD1C5] animate-pulse" />
              )}
          </button>

          {currentPageIndex > -1 && (
            <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full border border-white/10 flex items-center justify-center font-serif text-[#FFD700] text-sm sm:text-base font-bold bg-[#1A1F4D]/30 shadow-inner">
              {currentPageIndex + 1}
            </div>
          )}
        </div>
      </header>

      {/* Main Container body */}
      <main className="flex-1 flex flex-col items-center justify-center px-4 py-8 sm:py-12 max-w-7xl w-full mx-auto relative z-10">
        <AnimatePresence mode="wait">
          {currentPageIndex === -1 ? (
            /* ==================================================================
               COVER PAGE
               ================================================================== */
            <motion.div
              key="cover"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.5 }}
              className="w-full max-w-5xl bg-gradient-to-br from-[#0B1026] via-[#1A1F4D] to-[#0B1026] border border-white/10 rounded-3xl p-6 sm:p-10 shadow-3xl flex flex-col lg:flex-row gap-8 items-center backdrop-blur-md relative overflow-hidden"
            >
              {/* Decorative glows */}
              <div className="absolute top-20 left-20 w-80 h-80 bg-[#4FD1C5] rounded-full mix-blend-screen filter blur-[80px] opacity-10" />
              <div className="absolute bottom-20 right-10 w-96 h-96 bg-[#FFD700] rounded-full mix-blend-overlay filter blur-[120px] opacity-10" />

              {/* Cover Art Image */}
              <div className="w-full lg:w-1/2 flex justify-center">
                <div className="relative max-w-md w-full aspect-[4/3] rounded-2xl overflow-hidden border border-[#FFD700]/30 shadow-3xl transform -rotate-1 hover:rotate-0 transition-transform duration-500">
                  <img
                    src="/src/assets/images/nebula_cover_art_1782019024359.jpg"
                    alt="The Clockwork Nebula Cover Illustration"
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B1026] via-transparent to-transparent opacity-80" />
                  <div className="absolute inset-x-4 bottom-4 bg-[#0B1026]/90 border border-[#FFD700]/20 p-2 text-center rounded-xl backdrop-blur-md">
                    <span className="font-mono text-[9px] tracking-[0.2em] text-[#FFD700] uppercase font-bold">Fig. 1.1: The Celestial Clockwork</span>
                  </div>
                </div>
              </div>

              {/* Cover text & introductory badge */}
              <div className="w-full lg:w-1/2 flex flex-col justify-center text-center lg:text-left">
                <span className="text-[10px] uppercase tracking-[0.3em] text-[#4FD1C5] font-semibold mb-2 block">
                  Interactive Educational Story
                </span>

                <h2 className="text-4xl sm:text-5xl font-light text-white mb-6 tracking-tight leading-none font-sans">
                  The Clockwork <span className="font-serif italic text-[#FFD700]">Nebula</span>
                </h2>

                <p className="text-slate-300 font-serif text-lg leading-relaxed mb-6">
                  Join <strong className="text-[#FFD700] font-bold">Maeve</strong>, a young apprentice mechanic, on an immersive flight through the constellation gears. Learn how simple physical movements translate directly into universal outcomes.
                </p>

                <div className="border-l-2 border-[#FFD700]/30 pl-4 py-1 mb-8 text-left">
                  <p className="text-xs text-slate-400 font-mono tracking-widest uppercase mb-1">Theme Insight</p>
                  <p className="text-sm font-serif italic text-slate-300 leading-relaxed">
                    "Every physical movement has its source, and every jam commands an echo. Fix the stars to correct local time."
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                  <button
                    onClick={() => setCurrentPageIndex(0)}
                    className="px-8 py-3.5 bg-[#FFD700] text-[#0B1026] hover:bg-[#ffe033] font-bold rounded-full shadow-lg shadow-[#FFD700]/20 transition-all flex items-center justify-center gap-2 group transform active:scale-95 text-xs uppercase tracking-widest"
                  >
                    Open Storybook <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </button>
                  <button
                    onClick={() => setCurrentPageIndex(0)}
                    className="px-6 py-3.5 bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-semibold uppercase tracking-widest text-slate-300 rounded-full transition-all flex items-center justify-center"
                  >
                    Examine Diagnostics
                  </button>
                </div>
              </div>
            </motion.div>
          ) : (
            /* ==================================================================
               BOOK READER PAGE CHASSIS (Immersive Editorial Grid)
               ================================================================== */
            <motion.div
              key="book-container"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="w-full"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                
                {/* LEFT: STORYBOARD SCROLL PANEL (7 Columns) */}
                <div className="lg:col-span-7 flex flex-col gap-6">
                  <div className="bg-[#0B1026] border border-white/5 rounded-3xl p-6 sm:p-10 shadow-2xl relative overflow-hidden flex flex-col justify-between h-full min-h-[580px] backdrop-blur-md">
                    
                    <div>
                      {/* Top bar pagination */}
                      <div className="flex justify-between items-center text-xs font-mono text-slate-500 pb-4 mb-6 border-b border-white/5">
                        <span className="tracking-[0.1em] uppercase">Chapter {storyData[currentPageIndex].pageNumber} of {totalPages}</span>
                        <div className="flex items-center gap-1.5 text-[#FFD700]">
                          <BookOpen className="w-3.5 h-3.5" />
                          <span className="font-serif italic text-xs">Maeve's Tinkering Log</span>
                        </div>
                      </div>

                      {/* Title and Sublabel */}
                      <div className="space-y-1 mb-6">
                        <span className="font-serif italic text-[#4FD1C5] text-lg">Section {storyData[currentPageIndex].pageNumber}</span>
                        <h2 className="text-3xl sm:text-4xl font-light leading-tight tracking-tight text-white font-sans">
                          {storyData[currentPageIndex].title.replace(/^\d+\.\s*/, '')}
                        </h2>
                      </div>

                      {/* Main Illustration frame */}
                      <div className="mb-8">
                        {renderIllustration(storyData[currentPageIndex])}
                      </div>

                      {/* Editorial Drop Cap Story Text */}
                      <div className="font-sans text-slate-300 text-base leading-relaxed mb-6">
                        {renderStoryText(storyData[currentPageIndex].storyText)}
                      </div>
                    </div>

                    {/* Bottom navigational bar & progress ticks */}
                    <div className="mt-8 pt-4 border-t border-white/5 flex items-center justify-between">
                      <button
                        onClick={goToPrevPage}
                        className="px-6 py-2.5 bg-white/5 border border-white/10 hover:bg-white/10 text-slate-300 hover:text-white text-xs uppercase tracking-widest rounded-full transition-all flex items-center gap-1.5 focus:outline-none"
                      >
                        <ChevronLeft className="w-4 h-4" /> Previous
                      </button>

                      {currentPageIndex === totalPages - 1 ? (
                        <button
                          onClick={resetJourney}
                          className="px-6 py-2.5 bg-[#FFD700] text-[#0B1026] hover:bg-[#ffe033] text-xs font-bold uppercase tracking-widest rounded-full transition-all flex items-center gap-1.5 focus:outline-none"
                        >
                          Reset Adventure <RotateCcw className="w-4 h-4" />
                        </button>
                      ) : (
                        <button
                          onClick={goToNextPage}
                          disabled={!isPageSolved(storyData[currentPageIndex].pageNumber)}
                          className={`px-7 py-2.5 text-xs font-bold uppercase tracking-widest rounded-full transition-all flex items-center gap-1.5 focus:outline-none ${
                            isPageSolved(storyData[currentPageIndex].pageNumber)
                              ? 'bg-[#FFD700] text-[#0B1026] hover:bg-[#ffe033] hover:shadow-lg'
                              : 'bg-white/5 text-slate-500 border border-white/5 cursor-not-allowed'
                          }`}
                        >
                          Next Chapter <ChevronRight className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Lesson of Cause & Effect Callout */}
                  <div className="bg-[#1A1F4D]/30 border border-white/5 p-6 rounded-2xl flex items-start gap-4">
                    <div className="p-3 rounded-full bg-[#4FD1C5]/10 border border-[#4FD1C5]/20 text-[#4FD1C5] shrink-0">
                      <Compass className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-[#4FD1C5] font-serif italic text-base mb-1">
                        Maeve's Tinkering Notebook • Physical Cause & Effect
                      </h4>
                      <p className="text-slate-300 text-sm leading-relaxed">
                        {storyData[currentPageIndex].causeAndEffectLesson}
                      </p>
                    </div>
                  </div>
                </div>

                {/* RIGHT: INTERACTIVE DIAGNOSTIC WORKSHOP (5 Columns) */}
                <div className="lg:col-span-5 flex flex-col gap-6 lg:sticky lg:top-24">
                  
                  {/* The interactive diagnostic module component */}
                  <div className="flex flex-col gap-2">
                    <div className="flex items-center gap-2 px-1 mb-1">
                      <Wrench className="w-4 h-4 text-[#FFD700]" />
                      <h4 className="font-mono text-xs uppercase tracking-[0.2em] text-[#FFD700] font-bold">
                        {storyData[currentPageIndex].interactiveTitle}
                      </h4>
                    </div>

                    <CosmicPuzzles
                      puzzleType={storyData[currentPageIndex].puzzleType}
                      isSolved={isPageSolved(storyData[currentPageIndex].pageNumber)}
                      onSolve={() => handleSolvePage(storyData[currentPageIndex].pageNumber)}
                    />

                    {/* Hint guide balloon */}
                    <div className="mt-2 bg-[#1A1F4D]/20 border border-white/5 p-4 rounded-2xl text-xs text-slate-400 italic leading-relaxed">
                      💡 <strong>Tinker's Tip:</strong> {storyData[currentPageIndex].interactiveHint}
                    </div>
                  </div>

                  {/* Complete summary certificate of physical laws */}
                  <div className="bg-[#0B1026] border border-white/5 p-5 rounded-2xl">
                    <span className="font-mono text-[9px] text-slate-500 tracking-widest uppercase block mb-3">Sync Status Register</span>
                    <ul className="space-y-2 font-mono text-[10px] text-slate-400">
                      {storyData.map((v, i) => (
                        <li key={i} className="flex items-center justify-between border-b border-white/5 pb-1 last:border-0 last:pb-0">
                          <div className="flex items-center gap-2">
                            <span className={`h-1.5 w-1.5 rounded-full ${isPageSolved(v.pageNumber) ? "bg-[#4FD1C5] shadow-[0_0_8px_#4FD1C5]" : "bg-white/10"}`} />
                            <span className={isPageSolved(v.pageNumber) ? "text-[#4FD1C5] font-semibold" : "text-slate-500"}>
                              Ch. {v.pageNumber}: {v.title.replace(/^\d+\.\s*/, '')}
                            </span>
                          </div>
                          <span className={`text-[9px] ${isPageSolved(v.pageNumber) ? "text-[#4FD1C5] font-bold" : "text-slate-600"}`}>
                            {isPageSolved(v.pageNumber) ? "RESOLVED" : "BLOCKED"}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                </div>

              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Footer: Editorial Navigation Strip */}
      <footer className="px-6 sm:px-10 py-8 bg-[#070B1A] border-t border-white/5 mt-12 flex flex-col md:flex-row gap-6 items-center justify-between">
        <div className="flex gap-2 sm:gap-3">
          {/* Progress Indicators */}
          {storyData.map((v, i) => {
            const isActive = i === currentPageIndex;
            const isSolved = isPageSolved(v.pageNumber);
            let barColor = "bg-white/5";
            if (isActive) {
              barColor = "bg-[#FFD700] shadow-[0_0_10px_#FFD700]";
            } else if (isSolved) {
              barColor = "bg-[#4FD1C5]";
            } else if (i < currentPageIndex) {
              barColor = "bg-[#4FD1C5]/40";
            }
            return (
              <div key={i} className="w-8 sm:w-12 h-1 bg-white/10 rounded-full overflow-hidden transition-all">
                <div className={`h-full w-full ${barColor} transition-all duration-300`} />
              </div>
            );
          })}
        </div>

        <div className="flex gap-8 items-center text-[10px] uppercase tracking-[0.2em] text-slate-400">
          <span>Concept: Logic, Cause & Effect</span>
          <span>{currentPageIndex > -1 ? `Page ${currentPageIndex + 1} / 10` : 'Cover Page'}</span>
        </div>
      </footer>
    </div>
  );
}


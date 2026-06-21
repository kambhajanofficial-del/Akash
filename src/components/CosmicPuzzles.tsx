import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Wrench, 
  Settings, 
  RotateCcw, 
  Zap, 
  Wind, 
  Navigation, 
  Activity, 
  TrendingUp, 
  Clock, 
  Sparkles,
  CheckCircle,
  HelpCircle,
  ChevronRight,
  TrendingDown
} from 'lucide-react';

interface PuzzleProps {
  puzzleType: string;
  onSolve: () => void;
  isSolved: boolean;
}

export default function CosmicPuzzles({ puzzleType, onSolve, isSolved }: PuzzleProps) {
  const onSolveRef = useRef(onSolve);
  
  // Keep the ref updated with the latest onSolve reference
  useEffect(() => {
    onSolveRef.current = onSolve;
  }, [onSolve]);

  // Provide a stable callback to child components
  const stableOnSolve = useCallback(() => {
    onSolveRef.current();
  }, []);

  return (
    <div className="bg-slate-900/90 border border-amber-500/30 rounded-2xl p-5 shadow-2xl relative overflow-hidden backdrop-blur-md flex flex-col h-full min-h-[420px] justify-between">
      {/* Background gear decor */}
      <div className="absolute -top-12 -right-12 opacity-5 pointer-events-none">
        <Settings className="w-40 h-40 animate-spin" style={{ animationDuration: '30s' }} />
      </div>

      <div className="flex-1 flex flex-col">
        {/* Header containing puzzle state */}
        <div className="flex items-center justify-between border-b border-amber-500/10 pb-3 mb-4">
          <div className="flex items-center gap-2">
            <span className="flex h-2.5 w-2.5 rounded-full bg-amber-500 animate-pulse" />
            <h4 className="font-mono text-xs uppercase tracking-widest text-amber-500">Maeve's Diagnostic Console</h4>
          </div>
          {isSolved ? (
            <span className="flex items-center gap-1 bg-emerald-500/20 text-emerald-400 font-mono text-xs px-2.5 py-1 rounded-full border border-emerald-500/30">
              <CheckCircle className="w-3.5 h-3.5" /> Synchronized
            </span>
          ) : (
            <span className="flex items-center gap-1 bg-amber-500/10 text-amber-300 font-mono text-xs px-2.5 py-1 rounded-full border border-amber-500/20 animate-pulse">
              <Wrench className="w-3.5 h-3.5" /> Awaiting Action
            </span>
          )}
        </div>

        {/* Puzzle implementations */}
        <div className="flex-1 flex flex-col justify-center py-2">
          {puzzleType === 'gear_connectivity' && (
            <GearConnectivity onSolve={stableOnSolve} />
          )}
          {puzzleType === 'constellation_alignment' && (
            <ConstellationAlignment onSolve={stableOnSolve} />
          )}
          {puzzleType === 'jammed_diagnostic' && (
            <JammedDiagnostic onSolve={stableOnSolve} />
          )}
          {puzzleType === 'reverse_flow' && (
            <ReverseFlow onSolve={stableOnSolve} />
          )}
          {puzzleType === 'sail_glider' && (
            <SailGlider onSolve={stableOnSolve} />
          )}
          {puzzleType === 'gear_labyrinth' && (
            <GearLabyrinth onSolve={stableOnSolve} />
          )}
          {puzzleType === 'meteorite_inspection' && (
            <MeteoriteInspection onSolve={stableOnSolve} />
          )}
          {puzzleType === 'mechanical_lever' && (
            <MechanicalLever onSolve={stableOnSolve} />
          )}
          {puzzleType === 'celestial_synchronizer' && (
            <CelestialSynchronizer onSolve={stableOnSolve} />
          )}
          {puzzleType === 'golden_watch' && (
            <GoldenWatch onSolve={stableOnSolve} />
          )}
        </div>
      </div>

      {/* Cause & Effect Explainer Drawer footer */}
      <div className="mt-4 pt-3 border-t border-amber-500/10 bg-black/30 -mx-5 -mb-5 px-5 py-4 rounded-b-2xl">
        <h5 className="font-mono text-[11px] text-zinc-400 tracking-wider uppercase mb-1">Interactive Diagnostic Output:</h5>
        <div className="text-sm text-zinc-200">
          {puzzleType === 'gear_connectivity' && (
            <p className="leading-snug">
              <strong className="text-amber-400">Cause:</strong> Turning the crank inputs rotational torque.<br />
              <strong className="text-purple-400">Effect:</strong> Rotational force chains through adjacent teeth, spinning Gear B twice as fast and turning the mechanical dial!
            </p>
          )}
          {puzzleType === 'constellation_alignment' && (
            <p className="leading-snug">
              <strong className="text-amber-400">Cause:</strong> Aligning copper sockets forms a closed star circuit.<br />
              <strong className="text-purple-400">Effect:</strong> The starlight current bridges the gaps, lighting the local stars in beautiful cascades!
            </p>
          )}
          {puzzleType === 'jammed_diagnostic' && (
            <p className="leading-snug">
              <strong className="text-amber-400">Cause:</strong> Removing the jammed celestial meteorite stone debris.<br />
              <strong className="text-purple-400">Effect:</strong> Unlocks teeth movement, allowing the pent-up tension of Ursa Major to release into perfect spinning hum!
            </p>
          )}
          {puzzleType === 'reverse_flow' && (
            <p className="leading-snug">
              <strong className="text-amber-400">Cause:</strong> Dragging regulator to 'Forward Synch' corrects pressure direction.<br />
              <strong className="text-purple-400">Effect:</strong> Gravity regains control: water cascades down properly and clocks tick forward once again!
            </p>
          )}
          {puzzleType === 'sail_glider' && (
            <p className="leading-snug">
              <strong className="text-amber-400">Cause:</strong> Increasing Solar Wind sail force pushes the sail blades.<br />
              <strong className="text-purple-400">Effect:</strong> Pulley tension increases, spinning the rear propulsion propeller and raising Maeve's altitude!
            </p>
          )}
          {puzzleType === 'gear_labyrinth' && (
            <p className="leading-snug">
              <strong className="text-amber-400">Cause:</strong> Adjusting the steering angle offset of the brass wings.<br />
              <strong className="text-purple-400">Effect:</strong> Aerodynamic forces push the glider away from approaching stardust walls, landing safely!
            </p>
          )}
          {puzzleType === 'meteorite_inspection' && (
            <p className="leading-snug">
              <strong className="text-amber-400">Cause:</strong> Holding charge raises the sound frequency analysis.<br />
              <strong className="text-purple-400">Effect:</strong> Identifies structural high-stress points (12,000 Newtons) around the jammed lock tooth!
            </p>
          )}
          {puzzleType === 'mechanical_lever' && (
            <p className="leading-snug">
              <strong className="text-amber-400">Cause:</strong> Positioning the fulcrum close to the asteroid load block.<br />
              <strong className="text-purple-400">Effect:</strong> Multiplies input force tenfold, allowing Maeve to lift the 5-ton asteroid out using a simple leverage push!
            </p>
          )}
          {puzzleType === 'celestial_synchronizer' && (
            <p className="leading-snug">
              <strong className="text-amber-400">Cause:</strong> Tuning the dial to 100% matches wave frequencies.<br />
              <strong className="text-purple-400">Effect:</strong> Direct connection meshes gears peacefully, transmitting torque smoothly from the core to the universe!
            </p>
          )}
          {puzzleType === 'golden_watch' && (
            <p className="leading-snug">
              <strong className="text-amber-400">Cause:</strong> Winding the pocketwatch key tightens the copper spiral spring.<br />
              <strong className="text-purple-400">Effect:</strong> Stored potential spring tension feeds the escapement wheel, ticking steady time forward!
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
   1. GEAR CONNECTIVITY PUZZLE
   ============================================================================ */
function GearConnectivity({ onSolve }: { onSolve: () => void }) {
  const [rotationRate, setRotationRate] = useState<number>(0);

  useEffect(() => {
    if (rotationRate >= 180) {
      onSolve();
    }
  }, [rotationRate, onSolve]);

  return (
    <div className="flex flex-col items-center justify-center p-3 text-center">
      <h6 className="text-amber-200 font-semibold mb-1 text-sm">Interactive Gear Mesh</h6>
      <p className="text-xs text-zinc-400 mb-6">Drag the input slider to spin the crank and power the connected gear drive.</p>
      
      <div className="relative flex items-center justify-center h-40 w-full mb-4 bg-slate-950/60 rounded-xl border border-amber-500/10 overflow-hidden">
        {/* Connecting chain overlay */}
        <div className="absolute h-1 bg-amber-500/20 top-[50%] left-12 right-12 -translate-y-1/2 border-t border-b border-dashed border-amber-500/40" />

        {/* Crank Gear (Large, golden, spins slow) */}
        <motion.div 
          className="absolute left-10 text-amber-400"
          animate={{ rotate: rotationRate }}
          transition={{ type: "tween", ease: "linear" }}
        >
          <div className="relative flex items-center justify-center">
            <Settings className="w-24 h-24 stroke-[1.2]" />
            <div className="absolute w-4 h-4 rounded-full bg-slate-900 border-2 border-amber-400" />
            <div className="absolute h-8 w-1.5 bg-amber-400 origin-bottom bottom-12 rounded-full" />
            <div className="absolute w-3.5 h-3.5 rounded-full bg-amber-500 top-2" />
          </div>
        </motion.div>

        {/* Meshed Gear (Small, copper, spins twice as fast in opposite direction) */}
        <motion.div 
          className="absolute right-14 text-orange-400"
          animate={{ rotate: -rotationRate * 2.5 }}
          transition={{ type: "tween", ease: "linear" }}
        >
          <div className="relative flex items-center justify-center">
            <Settings className="w-14 h-14 stroke-[1.5]" />
            <div className="absolute w-3.5 h-3.5 rounded-full bg-slate-900 border-2 border-orange-400" />
            <div className="absolute h-4 w-1.5 bg-orange-400 origin-bottom bottom-7 rounded-full" />
          </div>
        </motion.div>

        <span className="absolute bottom-2 right-4 text-[10px] font-mono text-zinc-500">
          Output: {Math.round(rotationRate * 2.5)}° Rev
        </span>
      </div>

      <div className="w-full px-4 mb-2">
        <label className="flex justify-between items-center text-xs font-mono text-zinc-300 mb-1.5">
          <span>Manual Input Torque (Cause)</span>
          <span className="text-amber-400 font-bold">{Math.round(rotationRate)}% Force</span>
        </label>
        <input 
          type="range" 
          min="0" 
          max="180" 
          value={rotationRate}
          onChange={(e) => setRotationRate(Number(e.target.value))}
          className="w-full accent-amber-500 cursor-pointer h-1.5 bg-zinc-800 rounded-lg appearance-none"
        />
        <div className="flex justify-between text-[10px] font-mono text-zinc-500 mt-1">
          <span>Static (0%)</span>
          <span>Max Torque (180%)</span>
        </div>
      </div>

      {rotationRate >= 180 && (
        <span className="text-emerald-400 text-xs font-semibold animate-pulse mt-1">
          ✓ Force successfully transferred. Stars powered up!
        </span>
      )}
    </div>
  );
}

/* ============================================================================
   2. CONSTELLATION LINKER PUZZLE
   ============================================================================ */
function ConstellationAlignment({ onSolve }: { onSolve: () => void }) {
  const [gear1Angle, setGear1Angle] = useState<number>(45);
  const [gear2Angle, setGear2Angle] = useState<number>(140);
  const [gear3Angle, setGear3Angle] = useState<number>(270);

  const rotate = (index: number) => {
    if (index === 1) setGear1Angle((prev) => (prev + 45) % 360);
    if (index === 2) setGear2Angle((prev) => (prev + 45) % 360);
    if (index === 3) setGear3Angle((prev) => (prev + 45) % 360);
  };

  const isConnected = gear1Angle === 0 && gear2Angle === 0 && gear3Angle === 0;

  useEffect(() => {
    if (isConnected) {
      onSolve();
    }
  }, [isConnected, onSolve]);

  const autoAlign = () => {
    setGear1Angle(0);
    setGear2Angle(0);
    setGear3Angle(0);
  };

  return (
    <div className="flex flex-col items-center justify-center p-3 text-center">
      <h6 className="text-amber-200 font-semibold mb-1 text-sm">Star Circuit Alignment</h6>
      <p className="text-xs text-zinc-400 mb-4">Click each coupler to rotate the star terminals. Align them all at 0° (horizontal gold nodes) to complete the circuit.</p>

      {/* SVG Layout for connection line */}
      <div className="relative w-full h-32 bg-slate-950/60 rounded-xl border border-amber-500/10 flex items-center justify-around px-4 mb-4">
        {/* Glow lines */}
        <div className="absolute h-[2px] left-12 right-12 top-1/2 -translate-y-1/2 bg-zinc-800" />
        {isConnected && (
          <motion.div 
            initial={{ scaleX: 0 }} 
            animate={{ scaleX: 1 }} 
            className="absolute h-[3px] left-12 right-12 top-1/2 -translate-y-1/2 bg-amber-400 origin-left"
            style={{ boxShadow: '0 0 12px #fbbf24' }}
          />
        )}

        {/* Node 1 */}
        <div className="relative flex flex-col items-center">
          <motion.div
            animate={{ rotate: gear1Angle }}
            onClick={() => rotate(1)}
            className="w-12 h-12 rounded-full border-2 border-amber-500/30 flex items-center justify-center cursor-pointer bg-slate-900 shadow-md hover:border-amber-400 hover:bg-slate-800/80 transition-colors"
          >
            <div className="w-10 h-2 bg-gradient-to-r from-amber-500 to-amber-300 rounded-full" />
          </motion.div>
          <span className="text-[10px] font-mono text-zinc-400 mt-1">{gear1Angle}°</span>
        </div>

        {/* Node 2 */}
        <div className="relative flex flex-col items-center">
          <motion.div
            animate={{ rotate: gear2Angle }}
            onClick={() => rotate(2)}
            className="w-12 h-12 rounded-full border-2 border-amber-500/30 flex items-center justify-center cursor-pointer bg-slate-900 shadow-md hover:border-amber-400 hover:bg-slate-800/80 transition-colors"
          >
            <div className="w-10 h-2 bg-gradient-to-r from-amber-500 to-amber-300 rounded-full" />
          </motion.div>
          <span className="text-[10px] font-mono text-zinc-400 mt-1">{gear2Angle}°</span>
        </div>

        {/* Node 3 */}
        <div className="relative flex flex-col items-center">
          <motion.div
            animate={{ rotate: gear3Angle }}
            onClick={() => rotate(3)}
            className="w-12 h-12 rounded-full border-2 border-amber-500/30 flex items-center justify-center cursor-pointer bg-slate-900 shadow-md hover:border-amber-400 hover:bg-slate-800/80 transition-colors"
          >
            <div className="w-10 h-2 bg-gradient-to-r from-amber-500 to-amber-300 rounded-full" />
          </motion.div>
          <span className="text-[10px] font-mono text-zinc-400 mt-1">{gear3Angle}°</span>
        </div>
      </div>

      <div className="flex gap-2">
        <button
          onClick={autoAlign}
          className="px-3 py-1.5 text-xs bg-amber-500/10 text-amber-300 hover:bg-amber-500/25 border border-amber-500/30 rounded-lg transition-colors font-mono"
        >
          Auto-Align Core
        </button>
        {isConnected && (
          <span className="text-emerald-400 text-xs font-semibold self-center flex items-center gap-1">
            <Sparkles className="w-3.5 h-3.5" /> Stars sparkling!
          </span>
        )}
      </div>
    </div>
  );
}

/* ============================================================================
   3. JAMMED DIAGNOSTIC PUZZLE
   ============================================================================ */
function JammedDiagnostic({ onSolve }: { onSolve: () => void }) {
  const [isJammed, setIsJammed] = useState<boolean>(true);
  const [clickCount, setClickCount] = useState<number>(0);

  const cleanMeteorite = () => {
    if (!isJammed) return;
    const nextCount = clickCount + 1;
    setClickCount(nextCount);
    if (nextCount >= 3) {
      setIsJammed(false);
      onSolve();
    }
  };

  return (
    <div className="flex flex-col items-center justify-center p-3 text-center">
      <h6 className="text-amber-200 font-semibold mb-1 text-sm">Clogged Star-teeth Clearance</h6>
      <p className="text-xs text-zinc-400 mb-5">A dark meteorite fragment is wedged tight. Tap/click on it to shatter the obstruction!</p>

      <div className="relative w-full h-36 bg-slate-950/65 rounded-xl border border-amber-500/10 flex items-center justify-center mb-4 overflow-hidden">
        {/* Animated Spinners */}
        <div className="flex gap-4 items-center">
          <motion.div 
            className="text-amber-500/40"
            animate={isJammed ? {} : { rotate: 360 }}
            transition={isJammed ? {} : { repeat: Infinity, duration: 8, ease: "linear" }}
          >
            <Settings className="w-16 h-16" />
          </motion.div>

          <div className="relative">
            <motion.div 
              className="text-amber-500/40"
              animate={isJammed ? { rotate: [0, 2, -2, 0] } : { rotate: -360 }}
              transition={isJammed ? { repeat: Infinity, duration: 1.5, ease: "easeInOut" } : { repeat: Infinity, duration: 8, ease: "linear" }}
            >
              <Settings className="w-16 h-16" />
            </motion.div>

            {/* Stuck Meteorite */}
            <AnimatePresence>
              {isJammed && (
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={cleanMeteorite}
                  exit={{ scale: 0, opacity: 0 }}
                  className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 cursor-pointer bg-zinc-950 border border-purple-500/60 rounded-full p-2.5 shadow-2xl focus:outline-none"
                  style={{ boxShadow: '0 0 15px rgba(168, 85, 247, 0.5)' }}
                >
                  <div className="relative text-purple-400 font-bold text-[10px] uppercase font-mono px-1">
                    ☄️ {3 - clickCount} LEFT
                  </div>
                </motion.button>
              )}
            </AnimatePresence>
          </div>
        </div>

        <span className="absolute bottom-2 font-mono text-[9px] text-zinc-500">
          Status: {isJammed ? "🚫 LOCKED BY METEORITE" : "⚡ CELESTIAL ROTATION OK"}
        </span>
      </div>

      {!isJammed && (
        <span className="text-emerald-400 text-xs font-semibold animate-bounce">
          ✦ Shattered! The gear train hums with clean energy.
        </span>
      )}
    </div>
  );
}

/* ============================================================================
   4. REVERSE FLOW REGULATOR
   ============================================================================ */
function ReverseFlow({ onSolve }: { onSolve: () => void }) {
  const [direction, setDirection] = useState<'reverse' | 'forward'>('reverse');

  const selectDirection = (mode: 'reverse' | 'forward') => {
    setDirection(mode);
    if (mode === 'forward') {
      onSolve();
    }
  };

  return (
    <div className="flex flex-col items-center justify-center p-3 text-center">
      <h6 className="text-amber-200 font-semibold mb-1 text-sm">Pressure Regulator Switch</h6>
      <p className="text-xs text-zinc-400 mb-4">Under reversed pressure, everything flows backward. Flip the lever to 'Forward Synch' to restore gravity.</p>

      {/* Mini Simulation Display */}
      <div className="relative w-full h-32 bg-slate-950/60 rounded-xl border border-amber-500/10 mb-4 overflow-hidden flex items-center justify-around p-3">
        {/* Fountain graphic */}
        <div className="flex flex-col items-center relative">
          <div className="w-12 h-6 bg-amber-500/20 border border-amber-500/45 rounded-b-xl relative z-10">
            <span className="absolute -top-1 left-2 text-[8px] text-zinc-500 font-mono">POOL</span>
          </div>

          {/* Dripping drops animation */}
          <div className="absolute bottom-6 h-16 w-8 overflow-hidden z-0">
            {[1, 2, 3].map((val) => (
              <motion.div
                key={val}
                className="w-2 h-2 rounded-full bg-amber-400/80 absolute left-1/2 -translate-x-1/2"
                animate={
                  direction === 'forward'
                    ? { y: [0, 45], opacity: [0, 1, 0], scale: [0.5, 1, 0.5] }
                    : { y: [45, 0], opacity: [0, 1, 0], scale: [0.5, 1, 0.5] }
                }
                transition={{
                  repeat: Infinity,
                  duration: 1.5,
                  delay: val * 0.4,
                  ease: "easeInOut",
                }}
              />
            ))}
          </div>
          <span className="text-[10px] font-mono text-zinc-400 mt-1">Town Fountain</span>
        </div>

        {/* Clock graphics */}
        <div className="flex flex-col items-center">
          <div className="w-12 h-12 rounded-full border border-amber-500/30 flex items-center justify-center relative bg-slate-900">
            {/* Center node */}
            <div className="w-1.5 h-1.5 rounded-full bg-amber-400 z-10" />
            {/* Hand */}
            <motion.div 
              className="absolute h-5 w-[1.5px] bg-amber-400 bottom-1/2 origin-bottom rounded-full"
              animate={direction === 'forward' ? { rotate: 360 } : { rotate: -360 }}
              transition={{ repeat: Infinity, duration: 3, ease: "linear" }}
            />
          </div>
          <span className="text-[10px] font-mono text-zinc-400 mt-2">Square Clock</span>
        </div>
      </div>

      {/* Button Swapper Layout */}
      <div className="flex w-full bg-slate-950/80 p-1 rounded-xl border border-zinc-800">
        <button
          onClick={() => selectDirection('reverse')}
          className={`flex-1 py-1.5 rounded-lg text-xs font-mono font-bold transition-all ${
            direction === 'reverse'
              ? 'bg-red-500/20 text-red-400 border border-red-500/30'
              : 'text-zinc-500 hover:text-zinc-300'
          }`}
        >
          Reverse Shift
        </button>
        <button
          onClick={() => selectDirection('forward')}
          className={`flex-1 py-1.5 rounded-lg text-xs font-mono font-bold transition-all ${
            direction === 'forward'
              ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
              : 'text-zinc-500 hover:text-zinc-300'
          }`}
        >
          Forward Synch
        </button>
      </div>
    </div>
  );
}

/* ============================================================================
   5. SOLAR SAIL THRUSTER PUZZLE
   ============================================================================ */
function SailGlider({ onSolve }: { onSolve: () => void }) {
  const [windForce, setWindForce] = useState<number>(10);

  useEffect(() => {
    if (windForce >= 90) {
      onSolve();
    }
  }, [windForce, onSolve]);

  return (
    <div className="flex flex-col items-center justify-center p-3 text-center">
      <h6 className="text-amber-200 font-semibold mb-1 text-sm">Solar-Wind Engine Regulator</h6>
      <p className="text-xs text-zinc-400 mb-5">Maeve's sail needs strong photon streams. Slide the wind intensity to 90%+ to generate take-off lift!</p>

      {/* Propulsion Engine Simulator */}
      <div className="relative w-full h-32 bg-slate-950/65 rounded-xl border border-amber-500/10 mb-4 overflow-hidden flex items-center justify-center px-4">
        {/* Animated flow of wind sparks */}
        <div className="absolute right-0 left-0 top-0 bottom-0 pointer-events-none">
          {[...Array(6)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute h-[1.5px] bg-amber-400/40 rounded-full"
              style={{
                top: `${15 + i * 15}%`,
                width: `${20 + (i % 3) * 15}px`,
                left: '-40px',
              }}
              animate={{ x: ['0px', '400px'] }}
              transition={{
                repeat: Infinity,
                duration: 2.5 - (windForce / 45),
                delay: i * 0.3,
                ease: 'linear',
              }}
            />
          ))}
        </div>

        {/* Sail-glider wireframe avatar */}
        <div className="flex flex-col items-center z-10">
          <motion.div
            className="flex items-center gap-1.5 text-amber-400"
            animate={{
              y: [-2, 2, -2],
              rotate: [windForce / 25 - 2, windForce / 25 + 1, windForce / 25 - 2]
            }}
            transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
          >
            {/* Sail item */}
            <div className="w-8 h-12 rounded-l-full bg-amber-500/10 border-2 border-amber-400 border-r-0 flex items-center justify-center shadow-inner relative">
              <span className="text-[7px] font-mono text-amber-500 tracking-tighter absolute rotate-90 uppercase">SAIL</span>
            </div>
            {/* Connector bar */}
            <div className="w-4 h-1 bg-zinc-600" />
            {/* Propeller node */}
            <motion.div
              className="text-orange-400"
              animate={{ rotate: windForce * 12 }}
              transition={{ type: "tween", ease: "linear" }}
            >
              <Wind className="w-6 h-6 stroke-[1.8]" />
            </motion.div>
          </motion.div>
          <span className="text-[9px] font-mono text-zinc-500 mt-2">
            Thrust Engine: {Math.round(windForce * 18)} RPM
          </span>
        </div>
      </div>

      <div className="w-full px-4">
        <label className="flex justify-between items-center text-xs font-mono text-zinc-300 mb-1.5">
          <span>Stellar Wind Force (Cause)</span>
          <span className="text-orange-400 font-bold">{Math.round(windForce)} GW</span>
        </label>
        <input 
          type="range" 
          min="10" 
          max="100" 
          value={windForce}
          onChange={(e) => setWindForce(Number(e.target.value))}
          className="w-full accent-amber-500 cursor-pointer h-1.5 bg-zinc-800 rounded-lg appearance-none"
        />
        <div className="flex justify-between text-[10px] font-mono text-zinc-500 mt-1">
          <span>Drifting (10 GW)</span>
          <span>Warp Launch (100 GW)</span>
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
   6. NEBULA MAZE STEERING PUZZLE
   ============================================================================ */
function GearLabyrinth({ onSolve }: { onSolve: () => void }) {
  const [offsetAngle, setOffsetAngle] = useState<number>(60);
  const isPerfect = offsetAngle >= -5 && offsetAngle <= 5;

  useEffect(() => {
    if (isPerfect) {
      onSolve();
    }
  }, [isPerfect, onSolve]);

  return (
    <div className="flex flex-col items-center justify-center p-3 text-center">
      <h6 className="text-amber-200 font-semibold mb-1 text-sm">Fin Calibration Steering</h6>
      <p className="text-xs text-zinc-400 mb-4">Maeve's wings are caught in gravitational crosswinds. Rotate the steering alignment closer to 0° (balance) to fly safely!</p>

      {/* Visual Alignment Gauge */}
      <div className="relative w-full h-32 bg-slate-950/60 rounded-xl border border-amber-500/10 mb-4 overflow-hidden flex items-center justify-center">
        {/* Symmetrical target channel */}
        <div className="absolute top-1/2 left-0 right-0 h-4 bg-emerald-500/10 border-t border-b border-emerald-500/20 -translate-y-1/2 flex items-center justify-center">
          <span className="text-[8px] font-mono text-emerald-400 tracking-wider">SAFE GRAVITY CHANNEL</span>
        </div>

        {/* Craft compass pointer */}
        <motion.div 
          className="relative flex items-center justify-center"
          animate={{ rotate: offsetAngle }}
          transition={{ type: "spring", stiffness: 100 }}
        >
          <Navigation className="w-12 h-12 text-amber-500 rotate-90 stroke-[1.5]" />
          <div className="absolute right-12 w-8 h-[1px] bg-red-400 border-t border-dashed" />
        </motion.div>

        <span className="absolute bottom-2 font-mono text-[9px] text-zinc-500">
          Drift Angle: <span className={isPerfect ? "text-emerald-400 font-bold" : "text-amber-400"}>{offsetAngle}°</span> {isPerfect ? "(STABILIZED)" : "(DANGER)"}
        </span>
      </div>

      <div className="flex gap-1.5 w-full justify-center">
        <button
          onClick={() => setOffsetAngle(prev => Math.max(prev - 15, -90))}
          className="px-4 py-1 bg-slate-900 border border-zinc-700 hover:border-amber-500/40 text-amber-400 text-xs font-mono rounded-lg transition-colors flex items-center gap-1"
        >
          ← Adjust Left
        </button>
        <button
          onClick={() => setOffsetAngle(0)}
          className="px-3 py-1 bg-slate-900 border border-zinc-700 hover:border-amber-500/40 text-zinc-300 text-xs font-mono rounded-lg transition-colors"
        >
          Zero Balance
        </button>
        <button
          onClick={() => setOffsetAngle(prev => Math.min(prev + 15, 90))}
          className="px-4 py-1 bg-slate-900 border border-zinc-700 hover:border-amber-500/40 text-amber-400 text-xs font-mono rounded-lg transition-colors flex items-center gap-1"
        >
          Adjust Right →
        </button>
      </div>
    </div>
  );
}

/* ============================================================================
   7. METEORITE INSPECTION (STRESS ANALYZER)
   ============================================================================ */
function MeteoriteInspection({ onSolve }: { onSolve: () => void }) {
  const [stressMetric, setStressMetric] = useState<number>(0);
  const [analyzing, setAnalyzing] = useState<boolean>(false);

  useEffect(() => {
    let timer: any;
    if (analyzing && stressMetric < 100) {
      timer = setTimeout(() => {
        setStressMetric(p => Math.min(p + 4, 100));
      }, 50);
    } else if (stressMetric >= 100) {
      onSolve();
    }
    return () => clearTimeout(timer);
  }, [analyzing, stressMetric, onSolve]);

  return (
    <div className="flex flex-col items-center justify-center p-3 text-center">
      <h6 className="text-amber-200 font-semibold mb-1 text-sm">Sonic Wave Stress Analyzer</h6>
      <p className="text-xs text-zinc-400 mb-5">We must probe the teeth fracture lines. Hold down the Analysis sound probe trigger to chart the gear stress force.</p>

      {/* Oscilloscope chart representation */}
      <div className="relative w-full h-32 bg-slate-950/65 rounded-xl border border-amber-500/10 mb-4 overflow-hidden flex flex-col justify-between p-3.5">
        <div className="flex justify-between items-center text-[10px] font-mono text-amber-500/80">
          <span>COSMIC SCANNER</span>
          <span>{stressMetric}% CAPTURED</span>
        </div>

        {/* Virtual grid and signal line */}
        <div className="absolute inset-x-4 top-10 bottom-10 overflow-hidden flex items-center opacity-70">
          {[...Array(20)].map((_, idx) => {
            const h = analyzing ? Math.sin((idx + stressMetric) * 0.8) * 16 + 18 : 6;
            return (
              <div
                key={idx}
                className="flex-1 bg-amber-400/90 rounded-sm mx-[1px]"
                style={{ height: `${h}px`, transition: 'height 0.15s' }}
              />
            );
          })}
        </div>

        <div className="w-full bg-zinc-800 h-1 rounded-full overflow-hidden">
          <div 
            className="bg-amber-400 h-full origin-left transition-all duration-100" 
            style={{ width: `${stressMetric}%` }} 
          />
        </div>

        <span className="font-mono text-[9px] text-zinc-500">
          Target Stress: {stressMetric >= 100 ? "⚠️ CRITICAL PRESS-POINTS FOUND" : "⌛ CHARTING FREQUENCY LINES"}
        </span>
      </div>

      <button
        onMouseDown={() => setAnalyzing(true)}
        onMouseUp={() => setAnalyzing(false)}
        onTouchStart={() => setAnalyzing(true)}
        onTouchEnd={() => setAnalyzing(false)}
        className={`w-full py-2 rounded-xl text-xs font-mono font-bold border flex items-center justify-center gap-1.5 select-none transition-all ${
          analyzing
            ? 'bg-amber-500 text-slate-950 border-amber-400 font-extrabold animate-pulse'
            : 'bg-zinc-950 text-amber-400 border-amber-500/40 hover:bg-zinc-900'
        }`}
      >
        <Activity className="w-4 h-4" /> {analyzing ? 'Probing Stress lines...' : 'Press & Hold to Analyze'}
      </button>
    </div>
  );
}

/* ============================================================================
   8. MECHANICAL LEVER (FULCRUM PUZZLE)
   ============================================================================ */
function MechanicalLever({ onSolve }: { onSolve: () => void }) {
  const [fulcrumRatio, setFulcrumRatio] = useState<number>(60);
  const [applied, setApplied] = useState<boolean>(false);
  const [failure, setFailure] = useState<boolean>(false);

  // Mechanical leverage calculations
  // Distance from source Maeve is 100% - ratio, distance from meteorite load is ratio
  // Advantage = (100 - ratio) / ratio
  const advantage = fulcrumRatio > 0 ? (100 - fulcrumRatio) / fulcrumRatio : 0;
  const forceMultiplier = Number(advantage.toFixed(1));
  const isOptimal = forceMultiplier >= 4.0; // Fulcrum must be shifted far right/close to the meteorite

  const handlePush = () => {
    setApplied(true);
    if (isOptimal) {
      setFailure(false);
      setTimeout(() => {
        onSolve();
      }, 1000);
    } else {
      setFailure(true);
      setTimeout(() => {
        setApplied(false);
      }, 2500);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center p-3 text-center">
      <h6 className="text-amber-200 font-semibold mb-1 text-sm">Advantage Crowbar Fulcrum</h6>
      <p className="text-xs text-zinc-400 mb-4">Lever is key! Drag the blue fulcrum triangle CLOSER to the purple Asteroid (right) to boost Maeve's lifting multiplier to 4X+.</p>

      {/* Physics model layout */}
      <div className="relative w-full h-32 bg-slate-950/60 rounded-xl border border-amber-500/10 mb-4 overflow-hidden flex items-end justify-center px-4 pb-6">
        {/* Load block (Meteorite) */}
        <motion.div 
          className="absolute text-purple-400"
          style={{ right: '15%' }}
          animate={applied && isOptimal ? { y: -60, opacity: 0 } : { y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="relative flex flex-col items-center">
            <span className="text-[8px] font-mono text-purple-300 font-extrabold uppercase">Asteroid</span>
            <div className="w-10 h-10 rounded-lg bg-zinc-800 border border-purple-500/60 flex items-center justify-center text-lg shadow-lg">
              ☄️
            </div>
          </div>
        </motion.div>

        {/* Leaver Board */}
        <motion.div 
          className="absolute h-1.5 bg-gradient-to-r from-amber-400 to-yellow-200 rounded-full origin-bottom"
          style={{
            left: '10%',
            right: '10%',
            bottom: '31px',
            transformOrigin: `${fulcrumRatio}% 50%`
          }}
          animate={applied ? (isOptimal ? { rotate: -15 } : { rotate: [-1, 2, -2, 0] }) : { rotate: 0 }}
          transition={{ duration: isOptimal ? 0.8 : 0.4 }}
        />

        {/* Fulcrum Wedge */}
        <div 
          className="absolute w-0 h-0 border-l-[12px] border-l-transparent border-r-[12px] border-r-transparent border-b-[20px] border-b-cyan-500 shadow-md"
          style={{
            left: `${10 + fulcrumRatio * 0.8}%`,
            transform: 'translateX(-50%)',
            bottom: '12px'
          }}
        />

        {/* Maeve effort pushing */}
        <motion.div
          className="absolute text-amber-400 text-xs"
          style={{ left: '12%' }}
          animate={applied ? { y: 15 } : { y: 0 }}
        >
          🔧 Input Force
        </motion.div>
      </div>

      <div className="w-full px-2 mb-3.5">
        <div className="flex justify-between items-center text-xs font-mono mb-1">
          <span className="text-zinc-400">Fulcrum distance ratio:</span>
          <span>Advantage: <strong className={isOptimal ? "text-emerald-400" : "text-amber-400"}>{forceMultiplier}x</strong></span>
        </div>
        <input 
          type="range" 
          min="10" 
          max="80" 
          value={fulcrumRatio}
          onChange={(e) => {
            if (!applied) setFulcrumRatio(Number(e.target.value));
          }}
          disabled={applied}
          className="w-full accent-cyan-500 cursor-pointer h-1.5 bg-zinc-800 rounded-lg appearance-none disabled:opacity-50"
        />
      </div>

      <div className="flex gap-2 w-full">
        <button
          onClick={handlePush}
          disabled={applied}
          className={`flex-1 py-1.5 rounded-xl text-xs font-mono font-bold border transition-all ${
            isOptimal 
              ? 'bg-emerald-500/20 hover:bg-emerald-500/35 text-emerald-300 border-emerald-500/40' 
              : 'bg-amber-500/10 hover:bg-amber-500/25 text-amber-300 border-amber-500/20'
          }`}
        >
          {applied ? 'Levering...' : 'Apply Push Leverage!'}
        </button>
      </div>

      {failure && (
        <span className="text-red-400 text-[11px] font-mono mt-1.5 animate-pulse">
          ❌ FAILED! Advantage is too weak. Slide fulcrum closer to the rock!
        </span>
      )}
      {applied && isOptimal && (
        <span className="text-emerald-400 text-[11px] font-mono mt-1.5 animate-bounce">
          ✓ SUCCESS! Multiplied strength popped the asteroid out easily!
        </span>
      )}
    </div>
  );
}

/* ============================================================================
   9. CELESTIAL SYNCHRONIZER DIAL PUZZLE
   ============================================================================ */
function CelestialSynchronizer({ onSolve }: { onSolve: () => void }) {
  const [frequencyValue, setFrequencyValue] = useState<number>(30);
  const isAligned = frequencyValue >= 95 && frequencyValue <= 100;

  useEffect(() => {
    if (isAligned) {
      onSolve();
    }
  }, [isAligned, onSolve]);

  return (
    <div className="flex flex-col items-center justify-center p-3 text-center">
      <h6 className="text-amber-200 font-semibold mb-1 text-sm">Celestial Phase Harmonizer</h6>
      <p className="text-xs text-zinc-400 mb-5">Maeve needs the gold starlight frequency to match the silver rotation wave. Slide dial to 95%-100%!</p>

      {/* Harmonizer signal matcher */}
      <div className="relative w-full h-32 bg-slate-950/60 rounded-xl border border-amber-500/10 mb-4 overflow-hidden flex items-center justify-center">
        {/* Static Base Wave */}
        <div className="absolute inset-4 overflow-hidden opacity-30 pointer-events-none">
          <svg className="w-full h-full" viewBox="0 0 100 40" preserveAspectRatio="none">
            <path
              d="M 0,20 Q 25,5 50,20 T 100,20"
              fill="none"
              stroke="#fbbf24"
              strokeWidth="2"
              className="animate-pulse"
            />
          </svg>
        </div>

        {/* Adjusting Wave */}
        <div className="absolute inset-4 overflow-hidden pointer-events-none">
          <svg className="w-full h-full" viewBox="0 0 100 40" preserveAspectRatio="none">
            <motion.path
              d={`M 0,20 Q ${25 - (100 - frequencyValue) * 0.2},${5 + (100 - frequencyValue) * 0.3} 50,20 T 100,20`}
              fill="none"
              stroke={isAligned ? "#10b981" : "#a855f7"}
              strokeWidth={isAligned ? "3.5" : "2"}
              animate={isAligned ? {} : { strokeDashoffset: [0, 40] }}
              transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
            />
          </svg>
        </div>

        <span className="absolute bottom-2 font-mono text-[9px] text-zinc-500">
          Match Ratio: <span className={isAligned ? "text-emerald-400 font-bold" : "text-purple-400"}>{frequencyValue}%</span> {isAligned ? "(SYNCHRONIZED)" : "(PHASE OFFSET)"}
        </span>
      </div>

      <div className="w-full px-4 text-left">
        <div className="flex justify-between items-center text-xs font-mono text-zinc-300 mb-1.5">
          <span>Synchronization Frequency Dial</span>
          <span className="text-amber-400">{frequencyValue} MHz</span>
        </div>
        <input 
          type="range" 
          min="10" 
          max="100" 
          value={frequencyValue}
          onChange={(e) => setFrequencyValue(Number(e.target.value))}
          className="w-full accent-amber-500 cursor-pointer h-1.5 bg-zinc-800 rounded-lg appearance-none"
        />
        <div className="flex justify-between text-[9px] font-mono text-zinc-500 mt-1">
          <span>Out of Phase</span>
          <span>Matched (100 MHz)</span>
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
   10. GOLDEN WATCH SPRING PUZZLE
   ============================================================================ */
function GoldenWatch({ onSolve }: { onSolve: () => void }) {
  const [leverTurns, setLeverTurns] = useState<number>(0);
  const maxTurns = 5;

  const handleTurn = () => {
    if (leverTurns >= maxTurns) return;
    const next = leverTurns + 1;
    setLeverTurns(next);
    if (next >= maxTurns) {
      onSolve();
    }
  };

  return (
    <div className="flex flex-col items-center justify-center p-3 text-center">
      <h6 className="text-amber-200 font-semibold mb-1 text-sm">Escapement Spring Charger</h6>
      <p className="text-xs text-zinc-400 mb-4">The pocketwatch is ready. Click the brass winding crown 5 times to load tension and launch forward-time!</p>

      {/* Clockwork diagram */}
      <div className="relative w-full h-32 bg-slate-950/60 rounded-xl border border-amber-500/10 mb-4 overflow-hidden flex items-center justify-center p-3">
        {/* Spring coil */}
        <div className="relative w-20 h-20 rounded-full border border-amber-500/20 flex items-center justify-center">
          <motion.div 
            className="text-amber-400"
            animate={{ scale: 1 + (leverTurns * 0.08) }}
          >
            <Clock className="w-12 h-12 stroke-[1.2]" />
          </motion.div>

          {/* Sparkles on winding crown */}
          {leverTurns >= maxTurns && (
            <motion.div 
              initial={{ scale: 0, opacity: 0 }} 
              animate={{ scale: [1, 2, 1], opacity: [0, 1, 0] }}
              transition={{ repeat: Infinity, duration: 1.5 }}
              className="absolute text-amber-300"
            >
              <Sparkles className="w-16 h-16" />
            </motion.div>
          )}

          {/* Indicator pins of pressure */}
          {[...Array(maxTurns)].map((_, idx) => (
            <div
              key={idx}
              className={`absolute w-2 h-2 rounded-full -translate-x-1/2 -translate-y-1/2 ${
                idx < leverTurns ? "bg-amber-400 border border-amber-300" : "bg-zinc-800"
              }`}
              style={{
                left: `${50 + 38 * Math.cos((idx * (360 / maxTurns) * Math.PI) / 180)}%`,
                top: `${50 + 38 * Math.sin((idx * (360 / maxTurns) * Math.PI) / 180)}%`,
              }}
            />
          ))}
        </div>

        <span className="absolute bottom-2 font-mono text-[9px] text-zinc-500">
          Spring Charge: {leverTurns}/{maxTurns} Gold Turns
        </span>
      </div>

      <div className="w-full flex gap-2">
        <button
          onClick={handleTurn}
          disabled={leverTurns >= maxTurns}
          className="flex-1 py-2 font-mono font-bold rounded-xl text-xs transition-all bg-amber-500 text-slate-950 hover:bg-amber-400 disabled:bg-zinc-800 disabled:text-zinc-600 disabled:border-zinc-700 disabled:cursor-not-allowed border"
        >
          {leverTurns >= maxTurns ? 'Spring Fully Wound ✓' : 'Wind Pocketwatch Crown (+1)'}
        </button>
        {leverTurns > 0 && (
          <button
            onClick={() => setLeverTurns(0)}
            className="px-3.5 py-2 font-mono rounded-xl bg-slate-900 border border-zinc-700 hover:border-red-500/35 text-zinc-400 text-xs hover:text-red-400 transition-all"
            title="Reset tension"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        )}
      </div>
    </div>
  );
}

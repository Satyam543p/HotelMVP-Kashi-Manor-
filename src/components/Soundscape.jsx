import React, { useState, useEffect, useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { Volume2, VolumeX } from 'lucide-react';

function Soundscape() {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioCtxRef = useRef(null);
  const masterGainRef = useRef(null);
  
  // Drone node references
  const oscillatorsRef = useRef([]);
  const droneGainRef = useRef(null);
  const lfoRef = useRef(null);

  // Bell scheduler timer
  const bellTimerRef = useRef(null);

  const initAudio = () => {
    if (audioCtxRef.current) return;

    // Create Audio Context
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    const ctx = new AudioContext();
    audioCtxRef.current = ctx;

    // Create Master Gain Node
    const masterGain = ctx.createGain();
    masterGain.gain.setValueAtTime(0, ctx.currentTime);
    masterGain.connect(ctx.destination);
    masterGainRef.current = masterGain;

    // Create a Lowpass Filter for warmth
    const lowpass = ctx.createBiquadFilter();
    lowpass.type = 'lowpass';
    lowpass.frequency.setValueAtTime(450, ctx.currentTime); // filter out harsh highs
    lowpass.Q.setValueAtTime(1, ctx.currentTime);

    // Create a Drone Gain Node
    const droneGain = ctx.createGain();
    droneGain.gain.setValueAtTime(0.35, ctx.currentTime);
    
    // Connect drone chain: oscillators -> droneGain -> lowpass -> masterGain
    droneGain.connect(lowpass);
    lowpass.connect(masterGain);
    droneGainRef.current = droneGain;

    /* ── 1. TANPURA / AMBIENT DRONE SYNTHESIS ── */
    // Frequencies representing a beautiful Indian classical A-major/C# pentatonic drone:
    // A2 (110Hz), E3 (164.8Hz), A3 (220Hz), C#4 (277.2Hz)
    const droneFreqs = [110, 164.8, 220, 277.2];
    const types = ['sawtooth', 'triangle', 'sine', 'triangle'];
    const volumes = [0.15, 0.45, 0.35, 0.25]; // Relative volume mix

    droneFreqs.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const oscGain = ctx.createGain();

      osc.type = types[idx];
      osc.frequency.setValueAtTime(freq, ctx.currentTime);

      // Fine detuning for rich chorus-like thickness
      osc.detune.setValueAtTime((idx - 1.5) * 6, ctx.currentTime);

      oscGain.gain.setValueAtTime(volumes[idx], ctx.currentTime);

      // Slowly modulate individual volumes to create string-plucking waves
      const volLfo = ctx.createOscillator();
      const volLfoGain = ctx.createGain();
      
      volLfo.frequency.setValueAtTime(0.08 + idx * 0.03, ctx.currentTime);
      volLfoGain.gain.setValueAtTime(volumes[idx] * 0.3, ctx.currentTime);
      
      volLfo.connect(volLfoGain);
      volLfoGain.connect(oscGain.gain);

      osc.connect(oscGain);
      oscGain.connect(droneGain);

      osc.start();
      volLfo.start();

      oscillatorsRef.current.push(osc);
      oscillatorsRef.current.push(volLfo); // store to stop later
    });

    // Master low LFO to slowly breathe the overall volume
    const masterLfo = ctx.createOscillator();
    const masterLfoGain = ctx.createGain();
    masterLfo.frequency.setValueAtTime(0.04, ctx.currentTime); // super slow 25s wave
    masterLfoGain.gain.setValueAtTime(0.12, ctx.currentTime);
    
    masterLfo.connect(masterLfoGain);
    masterLfoGain.connect(droneGain.gain);
    masterLfo.start();
    oscillatorsRef.current.push(masterLfo);

    /* ── 2. METALLIC TEMPLE BELL SYNTHESIS (FM) ── */
    const strikeBell = () => {
      if (ctx.state === 'suspended') return;
      
      const now = ctx.currentTime;
      
      // Carrier and Modulator for FM synthesis (creates metallic inharmonic chime)
      const carrier = ctx.createOscillator();
      const modulator = ctx.createOscillator();
      const modGain = ctx.createGain();
      const bellGain = ctx.createGain();
      
      // Randomize bell pitch slightly for organic variation (around 450Hz to 650Hz)
      const basePitch = 480 + Math.random() * 140;
      
      carrier.type = 'sine';
      carrier.frequency.setValueAtTime(basePitch, now);
      
      modulator.type = 'sine';
      modulator.frequency.setValueAtTime(basePitch * 1.57, now); // inharmonic ratio
      
      modGain.gain.setValueAtTime(350, now); // FM depth
      
      // Bell envelope: sharp hit, slow release
      bellGain.gain.setValueAtTime(0.0001, now);
      bellGain.gain.linearRampToValueAtTime(0.08, now + 0.02); // strike hit
      bellGain.gain.exponentialRampToValueAtTime(0.0001, now + 9.0); // long resonance decay
      
      // Route modulator to carrier frequency
      modulator.connect(modGain);
      modGain.connect(carrier.frequency);
      
      // Route carrier to master output
      carrier.connect(bellGain);
      
      // Connect to a subtle echo/reverb simulator (simple highpass + delay)
      const delay = ctx.createDelay();
      delay.delayTime.setValueAtTime(0.6, now);
      const delayGain = ctx.createGain();
      delayGain.gain.setValueAtTime(0.025, now); // soft echo
      
      bellGain.connect(delay);
      delay.connect(delayGain);
      delayGain.connect(masterGain);
      
      bellGain.connect(masterGain);

      carrier.start(now);
      modulator.start(now);
      
      // Stop nodes after decay completes to conserve resource
      carrier.stop(now + 10.0);
      modulator.stop(now + 10.0);
    };

    // Schedule periodic random temple bells (every 14 to 28 seconds)
    const scheduleNextBell = () => {
      const delayMs = 12000 + Math.random() * 16000;
      bellTimerRef.current = setTimeout(() => {
        strikeBell();
        scheduleNextBell();
      }, delayMs);
    };
    
    // Initial bell strike after a short delay
    setTimeout(strikeBell, 2000);
    scheduleNextBell();
  };

  const handleToggle = async () => {
    if (!audioCtxRef.current) {
      initAudio();
    }

    const ctx = audioCtxRef.current;
    if (isPlaying) {
      // Fade out volume before suspending
      masterGainRef.current.gain.linearRampToValueAtTime(0.0001, ctx.currentTime + 1.2);
      setTimeout(() => {
        if (ctx.state === 'running') ctx.suspend();
        setIsPlaying(false);
      }, 1250);
    } else {
      if (ctx.state === 'suspended') {
        await ctx.resume();
      }
      setIsPlaying(true);
      // Fade in volume
      masterGainRef.current.gain.linearRampToValueAtTime(1.0, ctx.currentTime + 1.5);
    }
  };

  useEffect(() => {
    return () => {
      // Cleanup timers and nodes on unmount
      if (bellTimerRef.current) clearTimeout(bellTimerRef.current);
      oscillatorsRef.current.forEach(osc => {
        try { osc.stop(); } catch (e) {}
      });
    };
  }, []);

  return (
    <div className="fixed bottom-6 left-6 z-40 flex items-center gap-3">
      {/* Animated visualizer/toggle button */}
      <button
        onClick={handleToggle}
        data-cursor-text={isPlaying ? 'MUTE' : 'PLAY'}
        className="glass h-11 w-11 rounded-full flex items-center justify-center border border-luxury-border/30 hover:border-luxury-gold/50 shadow-[0_8px_32px_rgba(0,0,0,0.4)] transition-all duration-300 bg-luxury-bg/85 hover:bg-luxury-gold/5 text-luxury-gold pointer-events-auto"
        aria-label={isPlaying ? 'Mute soundscape' : 'Play soundscape'}
      >
        {isPlaying ? (
          <Volume2 className="h-4 w-4 animate-pulse" />
        ) : (
          <VolumeX className="h-4 w-4 text-luxury-textMuted" />
        )}
      </button>

      {/* Animated wave visualizer bars */}
      <div 
        onClick={handleToggle}
        className="glass h-11 px-4 rounded-full flex items-center justify-center gap-1 cursor-pointer border border-luxury-border/25 bg-luxury-bg/50 shadow-[0_8px_32px_rgba(0,0,0,0.25)] hover:border-luxury-gold/30 transition-all duration-300 pointer-events-auto"
      >
        <span className="text-[8px] uppercase tracking-widest text-luxury-textMuted font-sans select-none mr-1.5 hidden sm:inline">
          {isPlaying ? 'Ganga Ambient Drone' : 'Sound Ambient'}
        </span>
        <div className="flex items-end gap-[3px] h-3.5 w-6">
          {[1, 2, 3, 4, 5].map((idx) => (
            <div
              key={idx}
              className={`w-[2px] bg-luxury-gold/80 rounded-full transition-all duration-300 ${
                isPlaying ? 'animate-audio-bar' : 'h-1'
              }`}
              style={{
                height: isPlaying ? undefined : '4px',
                animationDelay: `${idx * 0.15}s`,
                animationDuration: `${0.6 + idx * 0.1}s`,
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default Soundscape;

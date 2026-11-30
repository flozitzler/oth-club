import React, { useEffect, useState } from 'react';
import { Timer, Play, Pause, RotateCcw } from 'lucide-react';
import { playLevelUp, triggerConfetti } from '../utils/soundFx';

export default function PomodoroWidget({ onCompleteSprint }) {
  const [preset, setPreset] = useState(15); // 15 or 25 min
  const [seconds, setSeconds] = useState(15 * 60);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => {
      setSeconds((s) => {
        if (s <= 1) {
          setRunning(false);
          playLevelUp();
          triggerConfetti();
          if (onCompleteSprint) onCompleteSprint(50);
          return preset * 60;
        }
        return s - 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [running, preset, onCompleteSprint]);

  const switchPreset = (mins) => {
    setRunning(false);
    setPreset(mins);
    setSeconds(mins * 60);
  };

  const mm = String(Math.floor(seconds / 60)).padStart(2, '0');
  const ss = String(seconds % 60).padStart(2, '0');

  return (
    <div className="p-3.5 rounded-2xl bg-[#1c1c1e]/90 border border-white/[0.08] space-y-2.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]">
      <div className="flex items-center justify-between text-[11px]">
        <span className="font-medium text-[#f5f5f7] flex items-center gap-1.5">
          <Timer className="w-3.5 h-3.5 text-[#30d158]" /> Fokus-Timer
        </span>
        <div className="flex gap-1 bg-white/[0.06] p-0.5 rounded-full">
          {[15, 25].map((m) => (
            <button
              key={m}
              onClick={() => switchPreset(m)}
              className={`px-2 py-0.5 rounded-full text-[10px] font-semibold cursor-pointer transition ${
                preset === m ? 'bg-white/[0.18] text-white' : 'text-[#8e8e93] hover:text-white'
              }`}
            >
              {m}m
            </button>
          ))}
        </div>
      </div>
      <div className="flex items-center justify-between">
        <span className="tabular-nums text-[22px] font-semibold text-[#f5f5f7] tracking-[-0.02em]">
          {mm}:{ss}
        </span>
        <div className="flex items-center gap-1.5">
          <button
            onClick={() => setRunning((r) => !r)}
            className="px-3 py-1.5 rounded-full bg-[#30d158] hover:bg-[#34c759] text-black font-semibold text-[11px] flex items-center gap-1 cursor-pointer transition"
          >
            {running ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3 fill-black" />}
            {running ? 'Pause' : 'Start'}
          </button>
          <button
            onClick={() => { setRunning(false); setSeconds(preset * 60); }}
            className="p-1.5 rounded-full bg-white/[0.08] hover:bg-white/[0.15] text-[#d1d1d6] cursor-pointer transition"
            title="Reset"
          >
            <RotateCcw className="w-3 h-3" />
          </button>
        </div>
      </div>
      <div className="text-[10px] text-[#8e8e93]">Block abschließen = +50 Bonus-XP</div>
    </div>
  );
}

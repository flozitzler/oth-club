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
    <div className="p-3 rounded-2xl bg-slate-900 border border-slate-800 space-y-2">
      <div className="flex items-center justify-between text-[11px]">
        <span className="font-bold text-slate-200 flex items-center gap-1.5">
          <Timer className="w-3.5 h-3.5 text-emerald-400" /> Fokus-Timer
        </span>
        <div className="flex gap-1">
          {[15, 25].map((m) => (
            <button
              key={m}
              onClick={() => switchPreset(m)}
              className={`px-1.5 py-0.5 rounded text-[10px] font-bold cursor-pointer ${
                preset === m ? 'bg-emerald-500/20 text-emerald-300' : 'text-slate-500 hover:text-slate-300'
              }`}
            >
              {m}m
            </button>
          ))}
        </div>
      </div>
      <div className="flex items-center justify-between">
        <span className="font-mono text-lg font-extrabold text-white tracking-wider">
          {mm}:{ss}
        </span>
        <div className="flex items-center gap-1">
          <button
            onClick={() => setRunning((r) => !r)}
            className="px-2.5 py-1 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-[11px] flex items-center gap-1 cursor-pointer"
          >
            {running ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
            {running ? 'Pause' : 'Start'}
          </button>
          <button
            onClick={() => { setRunning(false); setSeconds(preset * 60); }}
            className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 cursor-pointer"
            title="Reset"
          >
            <RotateCcw className="w-3 h-3" />
          </button>
        </div>
      </div>
      <div className="text-[10px] text-slate-500">Block abschließen = +50 Bonus-XP</div>
    </div>
  );
}

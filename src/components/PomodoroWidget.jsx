import React, { useEffect, useState } from 'react';
import { Timer, Play, Pause, RotateCcw, Sparkles } from 'lucide-react';
import { playLevelUp, triggerConfetti } from '../utils/soundFx';

const MODES = [
  { mins: 5, breakMins: 1, label: '5m', title: '5-Min-Startregel gegen Prokrastination' },
  { mins: 15, breakMins: 3, label: '15m', title: 'ADHS-Sprint (15/3)' },
  { mins: 25, breakMins: 5, label: '25m', title: 'Klassischer Pomodoro (25/5)' },
  { mins: 50, breakMins: 10, label: '50m', title: 'Deep Work Klausur-Block (50/10)' },
];

export default function PomodoroWidget({ onCompleteSprint, onOpenMethods }) {
  const [modeIdx, setModeIdx] = useState(1); // default 15m ADHS sprint
  const [phase, setPhase] = useState('focus'); // 'focus' | 'break'
  const [seconds, setSeconds] = useState(MODES[1].mins * 60);
  const [running, setRunning] = useState(false);

  const activeMode = MODES[modeIdx];

  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => {
      setSeconds((s) => {
        if (s <= 1) {
          setRunning(false);
          playLevelUp();
          if (phase === 'focus') {
            triggerConfetti();
            if (onCompleteSprint) onCompleteSprint(activeMode.mins >= 25 ? 75 : 50);
            setPhase('break');
            return activeMode.breakMins * 60;
          } else {
            setPhase('focus');
            return activeMode.mins * 60;
          }
        }
        return s - 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [running, phase, activeMode, onCompleteSprint]);

  const switchMode = (idx) => {
    setRunning(false);
    setModeIdx(idx);
    setPhase('focus');
    setSeconds(MODES[idx].mins * 60);
  };

  const mm = String(Math.floor(seconds / 60)).padStart(2, '0');
  const ss = String(seconds % 60).padStart(2, '0');

  return (
    <div className="p-3.5 rounded-2xl bg-[#1c1c1e]/90 border border-white/[0.08] space-y-2.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]">
      <div className="flex items-center justify-between gap-1 text-[11px]">
        <span className="font-medium text-[#f5f5f7] flex items-center gap-1.5">
          <Timer className={`w-3.5 h-3.5 ${phase === 'break' ? 'text-[#64d2ff]' : 'text-[#30d158]'}`} />
          {phase === 'break' ? 'Pause' : 'Fokus-Timer'}
        </span>
        <div className="flex gap-0.5 bg-white/[0.06] p-0.5 rounded-full">
          {MODES.map((m, i) => (
            <button
              key={m.mins}
              onClick={() => switchMode(i)}
              title={m.title}
              className={`px-1.5 py-0.5 rounded-full text-[10px] font-semibold cursor-pointer transition ${
                modeIdx === i ? 'bg-white/[0.2] text-white' : 'text-[#8e8e93] hover:text-white'
              }`}
            >
              {m.label}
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
            className={`px-3 py-1.5 rounded-full font-semibold text-[11px] flex items-center gap-1 cursor-pointer transition ${
              phase === 'break'
                ? 'bg-[#64d2ff] text-black hover:bg-[#82dcff]'
                : 'bg-[#30d158] hover:bg-[#34c759] text-black'
            }`}
          >
            {running ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3 fill-black" />}
            {running ? 'Pause' : 'Start'}
          </button>
          <button
            onClick={() => {
              setRunning(false);
              setPhase('focus');
              setSeconds(activeMode.mins * 60);
            }}
            className="p-1.5 rounded-full bg-white/[0.08] hover:bg-white/[0.15] text-[#d1d1d6] cursor-pointer transition"
            title="Reset"
          >
            <RotateCcw className="w-3 h-3" />
          </button>
        </div>
      </div>
      <div className="flex items-center justify-between text-[10px]">
        <span className="text-[#8e8e93]">
          {phase === 'break' ? 'Kurz aufstehen & Wasser trinken' : 'Block fertig = +50–75 XP'}
        </span>
        {onOpenMethods && (
          <button
            onClick={onOpenMethods}
            className="text-[#64d2ff] hover:underline font-medium inline-flex items-center gap-0.5 cursor-pointer"
          >
            <Sparkles className="w-2.5 h-2.5" /> 5 Methoden
          </button>
        )}
      </div>
    </div>
  );
}

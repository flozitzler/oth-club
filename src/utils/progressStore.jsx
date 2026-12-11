import React, { useCallback, useEffect, useState } from 'react';
import { CheckCircle2 } from 'lucide-react';

/**
 * Zentrale, dauerhafte Progress-Speicherung in localStorage (überlebt Reload & Neustart)
 * für Masterblätter, Graphen, Audio-Positionen, Ketten-Trainer & Lektionen.
 */

const PREFIX = 'studyflow_progress_v1_';

export function loadProgress(key, fallback) {
  try {
    const raw = localStorage.getItem(PREFIX + key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

export function saveProgress(key, value) {
  try {
    localStorage.setItem(PREFIX + key, JSON.stringify(value));
    window.dispatchEvent(new CustomEvent('studyflow-progress-updated', { detail: { key } }));
  } catch {
    // ignore quota errors
  }
}

/**
 * Hook für Set-artigen Fortschritt (z. B. abgehakte Karten-IDs oder gehörte Audio-IDs).
 */
export function useProgressList(key) {
  const [ids, setIds] = useState(() => loadProgress(key, []));

  useEffect(() => {
    const onSync = (e) => {
      if (!e.detail?.key || e.detail.key === key) {
        setIds(loadProgress(key, []));
      }
    };
    window.addEventListener('studyflow-progress-updated', onSync);
    return () => window.removeEventListener('studyflow-progress-updated', onSync);
  }, [key]);

  const toggle = useCallback(
    (id) => {
      setIds((prev) => {
        const next = prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id];
        saveProgress(key, next);
        return next;
      });
    },
    [key]
  );

  const markDone = useCallback(
    (id) => {
      setIds((prev) => {
        if (prev.includes(id)) return prev;
        const next = [...prev, id];
        saveProgress(key, next);
        return next;
      });
    },
    [key]
  );

  const reset = useCallback(() => {
    setIds([]);
    saveProgress(key, []);
  }, [key]);

  return { ids, toggle, markDone, reset };
}

/**
 * Hook für Map-artigen Fortschritt (z. B. Audio-Hörposition in Sekunden pro Episode).
 */
export function useProgressMap(key) {
  const [map, setMap] = useState(() => loadProgress(key, {}));

  const setEntry = useCallback(
    (id, val) => {
      setMap((prev) => {
        const next = { ...prev, [id]: val };
        saveProgress(key, next);
        return next;
      });
    },
    [key]
  );

  return { map, setEntry };
}

/**
 * Einheitliche, ruhige Fortschrittsleiste für alle StudyFlow-Bereiche.
 */
export function ProgressBar({ done, total, label = 'Fortschritt', color = '#38bdf8', compact = false }) {
  const safeTotal = Math.max(1, total || 1);
  const clamped = Math.min(done || 0, safeTotal);
  const pct = Math.round((clamped / safeTotal) * 100);

  return (
    <div className={compact ? 'space-y-1' : 'rounded-2xl bg-white/[0.04] border border-white/10 px-4 py-3 space-y-2'}>
      <div className="flex items-center justify-between gap-2 text-xs">
        <span className="font-bold text-slate-300 inline-flex items-center gap-1.5">
          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
          {label}
        </span>
        <span className="font-mono font-extrabold text-white tabular-nums">
          {clamped} / {safeTotal} ({pct} %)
        </span>
      </div>
      <div className="w-full h-2.5 rounded-full bg-slate-800/80 overflow-hidden">
        <div
          className="h-full rounded-full transition-all duration-300"
          style={{ width: `${pct}%`, backgroundColor: pct === 100 ? '#10b981' : color }}
        />
      </div>
    </div>
  );
}

import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Layers, RotateCcw, Check, X, Sparkles, Flame, Trophy, Shuffle, Keyboard
} from 'lucide-react';
import { SUBJECTS, getAllLessons } from '../data';
import { playCorrect, playWrong, playFlip, playLevelUp, triggerConfetti } from '../utils/soundFx';

const MASTERED_KEY = 'oth_club_mastered_cards_v1';

function buildDeck() {
  const cards = [];
  for (const lesson of getAllLessons()) {
    const s = lesson.summary;
    if (!s) continue;
    cards.push({
      id: `${lesson.id}-merke`,
      subjectId: lesson.subjectId,
      subjectShort: lesson.subjectShort,
      subjectColor: lesson.subjectColor,
      tag: '🎯 Klausur-Merksatz',
      front: `${lesson.title}: Was ist der zentrale Merksatz?`,
      back: s.merke,
      hint: lesson.subtitle,
    });
    if (s.trap) {
      cards.push({
        id: `${lesson.id}-trap`,
        subjectId: lesson.subjectId,
        subjectShort: lesson.subjectShort,
        subjectColor: lesson.subjectColor,
        tag: '⚠️ Klausurfalle',
        front: `Typische Prüfungsfalle bei „${lesson.title}“ – worauf fallen viele rein?`,
        back: s.trap,
        hint: s.tldr.slice(0, 95) + '…',
      });
    }
    if (s.formula) {
      cards.push({
        id: `${lesson.id}-formula`,
        subjectId: lesson.subjectId,
        subjectShort: lesson.subjectShort,
        subjectColor: lesson.subjectColor,
        tag: '📐 Formel / Schema',
        front: `Welche Formel bzw. welches Schema gehört zu „${lesson.title}“?`,
        back: s.formula,
        hint: s.example ? `Beispiel: ${s.example.slice(0, 90)}…` : lesson.subtitle,
      });
    }
  }
  return cards;
}

export default function SwipeCards({ onAwardXp }) {
  const allCards = useMemo(() => buildDeck(), []);
  const [filter, setFilter] = useState('all');
  const [masteredIds, setMasteredIds] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(MASTERED_KEY) || '[]');
    } catch {
      return [];
    }
  });
  const [queue, setQueue] = useState([]);
  const [flipped, setFlipped] = useState(false);
  const [combo, setCombo] = useState(0);
  const [sessionDone, setSessionDone] = useState(0);
  const [dragX, setDragX] = useState(0);
  const [dragging, setDragging] = useState(false);
  const startXRef = useRef(0);

  useEffect(() => {
    try {
      localStorage.setItem(MASTERED_KEY, JSON.stringify(masteredIds));
    } catch {}
  }, [masteredIds]);

  const filteredCards = useMemo(() => {
    return filter === 'all' ? allCards : allCards.filter((c) => c.subjectId === filter);
  }, [allCards, filter]);

  const initQueue = (cardsList, includeMastered = false) => {
    const pool = includeMastered
      ? [...cardsList]
      : cardsList.filter((c) => !masteredIds.includes(c.id));
    const list = pool.length > 0 ? pool : [...cardsList];
    // Shuffle
    for (let i = list.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [list[i], list[j]] = [list[j], list[i]];
    }
    setQueue(list);
    setFlipped(false);
    setDragX(0);
    setSessionDone(0);
  };

  useEffect(() => {
    initQueue(filteredCards, false);
  }, [filter]);

  const current = queue[0] || null;
  const masteredInFilter = filteredCards.filter((c) => masteredIds.includes(c.id)).length;

  const swipe = (knewIt) => {
    if (!current) return;
    setDragX(0);
    setFlipped(false);

    if (knewIt) {
      const nextCombo = combo + 1;
      setCombo(nextCombo);
      setSessionDone((n) => n + 1);
      playCorrect(nextCombo);
      if (onAwardXp) onAwardXp(nextCombo >= 5 ? 15 : 10);
      if (!masteredIds.includes(current.id)) {
        setMasteredIds((prev) => [...prev, current.id]);
      }
      const rest = queue.slice(1);
      setQueue(rest);
      if (rest.length === 0) {
        playLevelUp();
        triggerConfetti();
      }
    } else {
      // Spaced Repetition: re-insert card 3 positions later!
      setCombo(0);
      playWrong();
      const rest = queue.slice(1);
      const insertAt = Math.min(3, rest.length);
      rest.splice(insertAt, 0, current);
      setQueue(rest);
    }
  };

  // Keyboard shortcuts (Space to flip, Left = Again, Right = Got it)
  useEffect(() => {
    const onKey = (e) => {
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
      if (e.code === 'Space') {
        e.preventDefault();
        playFlip();
        setFlipped((f) => !f);
      } else if (e.code === 'ArrowRight') {
        e.preventDefault();
        swipe(true);
      } else if (e.code === 'ArrowLeft') {
        e.preventDefault();
        swipe(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  const onPointerDown = (e) => {
    startXRef.current = e.clientX;
    setDragging(true);
  };
  const onPointerMove = (e) => {
    if (!dragging) return;
    setDragX(e.clientX - startXRef.current);
  };
  const onPointerUp = () => {
    if (!dragging) return;
    setDragging(false);
    if (dragX > 95) swipe(true);
    else if (dragX < -95) swipe(false);
    else setDragX(0);
  };

  const resetMastery = () => {
    const idsInFilter = new Set(filteredCards.map((c) => c.id));
    setMasteredIds((prev) => prev.filter((id) => !idsInFilter.has(id)));
    initQueue(filteredCards, true);
  };

  const swipeHintColor =
    dragX > 45 ? 'border-emerald-400 shadow-emerald-500/20' :
    dragX < -45 ? 'border-rose-400 shadow-rose-500/20' :
    'border-slate-700';

  return (
    <div className="space-y-6 max-w-3xl mx-auto">
      {/* Header */}
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-violet-400">
            <Layers className="w-4 h-4" /> Swipe-Karteikarten · Smart Spaced Repetition
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white mt-1">
            Tinder-Modus für Klausurwissen ({allCards.length} Karten)
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            Antippen zum Umdrehen · Rechts wischen = Sitzt! · Links wischen = kommt in 3 Karten wieder.
          </p>
        </div>

        <div className="flex items-center gap-2">
          {combo >= 2 && (
            <div className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-orange-500/20 border border-orange-500/40 text-orange-300 text-xs font-extrabold animate-bounce">
              <Flame className="w-3.5 h-3.5" /> {combo}× Combo!
            </div>
          )}
          <div className="px-3 py-1.5 rounded-full bg-slate-900 border border-slate-800 text-xs font-mono text-emerald-300">
            {masteredInFilter}/{filteredCards.length} gemeistert
          </div>
        </div>
      </div>

      {/* Subject Filter Pills */}
      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => setFilter('all')}
          className={`px-3 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer ${
            filter === 'all' ? 'bg-violet-500 text-white' : 'bg-slate-900 border border-slate-800 text-slate-300 hover:text-white'
          }`}
        >
          Alle 5 Fächer ({allCards.length})
        </button>
        {SUBJECTS.map((s) => {
          const count = allCards.filter((c) => c.subjectId === s.id).length;
          return (
            <button
              key={s.id}
              onClick={() => setFilter(s.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer ${
                filter === s.id ? 'text-slate-950' : 'bg-slate-900 border border-slate-800 text-slate-300 hover:text-white'
              }`}
              style={filter === s.id ? { backgroundColor: s.color } : undefined}
            >
              {s.short} ({count})
            </button>
          );
        })}
      </div>

      {/* Progress bar */}
      <div className="space-y-1">
        <div className="flex justify-between text-xs text-slate-400">
          <span>Offen im Stapel: <strong className="text-white">{queue.length}</strong></span>
          <span>Heute geübt: <strong className="text-violet-300">{sessionDone}</strong></span>
        </div>
        <div className="h-2 rounded-full bg-slate-900 overflow-hidden border border-slate-800">
          <div
            className="h-full bg-gradient-to-r from-violet-500 to-emerald-400 transition-all duration-300"
            style={{ width: `${Math.round((masteredInFilter / Math.max(1, filteredCards.length)) * 100)}%` }}
          />
        </div>
      </div>

      {/* Swipe Card Stage */}
      {current ? (
        <div className="space-y-4">
          <div
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={onPointerUp}
            onPointerCancel={onPointerUp}
            onClick={() => {
              if (Math.abs(dragX) < 10) {
                playFlip();
                setFlipped((f) => !f);
              }
            }}
            style={{
              transform: `translateX(${dragX}px) rotate(${dragX * 0.04}deg)`,
              transition: dragging ? 'none' : 'transform 0.25s ease-out',
            }}
            className={`relative min-h-[300px] sm:min-h-[330px] p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-slate-900 via-slate-900 to-slate-950 border-2 ${swipeHintColor} shadow-2xl cursor-pointer select-none flex flex-col justify-between touch-none`}
          >
            {/* Swipe Stamp Indicators */}
            {dragX > 45 && (
              <div className="absolute top-5 right-5 px-3 py-1 rounded-xl border-2 border-emerald-400 text-emerald-300 font-extrabold text-xs rotate-6 bg-emerald-500/15">
                SITZT! ✅
              </div>
            )}
            {dragX < -45 && (
              <div className="absolute top-5 left-5 px-3 py-1 rounded-xl border-2 border-rose-400 text-rose-300 font-extrabold text-xs -rotate-6 bg-rose-500/15">
                NOCHMAL 🔁
              </div>
            )}

            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span
                  className="text-xs font-extrabold px-2.5 py-0.5 rounded-full text-slate-950"
                  style={{ backgroundColor: current.subjectColor }}
                >
                  {current.subjectShort}
                </span>
                <span className="text-xs font-semibold text-slate-300">{current.tag}</span>
              </div>
              <span className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-slate-800 text-slate-300">
                {flipped ? 'Antwort' : 'Frage'}
              </span>
            </div>

            <div className="my-6 text-center space-y-3">
              {!flipped ? (
                <>
                  <h2 className="text-xl sm:text-2xl font-extrabold text-white leading-snug">
                    {current.front}
                  </h2>
                  <p className="text-xs text-slate-400 max-w-lg mx-auto">
                    Erst selbst im Kopf formulieren – dann antippen oder Leertaste drücken!
                  </p>
                </>
              ) : (
                <>
                  <div className="text-base sm:text-lg font-bold text-emerald-200 leading-relaxed max-w-xl mx-auto">
                    {current.back}
                  </div>
                  {current.hint && (
                    <div className="text-xs text-slate-400 pt-2 border-t border-slate-800 max-w-lg mx-auto">
                      💡 {current.hint}
                    </div>
                  )}
                </>
              )}
            </div>

            <div className="flex items-center justify-between text-[11px] text-slate-500">
              <span>← Nochmal (in 3 Karten)</span>
              <span className="text-slate-400 font-semibold">Tippen zum Drehen</span>
              <span>Sitzt! (+10 XP) →</span>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="grid grid-cols-3 gap-3">
            <button
              onClick={() => swipe(false)}
              className="py-3.5 px-4 rounded-2xl bg-rose-500/15 hover:bg-rose-500/25 border border-rose-500/40 text-rose-300 font-extrabold text-sm flex items-center justify-center gap-2 cursor-pointer transition"
            >
              <X className="w-5 h-5" /> Nochmal
            </button>
            <button
              onClick={() => { playFlip(); setFlipped((f) => !f); }}
              className="py-3.5 px-4 rounded-2xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-white font-bold text-sm flex items-center justify-center gap-2 cursor-pointer transition"
            >
              <RotateCcw className="w-4 h-4" /> Umdrehen
            </button>
            <button
              onClick={() => swipe(true)}
              className="py-3.5 px-4 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold text-sm flex items-center justify-center gap-2 cursor-pointer transition shadow-lg shadow-emerald-500/20"
            >
              <Check className="w-5 h-5" /> Sitzt!
            </button>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 pt-1">
            <span className="inline-flex items-center gap-1.5">
              <Keyboard className="w-3.5 h-3.5" /> Tastatur: <kbd className="px-1.5 py-0.5 rounded bg-slate-800 text-slate-300">Space</kbd> drehen · <kbd className="px-1.5 py-0.5 rounded bg-slate-800 text-slate-300">←</kbd> nochmal · <kbd className="px-1.5 py-0.5 rounded bg-slate-800 text-slate-300">→</kbd> sitzt
            </span>
            <button onClick={() => initQueue(filteredCards, true)} className="inline-flex items-center gap-1 text-slate-400 hover:text-white cursor-pointer">
              <Shuffle className="w-3.5 h-3.5" /> Neu mischen
            </button>
          </div>
        </div>
      ) : (
        <div className="p-8 rounded-3xl bg-slate-900 border border-emerald-500/40 text-center space-y-4">
          <div className="w-16 h-16 mx-auto rounded-2xl bg-emerald-500/20 flex items-center justify-center">
            <Trophy className="w-8 h-8 text-emerald-400" />
          </div>
          <h2 className="text-2xl font-extrabold text-white">Alle Karten in diesem Stapel sitzen! 🔥</h2>
          <p className="text-sm text-slate-400">
            Du hast alle {filteredCards.length} Karten gemeistert. Starte eine neue Wiederholungsrunde oder wechsle das Fach!
          </p>
          <div className="flex flex-wrap justify-center gap-2">
            <button
              onClick={resetMastery}
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-violet-500 hover:bg-violet-400 text-white font-bold text-sm cursor-pointer"
            >
              <Sparkles className="w-4 h-4" /> Stapel komplett neu durchgehen
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

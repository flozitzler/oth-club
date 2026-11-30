import React, { useState } from 'react';
import { ArrowLeft, Headphones, CheckCircle2, Play, Sliders, FileText, ExternalLink, ChevronDown, ChevronUp, Pencil, Film } from 'lucide-react';

const IS_LOCAL =
  typeof window !== 'undefined' &&
  (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1');

export default function SubjectView({
  subject,
  completedLessons,
  onBack,
  onOpenLesson,
  onOpenPodcast,
  onOpenGraphTrainer,
}) {
  const [showPdfs, setShowPdfs] = useState(false);
  const [showChapterVideo, setShowChapterVideo] = useState(false);
  const doneCount = subject.lessons.filter((l) => completedLessons.includes(l.id)).length;
  const pct = Math.round((doneCount / subject.lessons.length) * 100);
  const nextIdx = subject.lessons.findIndex((l) => !completedLessons.includes(l.id));

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <button
        onClick={onBack}
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-400 hover:text-white cursor-pointer"
      >
        <ArrowLeft className="w-4 h-4" /> Alle 5 Fächer
      </button>

      {/* Hero Subject Header */}
      <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 relative overflow-hidden">
        <div
          className="pointer-events-none absolute -top-24 -right-24 w-72 h-72 rounded-full blur-3xl opacity-20"
          style={{ backgroundColor: subject.color }}
        />
        <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2">
              <span
                className="text-xs font-extrabold px-2.5 py-0.5 rounded-full text-slate-950"
                style={{ backgroundColor: subject.color }}
              >
                {subject.short}
              </span>
              <span className="text-xs px-2.5 py-0.5 rounded-full bg-slate-800 text-slate-300">
                {subject.badge}
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white">{subject.name}</h1>
            <div className="text-xs text-slate-400">{subject.prof} · {subject.examInfo}</div>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0 self-start">
            <button
              onClick={() => setShowChapterVideo((v) => !v)}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#ff4458] hover:bg-[#ff5a6c] text-xs font-extrabold text-white cursor-pointer shadow"
            >
              <Film className="w-4 h-4" />
              {showChapterVideo ? 'Erklär-Reel ausblenden' : `${subject.short} Erklär-Reel (9:16)`}
            </button>
            {subject.id === 'wp' && onOpenGraphTrainer && (
              <button
                onClick={onOpenGraphTrainer}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-amber-500 hover:bg-amber-400 text-xs font-extrabold text-slate-950 cursor-pointer shadow"
              >
                <Pencil className="w-4 h-4" />
                Graphen zeichnen (9)
              </button>
            )}
            <button
              onClick={() => onOpenPodcast(subject.id)}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#202c33] hover:bg-[#2a3942] border border-[#2f3e46] text-xs font-bold text-[#e9edef] cursor-pointer"
            >
              <Headphones className="w-4 h-4" style={{ color: subject.color }} />
              Podcast
            </button>
          </div>
        </div>

        {showChapterVideo && (
          <div className="relative z-10 mt-5 rounded-2xl overflow-hidden border border-[#222e35] bg-[#0b141a]">
            <div className="py-5 px-4 flex justify-center items-center bg-gradient-to-b from-[#111b21] to-[#0b141a]">
              <div className="w-full max-w-[330px] aspect-[9/16] rounded-[26px] overflow-hidden border-2 border-[#2a3942] bg-[#f0eee6] shadow-2xl">
                <video
                  controls
                  playsInline
                  className="w-full h-full object-cover"
                  src={`${import.meta.env.BASE_URL}videos/${subject.id}-chapter.mp4`}
                />
              </div>
            </div>
            <div className="px-4 py-2.5 bg-[#111b21] border-t border-[#222e35] flex flex-wrap items-center justify-between gap-2 text-xs text-[#aebac1]">
              <span>🎬 {subject.short} Papier-Diorama Reel · im YouTube/Insta-Stil</span>
              <span className="text-[11px] text-[#00a884] font-semibold">9:16 Full HD · Voice + Karaoke + SFX</span>
            </div>
          </div>
        )}

        {/* Mastery bar */}
        <div className="relative z-10 mt-5 space-y-1.5">
          <div className="flex justify-between text-xs">
            <span className="text-slate-400 font-medium">Lernpfad-Fortschritt</span>
            <span className="font-mono font-bold text-white">{doneCount}/{subject.lessons.length} Lektionen ({pct} %)</span>
          </div>
          <div className="h-2.5 rounded-full bg-slate-800 overflow-hidden">
            <div className="h-full transition-all duration-500" style={{ width: `${pct}%`, backgroundColor: subject.color }} />
          </div>
        </div>

        {/* Prof-Tip Box */}
        <div className="relative z-10 mt-4 p-3.5 rounded-2xl bg-slate-950/75 border border-slate-800 text-xs text-slate-300 leading-relaxed">
          <span className="font-bold text-white">🎯 Prüfungs-Code: </span>
          {subject.profTip}
        </div>
      </div>

      {/* Official Professor / ELO PDFs Library (local dev) or ELO hint (public web) */}
      {IS_LOCAL && subject.officialPdfs && subject.officialPdfs.length > 0 ? (
        <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-3">
          <button
            onClick={() => setShowPdfs(!showPdfs)}
            className="w-full flex items-center justify-between text-xs font-bold text-emerald-300 cursor-pointer"
          >
            <span className="flex items-center gap-2">
              <FileText className="w-4 h-4" />
              Offizielle Prof- &amp; ELO-Unterlagen aus „7. Semester OTH Rgb“ ({subject.officialPdfs.length} PDFs)
            </span>
            {showPdfs ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </button>
          {showPdfs && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
              {subject.officialPdfs.map((pdf) => (
                <a
                  key={pdf.path}
                  href={`/prof-pdf/${encodeURI(pdf.path)}`}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between gap-2 px-3 py-2.5 rounded-xl bg-slate-950 border border-slate-800 hover:border-emerald-500/50 text-xs text-slate-200 transition"
                >
                  <span className="truncate">{pdf.label}</span>
                  <ExternalLink className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                </a>
              ))}
            </div>
          )}
        </div>
      ) : (
        <div className="px-4 py-3 rounded-2xl bg-slate-900/60 border border-slate-800 text-xs text-slate-400 flex items-center gap-2">
          <FileText className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>Original-Vorlesungsfolien liegen auf ELO der OTH Regensburg – hier trainierst du alle Konzepte, Rechenwege &amp; Klausurfallen interaktiv!</span>
        </div>
      )}

      {/* SimpleClub Vertical Learning Path */}
      <div className="space-y-3">
        <div className="text-xs font-bold uppercase tracking-wider text-slate-400">
          Dein SimpleClub-Lernpfad (Video → Spickzettel → Übungen)
        </div>
        <div className="space-y-3">
          {subject.lessons.map((lesson, idx) => {
            const done = completedLessons.includes(lesson.id);
            const isNext = idx === nextIdx;
            return (
              <div
                key={lesson.id}
                onClick={() => onOpenLesson(subject.id, lesson.id)}
                className={`p-4 sm:p-5 rounded-2xl border transition cursor-pointer flex items-center justify-between gap-4 ${
                  isNext
                    ? 'bg-slate-900 border-white/30 shadow-lg'
                    : 'bg-slate-900/60 border-slate-800 hover:border-slate-600'
                }`}
              >
                <div className="flex items-start gap-4">
                  <div
                    className={`w-11 h-11 rounded-2xl flex items-center justify-center font-extrabold text-sm shrink-0 ${
                      done
                        ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40'
                        : isNext
                        ? 'text-slate-950 animate-pulse-soft'
                        : 'bg-slate-800 text-slate-400'
                    }`}
                    style={!done && isNext ? { backgroundColor: subject.color } : undefined}
                  >
                    {done ? <CheckCircle2 className="w-5 h-5" /> : idx + 1}
                  </div>
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-bold text-base text-white">{lesson.title}</h3>
                      {isNext && (
                        <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                          Als Nächstes dran
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-slate-400 mt-0.5">{lesson.subtitle}</p>
                    <div className="flex flex-wrap items-center gap-2.5 mt-2 text-[11px] text-slate-400">
                      <span>🎬 Erklärclip + 9:16 Papier-Reel</span>
                      <span>·</span>
                      <span>✅ {lesson.exercises.length} Übungen</span>
                      {lesson.diagramId && (
                        <>
                          <span>·</span>
                          <span className="inline-flex items-center gap-1 text-indigo-300 font-semibold">
                            <Sliders className="w-3 h-3" /> Interaktives Lab
                          </span>
                        </>
                      )}
                      <span>·</span>
                      <span className="text-amber-300 font-semibold">+{lesson.xp} XP</span>
                    </div>
                  </div>
                </div>

                <button
                  className="px-4 py-2 rounded-xl text-xs font-bold shrink-0 flex items-center gap-1.5 cursor-pointer"
                  style={
                    done
                      ? { backgroundColor: 'rgba(30,41,59,1)', color: '#e2e8f0' }
                      : { backgroundColor: subject.color, color: '#020617' }
                  }
                >
                  <Play className="w-3.5 h-3.5" /> {done ? 'Wiederholen' : 'Starten'}
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

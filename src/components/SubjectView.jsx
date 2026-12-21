import React, { useState } from 'react';
import {
  ArrowLeft, Headphones, CheckCircle2, Play, Sliders, FileText,
  ExternalLink, ChevronDown, ChevronUp, Pencil, Film
} from 'lucide-react';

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
  const isEn = subject?.lang === 'en' || subject?.id === 'cc' || subject?.id === 'prm';
  const doneCount = subject.lessons.filter((l) => completedLessons.includes(l.id)).length;
  const pct = Math.round((doneCount / subject.lessons.length) * 100);
  const nextIdx = subject.lessons.findIndex((l) => !completedLessons.includes(l.id));

  return (
    <div className="space-y-6 max-w-4xl mx-auto animate-slide-up">
      <button
        onClick={onBack}
        className="inline-flex items-center gap-1.5 text-xs font-medium text-[#0a84ff] hover:text-[#409cff] cursor-pointer transition"
      >
        <ArrowLeft className="w-4 h-4" /> {isEn ? 'All 5 Subjects' : 'Alle 5 Fächer'}
      </button>

      {/* Apple Glass Hero Subject Header */}
      <div className="p-6 sm:p-7 rounded-[28px] apple-glass relative overflow-hidden">
        <div
          className="pointer-events-none absolute -top-24 -right-24 w-72 h-72 rounded-full blur-3xl opacity-20"
          style={{ backgroundColor: subject.color }}
        />
        <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2">
              <span
                className="text-xs font-semibold px-2.5 py-0.5 rounded-full text-black"
                style={{ backgroundColor: subject.color }}
              >
                {subject.short}
              </span>
              <span className="text-xs px-2.5 py-0.5 rounded-full bg-white/[0.08] text-[#d1d1d6]">
                {subject.badge}
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-semibold tracking-[-0.025em] text-[#f5f5f7]">
              {subject.name}
            </h1>
            <div className="text-xs text-[#98989d]">{subject.prof} · {subject.examInfo}</div>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0 self-start">
            <button
              onClick={() => setShowChapterVideo((v) => !v)}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#0071e3] hover:bg-[#0077ed] text-xs font-semibold text-white cursor-pointer transition shadow-[0_4px_16px_rgba(10,132,255,0.35)]"
            >
              <Film className="w-4 h-4" />
              {showChapterVideo
                ? (isEn ? 'Hide Explainer Reel' : 'Erklär-Reel ausblenden')
                : (isEn ? `${subject.short} Explainer Reel (9:16)` : `${subject.short} Erklär-Reel (9:16)`)}
            </button>
            {subject.id === 'wp' && onOpenGraphTrainer && (
              <button
                onClick={onOpenGraphTrainer}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#ff9f0a] hover:bg-[#ffb340] text-xs font-semibold text-black cursor-pointer transition"
              >
                <Pencil className="w-4 h-4" />
                Graphen zeichnen (9)
              </button>
            )}
            <button
              onClick={() => onOpenPodcast(subject.id)}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-white/[0.08] hover:bg-white/[0.15] border border-white/[0.1] text-xs font-semibold text-[#f5f5f7] cursor-pointer transition"
            >
              <Headphones className="w-4 h-4" style={{ color: subject.color }} />
              Podcast
            </button>
          </div>
        </div>

        {/* Sleek iPhone-Frame 9:16 Paper-Diorama Reel Player */}
        {showChapterVideo && (
          <div className="relative z-10 mt-6 rounded-[24px] overflow-hidden border border-white/[0.1] bg-black/70 backdrop-blur-xl">
            <div className="py-6 px-4 flex justify-center items-center bg-gradient-to-b from-white/[0.03] to-black/60">
              <div className="w-full max-w-[330px] aspect-[9/16] rounded-[34px] p-1.5 bg-gradient-to-b from-white/20 via-white/10 to-white/5 shadow-[0_24px_60px_rgba(0,0,0,0.7)]">
                <div className="w-full h-full rounded-[28px] overflow-hidden bg-[#f0eee6]">
                  <video
                    controls
                    playsInline
                    className="w-full h-full object-cover"
                    src={`${import.meta.env.BASE_URL}videos/${subject.id}-chapter.mp4`}
                  />
                </div>
              </div>
            </div>
            <div className="px-5 py-3 bg-[#1c1c1e]/90 border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-2 text-xs text-[#98989d]">
              <span className="text-[#f5f5f7] font-medium">
                🎬 {subject.short} {isEn ? 'Paper Diorama Reel · Short-Form Style' : 'Papier-Diorama Reel · im YouTube/Insta-Stil'}
              </span>
              <span className="text-[11px] text-[#64d2ff] font-medium">9:16 Full HD · Voice + Karaoke + SFX</span>
            </div>
          </div>
        )}

        {/* Mastery bar */}
        <div className="relative z-10 mt-6 space-y-2">
          <div className="flex justify-between text-xs">
            <span className="text-[#98989d] font-medium">{isEn ? 'Learning Path Progress' : 'Lernpfad-Fortschritt'}</span>
            <span className="tabular-nums font-semibold text-[#f5f5f7]">
              {doneCount}/{subject.lessons.length} {isEn ? 'Lessons' : 'Lektionen'} ({pct}%)
            </span>
          </div>
          <div className="h-2 rounded-full bg-white/[0.08] overflow-hidden">
            <div
              className="h-full rounded-full transition-all duration-500"
              style={{ width: `${pct}%`, backgroundColor: subject.color }}
            />
          </div>
        </div>

        {/* Prof-Tip Box */}
        <div className="relative z-10 mt-4 p-4 rounded-2xl bg-black/35 border border-white/[0.08] text-xs text-[#d1d1d6] leading-relaxed">
          <span className="font-semibold text-[#f5f5f7]">{isEn ? '🎯 Exam Strategy: ' : '🎯 Prüfungs-Code: '}</span>
          {subject.profTip}
        </div>
      </div>

      {/* Official Professor / ELO PDFs Library */}
      {IS_LOCAL && subject.officialPdfs && subject.officialPdfs.length > 0 ? (
        <div className="p-4 rounded-[22px] apple-glass space-y-3">
          <button
            onClick={() => setShowPdfs(!showPdfs)}
            className="w-full flex items-center justify-between text-xs font-semibold text-[#30d158] cursor-pointer"
          >
            <span className="flex items-center gap-2">
              <FileText className="w-4 h-4" />
              {isEn
                ? `Official Lecture & ELO Materials (${subject.officialPdfs.length} PDFs)`
                : `Offizielle Prof- & ELO-Unterlagen aus „7. Semester OTH Rgb“ (${subject.officialPdfs.length} PDFs)`}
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
                  className="flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] border border-white/[0.08] text-xs text-[#f5f5f7] transition"
                >
                  <span className="truncate">{pdf.label}</span>
                  <ExternalLink className="w-3.5 h-3.5 text-[#0a84ff] shrink-0" />
                </a>
              ))}
            </div>
          )}
        </div>
      ) : (
        <div className="px-4 py-3.5 rounded-[20px] apple-glass text-xs text-[#98989d] flex items-center gap-2.5">
          <FileText className="w-4 h-4 text-[#0a84ff] shrink-0" />
          <span>
            {isEn
              ? 'Original lecture slides are hosted on OTH Regensburg ELO — here you train all concepts, calculations & exam traps interactively.'
              : 'Original-Vorlesungsfolien liegen auf ELO der OTH Regensburg – hier trainierst du alle Konzepte, Rechenwege & Klausurfallen interaktiv.'}
          </span>
        </div>
      )}

      {/* Apple Grouped Learning Path */}
      <div className="space-y-3">
        <div className="text-xs font-semibold text-[#8e8e93] px-1">
          {isEn ? 'Your Learning Path (Explainer Clip & Reel → Cheat Sheet → Exercises)' : 'Dein Lernpfad (Erklärclip & Reel → Spickzettel → Übungen)'}
        </div>
        <div className="space-y-3">
          {subject.lessons.map((lesson, idx) => {
            const done = completedLessons.includes(lesson.id);
            const isNext = idx === nextIdx;
            return (
              <div
                key={lesson.id}
                onClick={() => onOpenLesson(subject.id, lesson.id)}
                className={`p-4 sm:p-5 rounded-[22px] border transition cursor-pointer flex items-center justify-between gap-4 apple-glass apple-glass-hover ${
                  isNext ? 'border-[#0a84ff]/45' : ''
                }`}
              >
                <div className="flex items-start gap-4">
                  <div
                    className={`w-11 h-11 rounded-[14px] flex items-center justify-center font-semibold text-sm shrink-0 ${
                      done
                        ? 'bg-[#30d158]/15 text-[#30d158] border border-[#30d158]/35'
                        : isNext
                        ? 'text-black animate-pulse-soft shadow-sm'
                        : 'bg-white/[0.08] text-[#d1d1d6]'
                    }`}
                    style={!done && isNext ? { backgroundColor: subject.color } : undefined}
                  >
                    {done ? <CheckCircle2 className="w-5 h-5" /> : idx + 1}
                  </div>
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-semibold text-[15px] tracking-[-0.01em] text-[#f5f5f7]">
                        {lesson.title}
                      </h3>
                      {isNext && (
                        <span className="text-[10px] font-semibold px-2.5 py-0.5 rounded-full bg-[#0a84ff]/20 text-[#64d2ff] border border-[#0a84ff]/30">
                          {isEn ? 'Up Next' : 'Als Nächstes dran'}
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-[#98989d] mt-0.5">{lesson.subtitle}</p>
                    <div className="flex flex-wrap items-center gap-2.5 mt-2 text-[11px] text-[#8e8e93]">
                      <span>{isEn ? '🎬 Explainer Clip + 9:16 Paper Reel' : '🎬 Erklärclip + 9:16 Papier-Reel'}</span>
                      <span>·</span>
                      <span>✅ {lesson.exercises.length} {isEn ? 'Exercises' : 'Übungen'}</span>
                      {lesson.diagramId && (
                        <>
                          <span>·</span>
                          <span className="inline-flex items-center gap-1 text-[#64d2ff] font-medium">
                            <Sliders className="w-3 h-3" /> {isEn ? 'Interactive Lab' : 'Interaktives Lab'}
                          </span>
                        </>
                      )}
                      <span>·</span>
                      <span className="text-[#ff9f0a] font-medium tabular-nums">+{lesson.xp} XP</span>
                    </div>
                  </div>
                </div>

                <button
                  className="px-4 py-2 rounded-full text-xs font-semibold shrink-0 flex items-center gap-1.5 cursor-pointer transition"
                  style={
                    done
                      ? { backgroundColor: 'rgba(255,255,255,0.09)', color: '#f5f5f7' }
                      : { backgroundColor: subject.color, color: '#000000' }
                  }
                >
                  <Play className="w-3.5 h-3.5" /> {done ? (isEn ? 'Review' : 'Wiederholen') : (isEn ? 'Start' : 'Starten')}
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

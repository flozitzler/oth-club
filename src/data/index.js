import { wpSubject } from './wp';
import { iufSubject } from './iuf';
import { prmSubject } from './prm';
import { ccSubject } from './cc';
import { upsSubject } from './ups';

export const SUBJECTS = [wpSubject, iufSubject, prmSubject, ccSubject, upsSubject];

export const SUBJECT_MAP = Object.fromEntries(SUBJECTS.map((s) => [s.id, s]));

export function getAllLessons() {
  return SUBJECTS.flatMap((s) =>
    s.lessons.map((l, idx) => ({
      ...l,
      subjectId: s.id,
      subjectShort: s.short,
      subjectName: s.name,
      subjectColor: s.color,
      subjectGradient: s.gradient,
      lessonNumber: idx + 1,
    }))
  );
}

export function getAllExercises() {
  return getAllLessons().flatMap((l) =>
    l.exercises.map((ex) => ({
      ...ex,
      lessonId: l.id,
      lessonTitle: l.title,
      subjectId: l.subjectId,
      subjectShort: l.subjectShort,
      subjectColor: l.subjectColor,
    }))
  );
}

// 6-Week Catch-Up Plan (30.11.2026 -> Mid-January 2027)
export const CATCHUP_PLAN = [
  {
    week: 'Woche 1 (30.11.–06.12.)',
    tag: 'UPS-Grundlagen + Start WP',
    focus: 'UPS gleichmäßig (Bilanz, GKV/UKV, DB, Cash-Flow) · Reflective Paper CC · PRM Workshop · Start WP 1–2',
    lessons: ['ups-1', 'ups-2', 'ups-4', 'ups-5', 'wp-1', 'wp-2'],
    podcast: 'ups',
  },
  {
    week: 'Woche 2 (07.12.–13.12.)',
    tag: 'Closed-Book-Kern I',
    focus: 'IUF Leffers Lektion 1–4 komplett (Bayer DSO, Bleicher, Fiedler, DuPont/EVA/DCF) + IUF Podcast auf jeder Fahrt',
    lessons: ['iuf-1', 'iuf-2', 'iuf-3', 'iuf-4'],
    podcast: 'iuf',
  },
  {
    week: 'Woche 3 (14.12.–20.12.)',
    tag: 'Closed-Book-Kern II',
    focus: 'IUF Leffers Kap 4.3–5.3, Krones-Gastvortrag & Wörz (Lektion 5–10) + WP IS-LM & AS-AD (Lektion 3–4)',
    lessons: ['iuf-5', 'iuf-6', 'iuf-7', 'iuf-8', 'iuf-9', 'iuf-10', 'wp-3', 'wp-4'],
    podcast: 'iuf',
  },
  {
    week: 'Woche 4 (21.12.–27.12.)',
    tag: 'Weihnachts-Sprint (3h/Tag, Feiertage frei)',
    focus: 'WP komplett abschließen (Lektion 5–6 + alle 9 Diagramme blind im Zeichen-Trainer) + UPS Lektion 1–3 rechnen',
    lessons: ['wp-5', 'wp-6', 'ups-1', 'ups-2', 'ups-3'],
    podcast: 'ups',
  },
  {
    week: 'Woche 5 (28.12.–03.01.)',
    tag: 'UPS Prüfungsreif + CC Englisch',
    focus: 'UPS Lektion 4–6 (DB I–V, Cash-Flow & Belbin-Teamrollen → 1. Prüfung im Jan.!) + CC Lektion 1–5 auf Englisch durchziehen',
    lessons: ['ups-4', 'ups-5', 'ups-6', 'cc-1', 'cc-2', 'cc-3', 'cc-4', 'cc-5'],
    podcast: 'cc',
  },
  {
    week: 'Woche 6 (04.01.–15.01.)',
    tag: 'PRM Open-Book + Finale Drills',
    focus: 'PRM Lektion 1–6 (Scrum auswendig + Earned Value/NPV + Open-Book-Suche) + Fehler-Trainer auf 0 bringen!',
    lessons: ['prm-1', 'prm-2', 'prm-3', 'prm-4', 'prm-5', 'prm-6'],
    podcast: 'prm',
  },
];

// PRM Quick Open-Book Search Index (for fast Cmd+F practice!)
export const PRM_SEARCH_INDEX = [
  { term: 'Stacey Matrix', topic: 'Topic 2', rule: 'What = Agreement × How = Certainty → Simple: Traditional, Complicated: Traditional/Agile, Complex: Agile, Anarchy: no method (create clarity first).' },
  { term: 'Gemino et al. (2021)', topic: 'Topic 2', rule: '477 projects (52.2% Hybrid). No significant difference on budget/time & scope/quality; Agile & Hybrid significantly outperform Traditional on stakeholder success.' },
  { term: 'Agile Tree (Boris Gloger)', topic: 'Topic 3', rule: 'Soil Mindset → Roots Values → Trunk Principles → Branches Frameworks → Leaves Practices. Bottom is invisible with highest impact!' },
  { term: 'Principle 10 Simplicity', topic: 'Topic 3', rule: 'Maximizing the amount of work NOT done = value first via short cycles & feedback. NOT "as few PBIs as possible"!' },
  { term: 'Scrum Roles & Cancel Sprint', topic: 'Topic 4', rule: 'PO (1 person, maximizes value, SOLE authority to cancel a Sprint) · Developers (Sprint Backlog, Sizing, DoD) · SM (Servant Leader, does NOT facilitate Daily).' },
  { term: 'Artifacts & Commitments', topic: 'Topic 4', rule: 'Product Backlog → Product Goal · Sprint Backlog → Sprint Goal · Increment → Definition of Done (DoD).' },
  { term: 'Acceptance Criteria vs. DoD & User Story (Mock #2!)', topic: 'Topic 4', rule: 'Story card = 2 elements: Left = User Story (Card: As a [role], I want [goal], so that [benefit] · INVEST) + Right = Acceptance Criteria (Confirmation, Given-When-Then — NOT "so that"!). AC = 1 PBI (PO); DoD = global for ALL items (Scrum Team).' },
  { term: 'Kanban vs. Scrumban', topic: 'Topic 5', rule: 'Kanban: Pull, WIP limit, NO Sprints/roles, not for huge projects. Scrumban: Iterations ≤2w, NO roles, 1Y/6M/3M Planning Buckets + Trigger + Work Freeze.' },
  { term: 'SAFe vs. Scrum@Scale vs. SoS', topic: 'Topic 6', rule: 'SAFe: Enterprise, ART (50–125), RTE. S@S: SM Cycle (how, EAT) + PO Cycle (what, EMS). SoS: Ambassadors, lightweight coordination.' },
  { term: 'SCQA & NPS', topic: 'Topic 7', rule: 'Situation, Complication, Question, Answer. NPS (Bain) = % Promoters (9–10) − % Detractors (0–6).' },
  { term: 'Lewin vs. ADKAR', topic: 'Topic 8', rule: 'Lewin = Organization (Unfreeze, Change, Refreeze). ADKAR = Individual (Awareness, Desire, Knowledge, Ability, Reinforcement) → Always start at the FIRST score ≤ 3!' },
  { term: 'OKR Rules', topic: 'Topic 9', rule: 'Objective = qualitative WITHOUT numbers; Key Result = measurable WITH numbers. Max 4×4, 3 months, ~40% top-down / 60% bottom-up.' },
  { term: 'MTA, Traffic Light & DoI', topic: 'Topic 10', rule: 'Rising MTA line = delay! Traffic light Yellow = solvable within project, Red = Steering Board needed! DoI 5 = financial impact realized (DoI 4 = implemented only).' },
  { term: 'Earned Value (EVM)', topic: 'Topic 11', rule: 'EV ALWAYS comes first! CV = EV−AC, SV = EV−PV, CPI = EV/AC, SPI = EV/PV, EAC = BAC/CPI. < 0 or < 1 = bad!' },
  { term: 'PMO vs. Project Office', topic: 'Topic 12', rule: 'PMO = permanent, governance & standards (Directive assigns PMs!). PO = temporary for ONE single project.' },
  { term: 'NPV & Matheson Portfolio Matrix', topic: 'Topic 13', rule: 'Investment year = t0, following year = t1! Pearl (H/H), Oyster (L/H), Bread & Butter (H/L), White Elephant (L/L → stop/kill).' },
  { term: 'Design Thinking, HMW & Interviews (Chow 03.12.)', topic: 'Topic 14', rule: '5 iterative modes: Empathize, Define (POV without solution!), Ideate (HMW = open-ended), Prototype (low-res), Test. Abduction (Martin). Reinecke 2016: DT = End-User POV, small sample, deep insights. Interview: "When was the last time…" instead of "usually"!' },
  { term: 'De-facto vs. De-jure Standards', topic: 'Topic 15', rule: 'De-facto: PMBOK, ICB 4.0, PRINCE2. De-jure: DIN 69900/1, ISO 21500. PMP requires > 5 years of experience!' },
];

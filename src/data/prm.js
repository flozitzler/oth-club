export const prmSubject = {
  id: 'prm',
  short: 'PRM',
  name: 'Project Management',
  prof: 'Prof. Dr. Sabine Jaritz',
  color: '#10b981',
  gradient: 'from-emerald-500 to-teal-600',
  badge: 'Open Book · Digital (EN)',
  examInfo: '90 Min digital (CIP-Pool), Englisch, eigene PDFs erlaubt · Wortlimits beachten!',
  profTip: 'Finden statt auswendig – AUSSER Scrum! 5 True/False-Regeln: 1. Falsche Rolle = False · 2. Absolute Wörter (always/only/all) = meist False · 3. Mehr Regeln lösen kein Mindset-Problem · 4. Wert statt Menge · 5. Gemino: Hybrid ist top bei Stakeholder Success!',
  videoKey: 'prm',
  officialPdfs: [
    { label: 'Topic 01–03 – Relevance, Traditional vs. Agile, Agility (Prof. Jaritz)', path: '02_Project Management - Methods and Tools/01_Vorlesung/Topic 01-03.pdf' },
    { label: 'Topic 04a–c – Scrum Fundamentals, Master & Velocity (NEU ELO!)', path: '02_Project Management - Methods and Tools/01_Vorlesung/Topic 04c - Scrum Velocity.pdf' },
    { label: 'Scrum Guide 2020 (Official EN)', path: '02_Project Management - Methods and Tools/03_Scrum Guide und Zertifizierung/Scrum Guide 2020 (EN).pdf' },
    { label: 'Topic 06–08 – Scaling, Consulting & Change Management', path: '02_Project Management - Methods and Tools/01_Vorlesung/Topic 06-08.pdf' },
    { label: 'Topic 09–10 – OKR & Planning/Monitoring Tools', path: '02_Project Management - Methods and Tools/01_Vorlesung/Topic 10.pdf' },
    { label: 'vhb Modul 05 – Earned Value Methodology (EN)', path: '02_Project Management - Methods and Tools/02_Methoden-Module vhb/English/05 Earned Value.pdf' },
    { label: 'Topic 13 – Project Portfolio Management', path: '02_Project Management - Methods and Tools/01_Vorlesung/Topic 13.pdf' },
    { label: 'Topic 14 – Slides Prof. Rosan Chow: Design Thinking Workshop 03.12. (NEU ELO-Fassung!)', path: '02_Project Management - Methods and Tools/01_Vorlesung/Topic 14 - Design Thinking und Codesign/Slides Chow - Design Thinking Workshop 03.12. (ELO-Fassung).pdf' },
    { label: 'Topic 15 – PM Certifications', path: '02_Project Management - Methods and Tools/01_Vorlesung/Topic 15.pdf' },
    { label: 'Mock Exam #2 (12.11.2026) – Lösung & Analyse (NEU!)', path: '02_Project Management - Methods and Tools/05_Vorbereitung/2026-11-12 PRM Mock Exam 2 - Lösung und Analyse.pdf' },
  ],
  lessons: [
    {
      id: 'prm-1',
      title: 'Traditional vs. Agile, Stacey Matrix & Gemino',
      subtitle: 'Wann welcher Ansatz passt – und warum Hybrid stark ist',
      duration: '8 Min',
      xp: 60,
      profPdf: { path: '02_Project Management - Methods and Tools/01_Vorlesung/Topic 01-03.pdf', page: 16, label: 'Prof. Jaritz Topic 01–03 (PDF)' },
      originalVideo: { subjectKey: 'prm', startSec: 117, label: 'Kapitel-Video S. 2 (01:57)' },
      scenes: [
        {
          badge: 'Topic 1 & 2',
          title: 'Projects, Ambidexterity & Iron Triangle',
          bullets: [
            'Project = temporary & unique (explore) vs. Operations = ongoing & repetitive (exploit)',
            'Organizational Ambidexterity = explore + exploit gleichzeitig beherrschen',
            'Iron Triangle: Traditional = Scope fix (plan-driven) · Agile = Time & Cost fix, Scope flexibel (value-driven)'
          ],
          highlight: 'Agil: Risk fällt früh, Value steigt früh, Visibility konstant hoch!',
          caption: '5 Projektphasen: Initiation → Planning → Execution → Control → Closure.'
        },
        {
          badge: 'Stacey Matrix',
          title: 'What (Agreement) × How (Certainty)',
          bullets: [
            'Simple (nah/nah) → Traditional',
            'Complicated → Traditional ODER Agile',
            'Complex (fern) → Agile!',
            'Anarchy (Chaos) → KEINE Methode, erst Klarheit schaffen!'
          ],
          highlight: 'Alternative aus Gastvortrag: Dynaxity (Dynamics × Complexity)',
          caption: 'Falle: Bei Anarchy ist „Agile anwenden“ FALSE! Und Methoden schließen sich nicht aus (Hybrid).'
        },
        {
          badge: 'Pflichtpaper Gemino 2021',
          title: 'Ist Hybrid eine „poor second choice“?',
          bullets: [
            '52,2 % der 477 untersuchten Projekte waren Hybrid (32,9 % Traditional, 14,9 % Agile)',
            'Budget/Time & Scope/Quality: KEIN signifikanter Unterschied zwischen den Ansätzen!',
            'Stakeholder Success: Agile UND Hybrid signifikant besser → Hybrid = „maturing of PM“!'
          ],
          highlight: 'Hierarchie: Approach (Prinzipien) > Methodology (Scrum) > Practice (Daily)',
          caption: 'Echte Klausurfalle: „Agile ist bei Budget/Zeit immer überlegen“ ist FALSE!'
        }
      ],
      summary: {
        tldr: 'Traditional ist plan-driven (Scope fix), Agile value-driven (Time/Cost fix). Die Stacey Matrix ordnet Projekte nach Agreement × Certainty zu (Complex → Agile, Anarchy → erst Klarheit). Gemino et al. (2021) zeigen: Hybrid ist keine schlechte zweite Wahl, sondern beim Stakeholder Success fast gleichauf mit Agile.',
        merke: 'Operations = exploit · Projects = explore · Traditional = Scope fix · Agile = Time/Cost fix · Gemino = 52,2 % Hybrid!',
        trap: '„Agile ist immer erfolgreicher als Traditional“ = FALSE! „Anarchy → Agile“ = FALSE! „Complicated = nur Agile“ = FALSE!',
        formula: 'JIF = Zitationen im Bezugsjahr ÷ Publikationen der letzten 2 Jahre',
        example: 'Banking-App = Agile · Neubau Headquarter = Traditional · ERP-Einführung = Hybrid · Zirkus Alexander = Hybrid / Scope-Workshop.'
      },
      exercises: [
        {
          id: 'prm-1-q1',
          type: 'mc',
          question: 'What did Gemino, Horner Reich & Serrador (2021) find when comparing traditional, hybrid, and agile projects?',
          options: [
            'Agile outperformed traditional significantly on budget, time, and scope',
            'Hybrid proved to be a poor second choice across all success metrics',
            'No significant difference on budget/time or scope/quality, but agile and hybrid scored higher on stakeholder success',
            'Traditional projects achieved the highest stakeholder satisfaction'
          ],
          answer: 2,
          explanation: 'Gemino et al. (2021): Kein signifikanter Unterschied bei Budget/Zeit und Scope/Qualität, aber Agile & Hybrid klar besser bei Stakeholder Success!'
        },
        {
          id: 'prm-1-q2',
          type: 'tf',
          question: 'True or False (Iron Triangle): „In agile project management, scope is fixed upfront while time and cost remain flexible.“',
          answer: false,
          explanation: 'False! Das ist Traditional (plan-driven). In Agile (value-driven) sind Time und Cost fix (Timeboxing/Team), während Scope flexibel priorisiert wird.'
        },
        {
          id: 'prm-1-q3',
          type: 'tf',
          question: 'True or False (Stacey Matrix): „When a project sits in the Anarchy zone (far from agreement and far from certainty), Scrum is the recommended standard methodology.“',
          answer: false,
          explanation: 'False! In Anarchy hilft keine PM-Methode – erst muss Klarheit geschaffen werden. Agile gehört in die Complex-Zone.'
        },
        {
          id: 'prm-1-q4',
          type: 'mc',
          question: 'What does "Organizational Ambidexterity" mean in Project Management (Topic 1)?',
          options: [
            'Running only agile projects across the whole company',
            'Mastering both Exploit (ongoing operations) and Explore (temporary, unique projects) simultaneously',
            'Splitting every team into two shifts',
            'Replacing the Iron Triangle with Scrum'
          ],
          answer: 1,
          explanation: 'Operations = ongoing & repetitive (Exploit); Projects = temporary & unique (Explore). Ambidextrous organizations balance both!'
        },
        {
          id: 'prm-1-q5',
          type: 'mc',
          question: 'Which order correctly ranks the PM terminology hierarchy from broadest to most specific?',
          options: [
            'Practice > Methodology > Approach',
            'Approach (e.g. Agile principles) > Methodology (e.g. Scrum) > Practice (e.g. Daily Scrum)',
            'Methodology > Practice > Approach',
            'Daily > Approach > Methodology'
          ],
          answer: 1,
          explanation: 'Hierarchie (Topic 2): Approach (übergeordnete Prinzipien) > Methodology (strukturiertes Rahmenwerk wie Scrum) > Practice (einzelne Technik wie Daily oder Burndown).'
        },
        {
          id: 'prm-1-q6',
          type: 'mc',
          question: 'In the Stacey Matrix, which project type fits the COMPLICATED zone (moderate agreement & certainty)?',
          options: [
            'Exclusively Anarchy — no method works',
            'Either Traditional OR Agile (or Hybrid) depending on context',
            'Exclusively pure Scrum without any upfront planning',
            'Only operations, never projects'
          ],
          answer: 1,
          explanation: 'Klausurfalle: Simple → Traditional · Complicated → Traditional ODER Agile · Complex → Agile · Anarchy → erst Klarheit schaffen!'
        }
      ]
    },
    {
      id: 'prm-2',
      title: 'Agility: Agile Tree, Mindset & Manifesto',
      subtitle: 'Being agile vs. doing agile & Mock-Exam-Fallen',
      duration: '7 Min',
      xp: 60,
      profPdf: { path: '02_Project Management - Methods and Tools/01_Vorlesung/Topic 01-03.pdf', page: 33, label: 'Prof. Jaritz Topic 03 (PDF)' },
      originalVideo: { subjectKey: 'prm', startSec: 586, label: 'Kapitel-Video S. 5 (09:46)' },
      scenes: [
        {
          badge: 'Topic 3',
          title: 'VUCA & Der Agile Tree (Boris Gloger)',
          bullets: [
            'VUCA (Volatility, Uncertainty, Complexity, Ambiguity) → VUCA 2.0: Vision, Understanding, Clarity, Agility',
            'Baum von unten nach oben: Boden Mindset → Wurzeln Values → Stamm Principles → Äste Frameworks → Blätter Practices',
            'Unten: unsichtbar, HOHE Wirkung · Oben: sichtbar, GERINGE Wirkung!'
          ],
          highlight: 'Being agile > doing agile! Mehr Praktiken helfen NICHT bei schwachen Wurzeln!',
          caption: 'Mock #1 Q4: Firma hat Sprints & Dailies, aber Angst vor Fehlern → „Äste da, Wurzeln schwach“ = TRUE!'
        },
        {
          badge: 'Mindset & Führung',
          title: 'Growth Mindset & Leadership-Kette',
          bullets: [
            'Carol Dweck: Growth Mindset (learn from failure, feedback, mastery) vs. Fixed Mindset',
            'FAIL = Failure Always Invites Learning',
            'Kette: Agile Mindset → Servant (Greenleaf) + Vulnerable Leadership (Brown) → Psychological Safety (Edmondson) → Agility'
          ],
          highlight: '4 Manifesto Values: Individuals > Processes · Working Software > Docs · Customer > Contract · Change > Plan',
          caption: 'Achtung Falle: Die rechten Dinge im Manifesto sind NICHT wertlos – die linken zählen nur mehr!'
        },
        {
          badge: 'Mock #1 Q1 Falle',
          title: 'Principle 10: Simplicity & Incremental vs. Iterative',
          bullets: [
            'Simplicity = „maximizing the amount of work NOT done“ (Wert zuerst, kurze Feedback-Zyklen)',
            'FALSCH: „möglichst wenige PBIs je Sprint“ oder „gesamtes Backlog früh fertig machen“',
            'Incremental = fertige Teile Stück für Stück · Iterative = grobe Skizze, testen, verfeinern'
          ],
          highlight: 'Primary measure of progress (Principle 7) = Working Software!',
          caption: 'Genau bei Principle 10 lagen in Mock #1 fast alle falsch – jetzt sitzt sie!'
        }
      ],
      summary: {
        tldr: 'Der Agile Tree zeigt: Mindset und Values wirken unsichtbar am stärksten. Growth Mindset und Servant/Vulnerable Leadership ermöglichen Psychological Safety. Simplicity heißt wertorientiert arbeiten – nicht einfach wenig tun.',
        merke: 'Tree von unten: Mindset (Boden) → Values (Wurzeln) → Principles (Stamm) → Frameworks (Äste) → Practices (Blätter).',
        trap: '„Fokus auf den Stamm mit mehr Regeln“ = FALSE (Stamm = Principles, nicht Regeln!). „Dokumentation ist wertlos“ = FALSE!',
        formula: 'Agile Mindset → Servant + Vulnerable Leadership → Psychological Safety → Adaptation',
        example: 'Mock #1 Q1 Simplicity: „PO ordnet nach Wert, kurze Zyklen + Feedback zeigen was gebraucht wird“ = TRUE!'
      },
      exercises: [
        {
          id: 'prm-2-q1',
          type: 'mc',
          question: 'Mock #1 Q4: Eine Firma führt Sprints, Dailies und Reviews ein, aber Manager entscheiden alles allein und Mitarbeiter haben Angst vor Fehlern. Welche Aussage ist TRUE?',
          options: [
            'Die Firma sollte noch mehr agile Praktiken einführen',
            'Die Äste/Blätter sind umgesetzt, aber Wurzeln (Values) und Boden (Mindset) sind schwach',
            'Der Stamm des Agile Tree braucht strengere Regeln',
            'Mindset ist der sichtbarste Teil des Agile Tree'
          ],
          answer: 1,
          explanation: 'Doing agile (Blätter/Äste) ohne Being agile (Wurzeln/Boden) scheitert! Mehr Praktiken oder Regeln lösen kein Mindset-Problem.'
        },
        {
          id: 'prm-2-q2',
          type: 'tf',
          question: 'Mock #1 Q1 (Simplicity): „Applying Agile Principle 10 (Simplicity) means the team should put as few PBIs as possible into each sprint.“',
          answer: false,
          explanation: 'False! Simplicity heißt wertorientiert priorisieren und durch kurze Feedback-Zyklen unnötige Features vermeiden – NICHT künstlich möglichst wenig machen!'
        },
        {
          id: 'prm-2-q3',
          type: 'mc',
          question: 'What is the primary measure of progress according to the Agile Manifesto (Principle 7)?',
          options: [
            'Completed documentation',
            'Hours worked by the team',
            'Working software',
            'Number of meetings held'
          ],
          answer: 2,
          explanation: 'Principle 7: „Working software is the primary measure of progress.“'
        },
        {
          id: 'prm-2-q4',
          type: 'mc',
          question: 'What is the exact difference between INCREMENTAL and ITERATIVE delivery?',
          options: [
            'Incremental builds finished usable pieces step-by-step; Iterative starts with a rough sketch, tests early, and refines continuously',
            'Iterative delivers only at the very end; Incremental never tests with users',
            'Both words are strict synonyms in agile development',
            'Incremental applies only to Waterfall; Iterative only to Kanban'
          ],
          answer: 0,
          explanation: 'Mona-Lisa-Merkbild: Incremental = fertiges Teilstück für Teilstück; Iterative = erst grobe Skizze, dann Feedback & schrittweise Verfeinerung (Scrum kombiniert beides!).'
        },
        {
          id: 'prm-2-q5',
          type: 'mc',
          question: 'How does VUCA 2.0 positively reframe Volatility, Uncertainty, Complexity, and Ambiguity?',
          options: [
            'Velocity, Utility, Control, Automation',
            'Vision, Understanding, Clarity, Agility',
            'Value, Urgency, Compliance, Authority',
            'Verification, Unity, Cost, Accuracy'
          ],
          answer: 1,
          explanation: 'VUCA → VUCA 2.0 (Bill George): Volatility → Vision · Uncertainty → Understanding · Complexity → Clarity · Ambiguity → Agility!'
        },
        {
          id: 'prm-2-q6',
          type: 'tf',
          question: 'True or False (Agile Manifesto): „Valuing working software over comprehensive documentation means documentation has zero value and should be completely eliminated.“',
          answer: false,
          explanation: 'False! Der Abschlusssatz des Agile Manifesto lautet ausdrücklich: „While there is value in the items on the right, we value the items on the left MORE.“'
        }
      ]
    },
    {
      id: 'prm-3',
      title: 'Scrum, Velocity/Burndown, Kanban, Scrumban & Scaling',
      subtitle: 'Inkl. neuem ELO-Deck Topic 04c (Scrum Velocity & Sprint-5-Fall!)',
      duration: '10 Min',
      xp: 85,
      profPdf: { path: '02_Project Management - Methods and Tools/01_Vorlesung/Topic 04c - Scrum Velocity.pdf', page: 1, label: 'Prof. Jaritz Topic 04c Velocity (NEU ELO!)' },
      originalVideo: { subjectKey: 'prm', startSec: 826, label: 'Kapitel-Video S. 7 (13:46)' },
      diagramId: 'scrum',
      scenes: [
        {
          badge: 'Topic 4: Scrum Guide 2020',
          title: '3 Pillars · 5 Values · 3 Accountabilities',
          bullets: [
            'Pillars: Transparency, Inspection, Adaptation · Values: Commitment, Focus, Openness, Respect, Courage',
            'PO (1 Person!): Wert maximieren, Backlog ordnen, darf als EINZIGER Sprint abbrechen',
            'Developers: Sprint Backlog, Sizing, DoD-Qualität · Scrum Master: Servant Leader, coacht Team/PO/Orga, veranlasst Impediment-Abbau'
          ],
          highlight: 'Artifacts → Commitments: Product Backlog (Product Goal) · Sprint Backlog (Sprint Goal) · Increment (DoD)',
          caption: 'Events (1-Monats-Sprint Max-Timebox): Planning 8h · Daily 15m · Review 4h · Retro 3h!'
        },
        {
          badge: 'PSM-I Fallen ⚠️',
          title: 'Hier fliegen die meisten raus!',
          bullets: [
            'Daily Scrum gehört den Developers (SM muss NICHT moderieren!)',
            'Sprint Goal legt das GANZE Scrum Team im Planning fest (nicht PO allein)',
            'AC (ein PBI, funktional, PO) ≠ DoD (alle PBIs, Qualität, Team)',
            'Kein Sprint 0, kein Hardening Sprint, Release darf VOR dem Review passieren!'
          ],
          highlight: 'Nicht Done am Sprint-Ende? → Zurück ins Product Backlog! Velocity = Kapazität, NICHT Produktivität!',
          caption: 'Lessons Learned (Projektende) ≠ Retrospective (jeder Sprint, wirkt sofort)!'
        },
        {
          badge: 'NEU: Mock Exam #2 (12.11.2026)',
          title: 'Die 6 Rollen-Fallen & User Story + Acceptance Criteria (3 Cs)',
          bullets: [
            'Mock #2 Q1 (6 P. Zuordnung): „Wie viel Arbeit im Sprint?“ = Development Team (NIE Scrum Master!) · „Arbeit am Sprint-Ende abnehmen/ablehnen“ = Product Owner (NIE Stakeholder!) · „Product Backlog verfeinern (accountable)“ = Product Owner (Team hilft nur!) · „Impediments entfernen“ = Scrum Master!',
            'Mock #2 Distraktoren: „Project Manager“ & „Responsible Manager“ gibt es in Scrum NICHT — immer falsch!',
            'Mock #2 Q2 (9 P. Bildaufgabe — 2 Karten!): Karte links = User Story (Card: As a [role], I want [goal], so that [benefit]) · Karte rechts = Acceptance Criteria (Confirmation — NICHT der „so that“-Teil!!). Zusammen = 3 Cs (Card, Conversation, Confirmation)!',
            'Verbesserungs-Check (INVEST & Given-When-Then): Links fehlte „so that…“ + vages „a text message“; rechts stand Bearbeiten („remove text / save modified“) statt Löschen → immer komplett neu ausformulieren + mit „because…“ begründen!'
          ],
          highlight: 'Goldregel Mock #2: Rechts auf der Story-Karte stehen die ACCEPTANCE CRITERIA (Confirmation), NICHT der „so that“-Satz! Und bei „Improve“ IMMER voll ausformulieren + 1.–4. nummerieren!',
          caption: 'Direkt aus der Original-Probeklausur #2 (12.11.2026) — auch in der PRM-Altklausur-Simulation trainierbar!'
        },
        {
          badge: 'NEU: Topic 04c (Scrum Velocity & Burndown)',
          title: 'Velocity, Burndown-Kurve & Sprint-5-Fall (Day 8!)',
          bullets: [
            'Sprint 1–4 Planning-Fall (Folie 3): Geplant 25/22/24/20 SP vs. Completed 20/21/18/19 SP → Ø Velocity = 78 ÷ 4 = 19,5 SP · Ø Abweichung (Overcommitment) = (5+1+6+1) ÷ 4 = 3,25 SP → Empfehlung Sprint 5: 20 SP (NICHT 22 oder 25!)',
            'Sprint 5 Burndown (Folie 5, 20 SP / 10 Tage): Ideale Linie fällt linear um 2 SP/Tag (20 → 0). Ist-Verlauf: Start 20 → T1: 20 → T2: 17 → T3–4: 17 → T5: 12 → T6: 10 → T7: 10 → T8: 5 → T9: 5 → T10: 3 SP offen (zurück ins Product Backlog!). Stillstand an Tagen 1, 3, 4, 7, 9 → Impediments spätestens an Tag 3–4 ansprechen!',
            'Day-8-Management-Challenge (Folie 7): Story komplexer + 1 Dev 2 Tage krank + PO will +3 SP extra → NIE Sprint verlängern oder heimlich Scope draufpacken! Sprint Goal schützen, +3 SP ablehnen/ins Product Backlog, Scope mit PO nachverhandeln & im Team umplanen!',
            'Velocity vs. Burndown (Folie 9): Velocity = abgeschlossene SP pro Sprint (historisch, künftiges Planning — Kapazität, NICHT Produktivität & nie zwischen Teams vergleichen!) · Burndown = verbleibende SP täglich im laufenden Sprint. Beide sind Praktiken, KEINE offiziellen Scrum-Artefakte!'
          ],
          highlight: 'Velocity-Fallen: Nur COMPLETED SP zählen · Velocity ≠ Produktivität · Keine Team-Vergleiche · Kein Scope Creep an Tag 8!',
          caption: 'Vollständig aus Prof. Jaritz’ neuem ELO-Deck „Topic 04c - Scrum Velocity.pdf“ (Folien 1–9).'
        },
        {
          badge: 'Topic 5 & 6',
          title: 'Kanban, Scrumban & Scaling',
          bullets: [
            'Kanban (Toyota 1947 / Anderson 2007): Pull, 3+ Spalten, WIP-Limit, KEINE Sprints, KEINE neuen Rollen, nicht für riesige Projekte',
            'Scrumban (Ladas 2009): Iterationen ≤2 Wo., KEINE Rollen, Planning Buckets (1J / 6M / 3M) + On-Demand Trigger + Work Freeze/Triage',
            'Scaling: SAFe (Enterprise, ART 50–125) · Scrum@Scale (SM Cycle „how“ + PO Cycle „what“) · Scrum of Scrums (Ambassadors)'
          ],
          highlight: 'WIP-Limit Scrumban = Teammitglieder × Aufgaben je Person',
          caption: 'Mock #3 Falle: „Kanban uses iterations“ = FALSE! „Each Kanban card is a user story“ = FALSE!'
        }
      ],
      summary: {
        tldr: 'Scrum ist immutable (3 Pillars, 5 Values, 3 Rollen, 5 Events, 3 Artefakte + Commitments). Kanban arbeitet kontinuierlich per Pull und WIP-Limit ohne Rollen/Sprints. Scrumban kombiniert Iterationen mit 1J/6M/3M-Buckets und On-Demand-Trigger.',
        merke: 'Nur der PO bricht Sprints ab · SM leitet NICHT das Daily · Timeboxes sind MAXIMALwerte · AC ≠ DoD · Planning Buckets = nur Scrumban!',
        trap: 'Burndown Chart & Velocity sind Praktiken, KEINE Scrum-Artefakte! Und Stakeholder dürfen NIE direkt Aufgaben ins Sprint Backlog schieben (immer über den PO!).',
        formula: 'Velocity = Σ Done Story Points / Sprint   |   WIP-Limit (Scrumban) = Personen × Aufgaben/Person',
        example: 'Support-Team mit täglichen Tickets, Teilzeit-Mitarbeitern, ohne neue Rollen → Kanban! Großprojekt mit wechselnden Prioritäten ohne Scrum-Rollen → Scrumban!'
      },
      exercises: [
        {
          id: 'prm-3-q1',
          type: 'mc',
          question: 'Who has the sole authority to cancel a Sprint if the Sprint Goal becomes obsolete?',
          options: [
            'The Scrum Master',
            'The Developers by majority vote',
            'The Product Owner',
            'Senior Management'
          ],
          answer: 2,
          explanation: 'Laut Scrum Guide 2020 darf ausschließlich der Product Owner einen Sprint abbrechen.'
        },
        {
          id: 'prm-3-q2',
          type: 'tf',
          question: 'Mock #3 True/False: „In Kanban, work is organized into fixed-length iterations, and every card on the board must be written as a User Story.“',
          answer: false,
          explanation: 'Beides False! Kanban hat KEINE festen Iterationen (kontinuierlicher Fluss) und eine Karte ist ein allgemeines Work Item, keine zwingende User Story.'
        },
        {
          id: 'prm-3-q3',
          type: 'mc',
          question: 'Which practice uniquely identifies Scrumban compared to pure Scrum and pure Kanban?',
          options: [
            'A Product Owner managing the Product Backlog',
            'Planning buckets (1 year, 6 months, 3 months) with on-demand planning triggered by a threshold',
            'Daily 15-minute standups led by the Scrum Master',
            'Fixed scope defined before project start'
          ],
          answer: 1,
          explanation: 'Planning Buckets (1J/6M/3M) + On-Demand Planning über einen Planning Trigger (+ Work Freeze & Triage) sind typisch Scrumban!'
        },
        {
          id: 'prm-3-q4',
          type: 'tf',
          question: 'True or False: „Acceptance Criteria and Definition of Done mean the same thing in Scrum.“',
          answer: false,
          explanation: 'False! Acceptance Criteria gelten funktional für ein einzelnes PBI (PO/Stakeholder); DoD ist der globale Qualitätsstandard für alle Items (Scrum Team).'
        },
        {
          id: 'prm-3-q5',
          type: 'calc',
          question: 'NEU (Original Topic 04c Folie 3): In den letzten 4 Sprints hat das Scrum Team 20, 21, 18 und 19 Story Points abgeschlossen (geplant waren 25, 22, 24, 20). Wie hoch ist die durchschnittliche Velocity?',
          unit: 'Story Points',
          answer: 19.5,
          tolerance: 0.1,
          hint: '(20 + 21 + 18 + 19) ÷ 4 – Velocity zählt IMMER nur COMPLETED Story Points!',
          steps: [
            'Velocity = abgeschlossene (completed) SP, nicht geplante!',
            'Summe = 20 + 21 + 18 + 19 = 78 SP',
            'Durchschnittliche Velocity = 78 ÷ 4 = 19,5 SP → Empfehlung für Sprint 5: 20 SP (nicht 22 oder 25!)'
          ]
        },
        {
          id: 'prm-3-q6',
          type: 'mc',
          question: 'NEU (Original Topic 04c Folie 9): Worin unterscheidet sich Velocity vom Burndown Chart?',
          options: [
            'Velocity misst tägliche Restarbeit; Burndown misst historische Sprint-Kapazität',
            'Velocity misst abgeschlossene SP auf Sprint-Ebene (historisch, für künftiges Planning); Burndown verfolgt verbleibende SP täglich im laufenden Sprint',
            'Beide sind offizielle Scrum-Artefakte im Scrum Guide',
            'Burndown Charts gelten nur für Kanban'
          ],
          answer: 1,
          explanation: 'Original-Tabelle Folie 9: Velocity = completed work, Sprint-level, historical, future planning · Burndown = remaining work, Daily perspective, current Sprint progress.'
        },
        {
          id: 'prm-3-q7',
          type: 'mc',
          question: 'PSM-I / Exam Classic: Who owns and facilitates the Daily Scrum, and what is its maximum timebox?',
          options: [
            'The Scrum Master must moderate it for up to 30 minutes',
            'The Developers own the Daily Scrum (max. 15 minutes); the Scrum Master does NOT need to facilitate it',
            'The Product Owner assigns tasks to each developer in 15 minutes',
            'Stakeholders attend and reprioritize the Sprint Backlog daily'
          ],
          answer: 1,
          explanation: 'Scrum Guide 2020: Das Daily Scrum gehört den Developers (15 Min Max-Timebox). Der SM coacht nur bei Bedarf, und Stakeholder schieben NIE Aufgaben direkt ins Sprint Backlog!'
        },
        {
          id: 'prm-3-q8',
          type: 'mc',
          question: 'What happens to Product Backlog Items that do NOT meet the Definition of Done (DoD) at the end of a Sprint?',
          options: [
            'They are released anyway and patched in a Hardening Sprint',
            'They are NOT part of the Increment and return to the Product Backlog for the Product Owner to re-order',
            'They count half toward the team’s Velocity',
            'The Sprint is automatically extended by 3 days'
          ],
          answer: 1,
          explanation: 'Scrum Guide 2020: Unfertige Items (nicht Done) werden NICHT im Review als Increment präsentiert und gehen zurück ins Product Backlog (kein Sprint 0, kein Hardening Sprint, keine Sprint-Verlängerung!).'
        },
        {
          id: 'prm-3-q9',
          type: 'mc',
          question: 'Original Mock Exam #2 (12.11.2026, Q1): Who decides (1) how much work the team commits to in a Sprint, (2) has authority to accept/reject work at Sprint end, and (3) is responsible for refining the Product Backlog?',
          options: [
            '(1) Scrum Master · (2) Stakeholder(s) · (3) Development Team',
            '(1) Development Team · (2) Product Owner · (3) Product Owner',
            '(1) Project Manager · (2) Scrum Master · (3) Responsible Manager',
            '(1) Product Owner · (2) Development Team · (3) Scrum Master'
          ],
          answer: 1,
          explanation: 'Exakter offizieller Mock-#2-Lösungsschlüssel von Prof. Jaritz: „Wie viel“ = Development Team · Abnehmen/Ablehnen = Product Owner (Stakeholder geben nur Feedback!) · Product Backlog Refinement verantwortlich = Product Owner!'
        },
        {
          id: 'prm-3-q10',
          type: 'mc',
          question: 'Original Mock Exam #2 (12.11.2026, Q2): An agile artifact shows TWO index cards — left: „As Peter, I want to delete a text message.“ and right: „I can select any text message. I can remove the text. I can save the modified message.“ What are the TWO elements and the biggest weakness on the right card?',
          options: [
            'Left = Sprint Goal, Right = „so that“-benefit; no weakness',
            'Left = User Story (Card, missing „so that“ benefit & role), Right = Acceptance Criteria (Confirmation — contradicts the story because it describes editing/saving text instead of deleting!)',
            'Left = Definition of Done, Right = Burndown Chart',
            'Left = Epic, Right = Sprint Backlog'
          ],
          answer: 1,
          explanation: 'Die 2 Elemente einer Story-Karte sind User Story (Card) + Acceptance Criteria (Confirmation; zusammen mit Conversation = 3 Cs!). Rechts stand fälschlicherweise Bearbeiten statt Löschen — niemals als „so that“-Teil verwechseln!'
        },
        {
          id: 'prm-3-q11',
          type: 'mc',
          question: 'NEU (Topic 04c, Folie 5 – Sprint 5 Burndown, 20 SP / 10 Tage): An Tagen 1, 3 und 4 sinkt der Restaufwand gar nicht (Tag 2–4 verharrt bei 17 SP) und an Tag 10 bleiben 3 SP offen. Was sagt der Burndown Chart?',
          options: [
            'Alles lief perfekt; die 3 offenen SP zählen trotzdem als fertig zur Velocity',
            'Das Team hätte spätestens an Tag 3–4 potenzielle Impediments im Daily ansprechen müssen; die 3 unfertigen SP an Tag 10 gehen zurück ins Product Backlog (kein Sprint-Aufschub!)',
            'Der Scrum Master verlängert Sprint 5 automatisch auf 12 Tage',
            'Die ideale Burndown-Linie muss immer treppenförmig steigen'
          ],
          answer: 1,
          explanation: 'Bei 20 SP über 10 Tage fällt die ideale Linie um 2 SP/Tag. Mehrere Tage ohne Fortschritt (Tag 3–4 flach bei 17 SP) sind das Frühwarnsignal für Impediments; unfertige 3 SP am Ende wandern zurück ins Product Backlog!'
        },
        {
          id: 'prm-3-q12',
          type: 'mc',
          question: 'NEU (Topic 04c, Folie 7 – Day 8 Challenge): Am 8. Tag von Sprint 5 ist eine Story komplexer als gedacht, ein Entwickler fällt 2 Tage aus, und der PO möchte ein zusätzliches 3-SP-Feature in den laufenden Sprint aufnehmen. Wie reagiert das Scrum Team korrekt?',
          options: [
            'Das zusätzliche 3-SP-Feature sofort mit aufnehmen und Überstunden anordnen',
            'Den Sprint stillschweigend um 4 Tage verlängern',
            'Das Sprint Goal schützen, das zusätzliche 3-SP-Feature ablehnen (kommt ins Product Backlog) und den verbleibenden Sprint-Scope transparent mit dem PO abstimmen',
            'Die Definition of Done vorübergehend senken, damit alle Stories als Done gelten'
          ],
          answer: 2,
          explanation: 'Scrum Guide 2020 & Topic 04c: Sprint-Länge und DoD werden NIEMALS aufgeweicht! Bei Kapazitätsverlust an Tag 8 wird kein neuer Scope aufgenommen — das Sprint Goal hat Priorität, Scope-Anpassungen werden transparent mit dem PO verhandelt.'
        }
      ]
    },
    {
      id: 'prm-4',
      title: 'Consulting, Change (Lewin/ADKAR) & OKR',
      subtitle: 'SCQA, ADKAR-Barrier-Point & OKR-Regeln ohne Stolpersteine',
      duration: '8 Min',
      xp: 65,
      profPdf: { path: '02_Project Management - Methods and Tools/01_Vorlesung/Topic 06-08.pdf', page: 60, label: 'Prof. Jaritz Topic 06–08 (PDF)' },
      originalVideo: { subjectKey: 'prm', startSec: 1874, label: 'Kapitel-Video S. 14 (31:14)' },
      scenes: [
        {
          badge: 'Topic 7: Consulting',
          title: 'SCQA, Issue Tree, BCG & NPS',
          bullets: [
            'Strategic Problem Solving: Understanding → Key Question → Hypotheses → Issue Tree → Workplan',
            'SCQA: Situation · Complication · Question · Answer',
            'BCG Matrix: Star (invest) · Cash Cow (milk) · Question Mark (invest/divest) · Dog (liquidate)',
            'NPS = % Promoters (9–10) − % Detractors (0–6) · Bereich −100 bis +100'
          ],
          highlight: 'Schätzaufgaben (Café Wien / E-Bikes): Top-down rechnen & alle Annahmen offenlegen!',
          caption: 'Methoden-Herkunft: NPS = Bain · Portfolio = BCG · Balanced Scorecard = KPMG · Five Forces = Monitor.'
        },
        {
          badge: 'Topic 8: Change Management',
          title: 'Lewin (Orga) vs. ADKAR (Individuum)',
          bullets: [
            'Lewin (1947, Organisation): Unfreeze → Change → Refreeze (Force Field: Driving vs. Restraining)',
            'ADKAR (Hiatt/Prosci, Individuum): Awareness · Desire · Knowledge · Ability · Reinforcement',
            'Goldene ADKAR-Diagnose: Alle Werte ≤ 3 markieren → IMMER beim ERSTEN markierten (A→D→K→A→R) starten!'
          ],
          highlight: 'Mock #3 Falle: Ist Awareness ≤ 3, ist „Training anbieten“ FALSE – erst das WARUM kommunizieren!',
          caption: 'Nicht beim niedrigsten Balken starten, sondern beim ERSTEN Barrier Point ≤ 3!'
        },
        {
          badge: 'Topic 9: OKR',
          title: 'Objectives (qualitativ!) & Key Results (Zahlen!)',
          bullets: [
            'Historie: Drucker MBO → Andy Grove (Intel) → John Doerr → Google (1999)',
            'Objective = inspirierend, OHNE Zahl · Key Result = messbar, MIT Zahl (alle KR nötig für O)',
            'Regeln: Max. 4 O × 4 KR · 3-Monats-Zyklus · Weekly Check-in (15m) · ~40 % top-down / 60 % bottom-up'
          ],
          highlight: 'Falle: „Increase revenue by 10 %“ ist ein schlechtes Objective (Zahl gehört ins KR!)',
          caption: 'Hierarchie: Vision (3–10J) → MOALs (1J) → Company / Team / Employee OKRs (3M).'
        }
      ],
      summary: {
        tldr: 'Consulting strukturiert hypothesengetrieben mit SCQA und Issue Trees. Im Change Management beschreibt Lewin die Organisation (3 Phasen) und ADKAR das Individuum (5 Stufen, Start beim ersten Wert ≤ 3). OKRs trennen qualitative Objectives von messbaren Key Results.',
        merke: 'ADKAR-Start = ERSTER Wert ≤ 3 in Reihenfolge A-D-K-A-R! OKR = max. 4×4, 3 Monate, 40 % top-down / 60 % bottom-up, Objective ohne Zahl.',
        trap: '„Bei Desire-Lücke sofort Training starten“ = FALSE! „ADKAR ist ein Organisationsmodell“ = FALSE! „OKR jährlich & rein top-down“ = FALSE!',
        formula: 'NPS = % Promoters (9–10) − % Detractors (0–6)',
        example: 'Mock #3 ADKAR-Balken: A=2, D=2, K=4, A=4, R=2 → Barrier Point = Awareness! Maßnahme: CEO erklärt den Business-Grund (Why), NICHT Training!'
      },
      exercises: [
        {
          id: 'prm-4-q1',
          type: 'mc',
          question: 'Mock #3 ADKAR: Ein Team hat die Scores Awareness = 2, Desire = 2, Knowledge = 4, Ability = 4, Reinforcement = 1. Womit startest du?',
          options: [
            'Reinforcement, weil der Wert 1 am niedrigsten ist',
            'Knowledge, durch zusätzliche Schulungen',
            'Awareness, weil es der erste Barrier Point ≤ 3 in der Reihenfolge A-D-K-A-R ist',
            'Ability, durch Coaching on the job'
          ],
          answer: 2,
          explanation: 'ADKAR arbeitet sequentiell: Man startet IMMER beim ersten Element ≤ 3 (hier Awareness → Top-Führung erklärt das „Warum“).'
        },
        {
          id: 'prm-4-q2',
          type: 'tf',
          question: 'True or False (OKR): „A well-written Objective must always include a concrete numerical target like +15 % revenue, and OKRs are set purely top-down once a year.“',
          answer: false,
          explanation: 'Dreifach False! Objectives sind qualitativ OHNE Zahl (Zahlen stehen in den Key Results), Zyklus ist 3 Monate, und ~60 % entstehen bottom-up!'
        },
        {
          id: 'prm-4-q3',
          type: 'calc',
          question: 'Net Promoter Score (NPS): 65 % deiner Kunden bewerten dich mit 9–10 (Promoters), 20 % mit 7–8 (Passives) und 15 % mit 0–6 (Detractors). Wie hoch ist dein NPS?',
          unit: 'NPS',
          answer: 50,
          tolerance: 0.5,
          hint: 'NPS = % Promoters − % Detractors (Passives werden ignoriert).',
          steps: [
            'Promoters (9–10) = 65 %',
            'Detractors (0–6) = 15 %',
            'NPS = 65 − 15 = +50'
          ]
        },
        {
          id: 'prm-4-q4',
          type: 'mc',
          question: 'What do the four letters SCQA stand for in strategic consulting communication (Minto Pyramid)?',
          options: [
            'Strategy, Cost, Quality, Action',
            'Situation, Complication, Question, Answer',
            'Scope, Control, Quantity, Alignment',
            'Stakeholders, Culture, Quotas, Audit'
          ],
          answer: 1,
          explanation: 'SCQA (Situation → Complication → Question → Answer) strukturiert Executive Summaries und Consulting-Storylines glasklar!'
        },
        {
          id: 'prm-4-q5',
          type: 'mc',
          question: 'How does Kurt Lewin’s 3-step Change Model differ from Prosci’s ADKAR model?',
          options: [
            'Lewin (Unfreeze → Change → Refreeze) looks at the ORGANIZATION level; ADKAR (Awareness–Desire–Knowledge–Ability–Reinforcement) diagnoses the INDIVIDUAL level',
            'ADKAR is an organizational model; Lewin only covers individuals',
            'Lewin uses a 1–5 scoring survey to find Barrier Points',
            'Both models reject Force Field Analysis'
          ],
          answer: 0,
          explanation: 'Klausurfalle: Lewin = Organisationsebene (inkl. Driving vs. Restraining Forces); ADKAR (Hiatt/Prosci) = Individuum (erster Score ≤ 3 = Barrier Point!).'
        },
        {
          id: 'prm-4-q6',
          type: 'mc',
          question: 'In the BCG Portfolio Matrix, which strategic recommendation matches a "Cash Cow" (high market share, low market growth)?',
          options: [
            'Aggressive heavy investment to capture high growth',
            'Milk / harvest stable cash flows with minimal reinvestment to fund Stars and Question Marks',
            'Immediate liquidation',
            'Turn it into a Dog'
          ],
          answer: 1,
          explanation: 'BCG Matrix: Star (invest) · Cash Cow (milk/harvest) · Question Mark (selectively invest or divest) · Dog (liquidate/divest).'
        }
      ]
    },
    {
      id: 'prm-5',
      title: 'Planning, Monitoring & Earned Value (EVM)',
      subtitle: 'WBS, MTA, Ampel, DoI & sichere Earned-Value-Punkte!',
      duration: '10 Min',
      xp: 80,
      profPdf: { path: '02_Project Management - Methods and Tools/02_Methoden-Module vhb/English/05 Earned Value.pdf', page: 14, label: 'vhb-Modul 05 Earned Value (PDF)' },
      originalVideo: { subjectKey: 'prm', startSec: 2469, label: 'Kapitel-Video S. 18 (41:09)' },
      diagramId: 'earned-value',
      scenes: [
        {
          badge: 'Topic 10: Planning & Control',
          title: 'RfP, Charter, WBS, MTA & Ampel',
          bullets: [
            'Project Charter autorisiert das Projekt formal (vor dem Start!) · WBS zerlegt Arbeit in Work Packages (object / function / phase)',
            'Milestone Trend Analysis (MTA): Linie STEIGT = Verzug · WAAGERECHT = im Plan · FÄLLT = früher!',
            'Ampel: Gelb = kritisch, IM Projekt lösbar · Rot = kritisch, NICHT im Projekt lösbar (Board!)',
            'Degree of Implementation: Erst DoI 5 = Wirkung realisiert (DoI 4 = nur umgesetzt!)'
          ],
          highlight: 'Ethik-Fall „Megan Bedding“: Bestechung → nicht bieten, ablehnen (Code of Ethics)!',
          caption: 'Achtung MTA-Falle: Eine steigende Kurve ist SCHLECHT (Termin rutscht nach hinten)!'
        },
        {
          badge: 'Topic 11: Earned Value',
          title: 'Goldene Regel: EV steht IMMER vorne!',
          bullets: [
            'PV = % geplant × BAC · EV = % complete × BAC · AC = Ist-Kosten',
            'CV = EV − AC (< 0 over budget) · SV = EV − PV (< 0 behind schedule)',
            'CPI = EV / AC (< 1 over budget) · SPI = EV / PV (< 1 behind schedule)',
            'Prognose: EAC = BAC / CPI · ETC = EAC − AC'
          ],
          highlight: 'Test-Beispiel: BAC 10.000, 82 % fertig (EV 8.200), 75 % geplant (PV 7.500), AC 8.500 → CV = −300 (over budget), SV = +700 (ahead!)',
          caption: 'Im interaktiven Earned-Value-Rechner kannst du alle 4 Szenarien live testen!'
        },
        {
          badge: 'Topic 12: PMO vs. PO',
          title: 'Project Management Office vs. Project Office',
          bullets: [
            'PMO = dauerhaft, Unternehmens-/Divisionsebene, standardisiert Governance & Methoden',
            'PO (Project Office) = temporär für EIN Projekt (nicht Product Owner!)',
            '3 PMO-Typen: Supportive (on demand) · Controlling (mandatory + Reviews) · Directive (weist PMs direkt zu!)'
          ],
          highlight: 'Schritt 1 bei PMO-Einführung: Mandat vom Executive Sponsor!',
          caption: '7 von 10 Organisationen haben ein PMO.'
        }
      ],
      summary: {
        tldr: 'Monitoring braucht Leistungsbezug: MTA zeigt Verzug als steigende Linie, Rot erfordert das Board, DoI 5 realisiert die Wirkung. Bei Earned Value steht EV immer vorne (CV = EV−AC, SV = EV−PV, CPI = EV/AC, SPI = EV/PV).',
        merke: 'EV immer vorne! Negativ / < 1 = schlecht! MTA steigt = Verzug! DoI 5 = Wirkung realisiert! Directive PMO = weist PMs zu!',
        trap: '„Positiver SV in € bedeutet, das Projekt kostet weniger“ = FALSE (SV ist eine ZEITaussage!). „CV = AC − EV“ = FALSE!',
        formula: 'CV = EV − AC · SV = EV − PV · CPI = EV/AC · SPI = EV/PV · EAC = BAC/CPI',
        example: '100 Interviews, BAC €10.000, Woche 3 (75 % Plan), 82 fertig, AC €8.500 → EV 8.200, PV 7.500 → CV −300 (teurer), SV +700 (schneller)!'
      },
      exercises: [
        {
          id: 'prm-5-q1',
          type: 'calc',
          question: 'Earned Value (Folienbeispiel): BAC = 10.000 €, nach Woche 3 sind 75 % geplant und 82 % fertig. Ist-Kosten AC = 8.500 €. Berechne die Schedule Variance SV (in €, reine Zahl).',
          unit: '€',
          answer: 700,
          tolerance: 1,
          hint: 'EV = 0,82 × 10.000; PV = 0,75 × 10.000; SV = EV − PV.',
          steps: [
            'EV = 82 % × 10.000 = 8.200 €',
            'PV = 75 % × 10.000 = 7.500 €',
            'SV = EV − PV = 8.200 − 7.500 = +700 € (ahead of schedule!)'
          ]
        },
        {
          id: 'prm-5-q2',
          type: 'mc',
          question: 'Ein Projekt hat CPI = 0,85 und SPI = 1,12. Wie ist der Zustand des Projekts?',
          options: [
            'Under budget and behind schedule',
            'Over budget and ahead of schedule',
            'Under budget and ahead of schedule',
            'Over budget and behind schedule'
          ],
          answer: 1,
          explanation: 'CPI < 1 = over budget; SPI > 1 = ahead of schedule!'
        },
        {
          id: 'prm-5-q3',
          type: 'tf',
          question: 'True or False: „In a Milestone Trend Analysis (MTA), a rising milestone line indicates that the milestone will be completed earlier than originally planned.“',
          answer: false,
          explanation: 'False! Eine steigende Linie bedeutet, dass der prognostizierte Termin nach hinten wandert = VERZUG!'
        },
        {
          id: 'prm-5-q4',
          type: 'mc',
          question: 'Which PMO type directly assigns project managers to projects?',
          options: [
            'Supportive PMO',
            'Controlling PMO',
            'Directive PMO',
            'Temporary Project Office'
          ],
          answer: 2,
          explanation: 'Supportive = on demand; Controlling = mandatory + Reviews; Directive = weist zusätzlich PMs zu.'
        },
        {
          id: 'prm-5-q5',
          type: 'calc',
          question: 'Earned Value Prognose (EAC): Ein Projekt hat BAC = 100.000 €. Aktuell liegt EV = 40.000 € und AC = 50.000 € (CPI = 0,80). Wie hoch ist der prognostizierte Endkostenwert EAC (= BAC / CPI) in Euro?',
          unit: '€',
          answer: 125000,
          tolerance: 50,
          hint: 'CPI = EV / AC = 40.000 / 50.000 = 0,80 → EAC = BAC / CPI = 100.000 / 0,80.',
          steps: [
            'CPI = EV / AC = 40.000 / 50.000 = 0,80',
            'EAC = BAC / CPI = 100.000 / 0,80 = 125.000 €',
            'Restkosten ETC = EAC − AC = 125.000 − 50.000 = 75.000 €'
          ]
        },
        {
          id: 'prm-5-q6',
          type: 'mc',
          question: 'In Traffic-Light Reporting (Ampelstatus), what exactly distinguishes YELLOW from RED?',
          options: [
            'Yellow means minor delay; Red means project is already finished',
            'Yellow = critical deviation that can still be solved WITHIN the project team; Red = critical deviation that CANNOT be solved inside the project and requires Steering Board escalation!',
            'Yellow is only for budget; Red is only for scope',
            'Yellow never requires corrective action'
          ],
          answer: 1,
          explanation: 'Exakte Ampel-Definition (Topic 10): Grün = im Plan · Gelb = kritisch, IM Projekt lösbar · Rot = kritisch, NICHT im Projekt lösbar → Board-Entscheidung nötig!'
        },
        {
          id: 'prm-5-q7',
          type: 'tf',
          question: 'True or False (Earned Value): „A positive Schedule Variance (SV = +700 €) means the project spent 700 € less than budgeted.“',
          answer: false,
          explanation: 'False! Obwohl SV in € ausgedrückt wird, ist SV = EV − PV eine reine ZEITaussage (ahead of schedule)! Budgetabweichung misst allein die Cost Variance CV = EV − AC.'
        }
      ]
    },
    {
      id: 'prm-6',
      title: 'Portfolio (NPV), Design Thinking (Chow) & Zertifikate',
      subtitle: 'Inkl. neuem ELO-Deck von Prof. Rosan Chow (DVFR, Open-ended, Market Research vs. DT)',
      duration: '9 Min',
      xp: 75,
      profPdf: { path: '02_Project Management - Methods and Tools/01_Vorlesung/Topic 14 - Design Thinking und Codesign/Slides Chow - Design Thinking Workshop 03.12. (ELO-Fassung).pdf', page: 1, label: 'Prof. Chow Design Thinking 03.12. (ELO-Fassung)' },
      originalVideo: { subjectKey: 'prm', startSec: 3202, label: 'Kapitel-Video S. 22 (53:22)' },
      scenes: [
        {
          badge: 'Topic 13: Portfolio',
          title: 'Doing the RIGHT Projects (NPV & Matrix)',
          bullets: [
            'Portfolio = „doing the right projects“ · PM = „doing projects right“',
            'Payback = Investment / annual savings · NPV = −I₀ + Σ F_t / (1+k)^t (Achtung: Jahr nach Invest = t1!)',
            'Matheson Matrix: Pearl (high/high) · Oyster (low feas./high pot.) · Bread & Butter (high/low) · White Elephant (low/low → stoppen!)'
          ],
          highlight: 'Mock #3 NPV-Falle: Investitionsjahr = t0, erst das Folgejahr = t1!',
          caption: 'NPV < 0 heißt nicht Verlust in jedem Jahr, sondern Mindestrendite k verfehlt → ablehnen!'
        },
        {
          badge: 'Topic 14: Design Thinking',
          title: '5 Modi, Abduktion & Co-Creation',
          bullets: [
            'Stanford d.school (iterativ!): Empathize → Define (POV ohne Lösung!) → Ideate (HMW, flare) → Prototype (billig/low-res) → Test',
            '5 HP D-School Pillars (Chow ELO-Fassung!): Human-centered Design · Experimentation & Prototyping · Bias towards Action · Show don’t tell · Power of Iteration',
            'Roger Martin: Abductive reasoning („logic of what might be“) + Integrative Thinking + Constraints als Ansporn · IDEO DVFR: Desirability, Feasibility, Viability, Responsibility',
            'Co-Creation & Convivial Toolbox: 4 Stufen (doing → adapting → making → creating) · Osborn Brainstorming (Kritik vertagen, Quantität)'
          ],
          highlight: '„Prototype as if you know you’re right, test as if you know you’re wrong.“',
          caption: 'Aktualisiert mit Prof. Chows offizieller ELO-Fassung vom 03.12.!'
        },
        {
          badge: 'NEU ELO 03.12.2026 (Prof. Rosan Chow)',
          title: 'Co-Design Lab, Wallet Challenge, HMW, Reinecke & Interviews',
          bullets: [
            'Design Thinking Workshop (03.12.2026, Prof. Dr. Rosan Chow): DT ist eine Form der „inquiry / investigation“ — ein Prozess, um herauszufinden, WAS überhaupt gestaltet werden soll (Human-Centered Design + Co-Design Lab: Nutzer als aktive Mitgestalter!).',
            'Wallet Challenge Bootcamp (Schritte 0–10): 0 Baseline → 1 Interview → 2 Dig deeper → 3 Capture findings → 4 Point of view → 5 Meet user needs → 6 Get feedbacks → 7 Reflect → 8 Build → 9 Get feedbacks → 10 Wrap up.',
            'Close-ended vs. Open-ended Design Questions (Folie 5): Close-ended (z. B. „Design a refrigerator that scans food“) = Problem & Lösung vorab definiert · Open-ended („How might we avoid food waste? / enhance shopping experience in Regensburg center?“) = Problem NICHT definiert & Lösung NICHT bekannt!',
            'Market Research vs. Design Thinking (Reinecke 2016, Folie 7): MR = Business POV, numerisch/statistisch, große Stichproben, Objektivität/Replizierbarkeit vs. DT = End-User POV, sprachbasiert, kleine fokussierte Stichproben, tief verborgene Insights & Kontext.',
            'Empathetic Interview Tips (Folie 8): Kurze offene Fragen · nach Geschichten fragen · wiederholt „Why?“ · „usually“ vermeiden (stattdessen „When was the last time…“) · eine Frage auf einmal · Stille aushalten · Körpersprache & Widersprüche beobachten!'
          ],
          highlight: 'Interview-Goldregel (Folie 8): Nie „Was machst du normalerweise (usually)?“ fragen – immer nach einer konkreten letzten Story („When was the last time…“)!',
          caption: 'Alle 8 Seiten der offiziellen ELO-Fassung von Prof. Rosan Chow (03.12.2026) komplett integriert.'
        },
        {
          badge: 'Topic 15: Standards',
          title: 'De-facto vs. De-jure & Zertifikate',
          bullets: [
            'De-facto: PMBOK (PMI), ICB 4.0 (IPMA/GPM), PRINCE2',
            'De-jure (Folie): DIN 69900/1, ISO 21500, ISO 10006, IEC 62198 (Praxis-Update: ISO 21500:2021 = Context/Concepts, ISO 21502:2020 = Project Guidance!)',
            'Für Studis ohne Berufserfahrung: IPMA D, GPM Basis, PMI CAPM, PRINCE2 Foundation, PSM I (PMP: Folie „> 5 Jahre“, aktuelles PMI-Regelwerk: 36 Monate mit Bachelor / 60 Monate ohne Studium)'
          ],
          highlight: 'Falle: ISO 21500/21502 = de jure · PMBOK = de facto! In der Klausur immer nach Folie Topic 15 richten.',
          caption: 'Damit hast du alle 15 PRM-Topics komplett abgedeckt!'
        }
      ],
      summary: {
        tldr: 'Portfolio Management wählt die richtigen Projekte (NPV > 0, Pearls/Oysters statt White Elephants). Design Thinking löst wicked problems iterativ in 5 Modi mit Abduktion, low-res Prototypen und Co-Creation. ISO/DIN sind de-jure, PMBOK/PRINCE2/ICB de-facto.',
        merke: 'Empathize → Define (POV ohne Lösung!) → Ideate → Prototype → Test. NPV: Invest in t0, erster Cashflow in t1! ISO = de jure, PMBOK = de facto.',
        trap: '„POV enthält schon die konkrete Lösung“ = FALSE! „Design Thinking ist linear“ = FALSE! „PMP ohne Erfahrung“ = FALSE!',
        formula: 'Payback = Invest / jährl. Einsparung   |   NPV = −I₀ + Σ F_t / (1 + k)^t',
        example: 'Mock #3 NPV: −10.000 (2026, t0) + 2.000/1,09 + 3.000/1,09² + 6.000/1,09³ = −1.007 € → Reject!'
      },
      exercises: [
        {
          id: 'prm-6-q1',
          type: 'calc',
          question: 'Mock #3 NPV: Investition 10.000 € in 2026 (t0). Einsparungen: 2.000 € (2027), 3.000 € (2028), 6.000 € (2029) bei k = 9 %. Berechne den NPV (auf ganze Euro gerundet, inkl. Minuszeichen).',
          unit: '€',
          answer: -1007,
          tolerance: 5,
          hint: 'NPV = −10.000 + 2.000/1,09 + 3.000/1,09^2 + 6.000/1,09^3.',
          steps: [
            't1 (2027): 2.000 / 1,09 = 1.834,86 €',
            't2 (2028): 3.000 / 1,09² = 2.525,04 €',
            't3 (2029): 6.000 / 1,09³ = 4.633,10 €',
            'NPV = −10.000 + 8.993,00 = −1.007 € → Projekt ablehnen!'
          ]
        },
        {
          id: 'prm-6-q2',
          type: 'mc',
          question: 'Which type of reasoning is the key engine of Design Thinking according to Dunne & Martin (2006) because it generates new ideas („logic of what might be“)?',
          options: [
            'Deductive reasoning only',
            'Inductive reasoning only',
            'Abductive reasoning',
            'Financial NPV reasoning'
          ],
          answer: 2,
          explanation: 'Abductive reasoning („logic of what might be“) erzeugt neue Ideen; Deduktion leitet Folgen ab, Induktion verallgemeinert aus Tests.'
        },
        {
          id: 'prm-6-q3',
          type: 'tf',
          question: 'True or False: „In the Stanford d.school Design Thinking process, a good Point of View (POV) statement should already specify the final technical solution, and prototypes should be built to perfection from day one.“',
          answer: false,
          explanation: 'Beides False! Ein POV beschreibt Nutzer + Bedürfnis + Insight OHNE Lösung vorzuschreiben; Prototypen starten billig und low-resolution!'
        },
        {
          id: 'prm-6-q4',
          type: 'mc',
          question: 'Which of the following is a DE-JURE standard in project management?',
          options: [
            'PMBOK Guide (PMI)',
            'PRINCE2',
            'ISO 21500 / DIN 69901',
            'ICB 4.0 (IPMA)'
          ],
          answer: 2,
          explanation: 'DIN 69900/1 und ISO 21500 sind de-jure Standards; PMBOK, PRINCE2 und ICB 4.0 sind de-facto Standards.'
        },
        {
          id: 'prm-6-q5',
          type: 'mc',
          question: 'NEU (Slides Prof. Chow S. 8 & 10): Welche 4 Linsen umfasst das IDEO DVFR Framework für User-Centered Innovation, und worin liegt der Unterschied zwischen Market Research und Design Thinking?',
          options: [
            'Desirability, Feasibility, Viability, Responsibility – Market Research fokussiert große Zahlenstichproben aus Business-Sicht, DT kleine fokussierte Stichproben & tiefe End-User-Insights',
            'Data, Velocity, Finance, Risk – beide nutzen ausschließlich große Umfragen',
            'Nur Desirability und Profit – Design Thinking testet statistische Hypothesen',
            'Market Research ist immer qualitativ, Design Thinking immer quantitativ'
          ],
          answer: 0,
          explanation: 'Original Prof. Chow S. 8 (IDEO DVFR: Desirability, Feasibility, Viability, Responsibility) & S. 10 (Market Research = Business POV, numerical, large samples vs. DT = End-user POV, language-based, small focused samples, hidden insights)!'
        },
        {
          id: 'prm-6-q6',
          type: 'mc',
          question: 'In the Matheson Portfolio Matrix, what should a company do with a "White Elephant" (low technical feasibility, low commercial potential)?',
          options: [
            'Double the budget immediately',
            'Stop / kill the project to free resources for Pearls and Oysters',
            'Treat it as a Bread & Butter project',
            'Promote it to a Pearl'
          ],
          answer: 1,
          explanation: 'Matheson Matrix: Pearl (high/high = Star) · Oyster (low feas./high pot. = breakthrough bet) · Bread & Butter (high/low = steady incremental) · White Elephant (low/low = STOP!).'
        },
        {
          id: 'prm-6-q7',
          type: 'mc',
          question: 'Which PM certification is suitable for university students WITHOUT multi-year project leadership experience (Topic 15)?',
          options: [
            'PMI PMP (requires multi-year PM experience)',
            'IPMA Level A (Certified Projects Director)',
            'PMI CAPM, IPMA Level D, GPM Basis, PRINCE2 Foundation, or PSM I',
            'None — all PM certificates require 5+ years of work'
          ],
          answer: 2,
          explanation: 'Einsteiger-Zertifikate für Studierende: IPMA D, GPM Basis, PMI CAPM, PRINCE2 Foundation, PSM I. PMP verlangt mehrjährige PM-Berufserfahrung!'
        },
        {
          id: 'prm-6-q8',
          type: 'mc',
          question: 'NEU (Prof. Chow ELO-Fassung 03.12., Folie 8): Welche Regel gilt für ein gutes Empathetic Interview im Design Thinking?',
          options: [
            'Viele Fragen gleichzeitig stellen und jede Gesprächspause sofort mit Lösungsvorschlägen füllen',
            'Nach „usually“ (was der Nutzer normalerweise tut) fragen, um verallgemeinerte Antworten zu bekommen',
            'Kurze offene Fragen stellen, nach konkreten Geschichten („When was the last time…“) statt „usually“ fragen, wiederholt „Why?“ stellen, Stille aushalten und Körpersprache beobachten',
            'Nur geschlossene Ja/Nein-Fragen in einer großen Online-Umfrage stellen'
          ],
          answer: 2,
          explanation: 'Exakt laut Prof. Chow ELO-Fassung Folie 8: Offene, kurze Fragen, eine Frage auf einmal, konkrete Stories („When was the last time…“ statt „usually“), mehrfach „Why?“, Stille nicht fürchten und Widersprüche/Körpersprache beachten!'
        },
        {
          id: 'prm-6-q9',
          type: 'mc',
          question: 'NEU (Prof. Chow ELO-Fassung 03.12.): Was unterscheidet eine Open-ended Design Question („How might we…“) von einer Close-ended Question?',
          options: [
            'Bei einer Open-ended Question stehen Problem und Lösung bereits exakt fest',
            'Bei einer Close-ended Question sind Problem und Lösung bereits vorab definiert; bei einer Open-ended Question („How might we…“) sind weder Problem noch Lösung vorab festgelegt',
            'Open-ended Questions sind in Design Thinking verboten',
            'Beide Begriffe bedeuten identisch dasselbe'
          ],
          answer: 1,
          explanation: 'Original Prof. Chow ELO-Fassung: Close-ended = problem & solution defined; Open-ended („How might we…“) = problem NOT defined & solution NOT known — ideal für Design Thinking!'
        }
      ]
    }
  ]
};

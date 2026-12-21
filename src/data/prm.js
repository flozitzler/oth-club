export const prmSubject = {
  id: 'prm',
  lang: 'en',
  short: 'PRM',
  name: 'Project Management',
  prof: 'Prof. Dr. Sabine Jaritz',
  color: '#10b981',
  gradient: 'from-emerald-500 to-teal-600',
  badge: 'Open Book · Digital (EN)',
  examInfo: '90 Min digital (CIP-Pool), English, own PDFs permitted · Watch word limits!',
  profTip: 'Look up instead of memorizing — EXCEPT Scrum! 5 True/False rules: 1. Wrong role = False · 2. Absolute words (always/only/all) = usually False · 3. More rules never solve a mindset problem · 4. Value over volume · 5. Gemino: Hybrid excels at Stakeholder Success!',
  videoKey: 'prm',
  officialPdfs: [
    { label: 'Topic 01–03 – Relevance, Traditional vs. Agile, Agility (Prof. Jaritz)', path: '02_Project Management - Methods and Tools/01_Vorlesung/Topic 01-03.pdf' },
    { label: 'Topic 04a–c – Scrum Fundamentals, Master & Velocity (NEW ELO!)', path: '02_Project Management - Methods and Tools/01_Vorlesung/Topic 04c - Scrum Velocity.pdf' },
    { label: 'Scrum Guide 2020 (Official EN)', path: '02_Project Management - Methods and Tools/03_Scrum Guide und Zertifizierung/Scrum Guide 2020 (EN).pdf' },
    { label: 'Topic 06–08 – Scaling, Consulting & Change Management', path: '02_Project Management - Methods and Tools/01_Vorlesung/Topic 06-08.pdf' },
    { label: 'Topic 09–10 – OKR & Planning/Monitoring Tools', path: '02_Project Management - Methods and Tools/01_Vorlesung/Topic 10.pdf' },
    { label: 'vhb Module 05 – Earned Value Methodology (EN)', path: '02_Project Management - Methods and Tools/02_Methoden-Module vhb/English/05 Earned Value.pdf' },
    { label: 'Topic 13 – Project Portfolio Management', path: '02_Project Management - Methods and Tools/01_Vorlesung/Topic 13.pdf' },
    { label: 'Topic 14 – Slides Prof. Rosan Chow: Design Thinking Workshop 03.12. (NEW ELO Edition!)', path: '02_Project Management - Methods and Tools/01_Vorlesung/Topic 14 - Design Thinking und Codesign/Slides Chow - Design Thinking Workshop 03.12. (ELO-Fassung).pdf' },
    { label: 'Topic 15 – PM Certifications', path: '02_Project Management - Methods and Tools/01_Vorlesung/Topic 15.pdf' },
    { label: 'Mock Exam #2 (12.11.2026) – Solution & Analysis (NEW!)', path: '02_Project Management - Methods and Tools/05_Vorbereitung/2026-11-12 PRM Mock Exam 2 - Lösung und Analyse.pdf' },
  ],
  lessons: [
    {
      id: 'prm-1',
      title: 'Traditional vs. Agile, Stacey Matrix & Gemino',
      subtitle: 'When each approach fits — and why Hybrid is strong',
      duration: '8 Min',
      xp: 60,
      profPdf: { path: '02_Project Management - Methods and Tools/01_Vorlesung/Topic 01-03.pdf', page: 16, label: 'Prof. Jaritz Topic 01–03 (PDF)' },
      originalVideo: { subjectKey: 'prm', startSec: 117, label: 'Chapter Video p. 2 (01:57)' },
      scenes: [
        {
          badge: 'Topic 1 & 2',
          title: 'Projects, Ambidexterity & Iron Triangle',
          bullets: [
            'Project = temporary & unique (explore) vs. Operations = ongoing & repetitive (exploit)',
            'Organizational Ambidexterity = mastering explore + exploit simultaneously',
            'Iron Triangle: Traditional = fixed scope (plan-driven) · Agile = fixed time & cost, flexible scope (value-driven)'
          ],
          highlight: 'Agile: Risk drops early, Value rises early, Visibility stays consistently high!',
          caption: '5 Project Phases: Initiation → Planning → Execution → Control → Closure.'
        },
        {
          badge: 'Stacey Matrix',
          title: 'What (Agreement) × How (Certainty)',
          bullets: [
            'Simple (close/close) → Traditional',
            'Complicated → Traditional OR Agile',
            'Complex (far) → Agile!',
            'Anarchy (Chaos) → NO method yet, establish clarity first!'
          ],
          highlight: 'Guest lecture alternative: Dynaxity (Dynamics × Complexity)',
          caption: 'Trap: In Anarchy, "apply Agile" is FALSE! And approaches are not mutually exclusive (Hybrid).'
        },
        {
          badge: 'Core Paper Gemino 2021',
          title: 'Is Hybrid a "Poor Second Choice"?',
          bullets: [
            '52.2% of the 477 surveyed projects were Hybrid (32.9% Traditional, 14.9% Agile)',
            'Budget/Time & Scope/Quality: NO significant difference across approaches!',
            'Stakeholder Success: Agile AND Hybrid significantly outperform Traditional → Hybrid = "maturing of PM"!'
          ],
          highlight: 'Hierarchy: Approach (principles) > Methodology (Scrum) > Practice (Daily)',
          caption: 'Classic exam trap: "Agile always outperforms on budget/time" is FALSE!'
        }
      ],
      summary: {
        tldr: 'Traditional PM is plan-driven (fixed scope), while Agile is value-driven (fixed time/cost). The Stacey Matrix maps projects by Agreement × Certainty (Complex → Agile, Anarchy → clarity first). Gemino et al. (2021) prove Hybrid is not a poor second choice — it matches Agile on Stakeholder Success.',
        merke: 'Operations = exploit · Projects = explore · Traditional = fixed scope · Agile = fixed time/cost · Gemino = 52.2% Hybrid!',
        trap: '"Agile is always more successful than Traditional" = FALSE! "Anarchy → Agile" = FALSE! "Complicated = Agile only" = FALSE!',
        formula: 'JIF = Citations in reference year ÷ Publications in previous 2 years',
        example: 'Banking App = Agile · New HQ Construction = Traditional · ERP Rollout = Hybrid · Zirkus Alexander = Hybrid / Scope Workshop.'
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
          explanation: 'Gemino et al. (2021): No significant difference on budget/time or scope/quality, but Agile & Hybrid scored significantly higher on Stakeholder Success!'
        },
        {
          id: 'prm-1-q2',
          type: 'tf',
          question: 'True or False (Iron Triangle): "In agile project management, scope is fixed upfront while time and cost remain flexible."',
          answer: false,
          explanation: 'False! That describes Traditional (plan-driven) PM. In Agile (value-driven), Time and Cost are fixed (timeboxing/team), while Scope is flexibly prioritized.'
        },
        {
          id: 'prm-1-q3',
          type: 'tf',
          question: 'True or False (Stacey Matrix): "When a project sits in the Anarchy zone (far from agreement and far from certainty), Scrum is the recommended standard methodology."',
          answer: false,
          explanation: 'False! In Anarchy, no standard PM method works — clarity must be established first. Agile belongs in the Complex zone.'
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
          explanation: 'Hierarchy (Topic 2): Approach (overarching principles) > Methodology (structured framework like Scrum) > Practice (single technique like Daily or Burndown).'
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
          explanation: 'Exam trap: Simple → Traditional · Complicated → Traditional OR Agile · Complex → Agile · Anarchy → establish clarity first!'
        }
      ]
    },
    {
      id: 'prm-2',
      title: 'Agility: Agile Tree, Mindset & Manifesto',
      subtitle: 'Being agile vs. doing agile & Mock Exam traps',
      duration: '7 Min',
      xp: 60,
      profPdf: { path: '02_Project Management - Methods and Tools/01_Vorlesung/Topic 01-03.pdf', page: 33, label: 'Prof. Jaritz Topic 03 (PDF)' },
      originalVideo: { subjectKey: 'prm', startSec: 586, label: 'Chapter Video p. 5 (09:46)' },
      scenes: [
        {
          badge: 'Topic 3',
          title: 'VUCA & The Agile Tree (Boris Gloger)',
          bullets: [
            'VUCA (Volatility, Uncertainty, Complexity, Ambiguity) → VUCA 2.0: Vision, Understanding, Clarity, Agility',
            'Tree from bottom to top: Soil Mindset → Roots Values → Trunk Principles → Branches Frameworks → Leaves Practices',
            'Bottom: invisible, HIGH impact · Top: visible, LOW impact!'
          ],
          highlight: 'Being agile > doing agile! Adding more practices does NOT fix weak roots!',
          caption: 'Mock #1 Q4: Company introduces Sprints & Dailies, but staff fear mistakes → "Branches in place, roots weak" = TRUE!'
        },
        {
          badge: 'Mindset & Leadership',
          title: 'Growth Mindset & Leadership Chain',
          bullets: [
            'Carol Dweck: Growth Mindset (learn from failure, feedback, mastery) vs. Fixed Mindset',
            'FAIL = Failure Always Invites Learning',
            'Chain: Agile Mindset → Servant (Greenleaf) + Vulnerable Leadership (Brown) → Psychological Safety (Edmondson) → Agility'
          ],
          highlight: '4 Manifesto Values: Individuals > Processes · Working Software > Docs · Customer > Contract · Change > Plan',
          caption: 'Watch out: Items on the right of the Manifesto are NOT worthless — we simply value items on the left MORE!'
        },
        {
          badge: 'Mock #1 Q1 Trap',
          title: 'Principle 10: Simplicity & Incremental vs. Iterative',
          bullets: [
            'Simplicity = "maximizing the amount of work NOT done" (value first, short feedback loops)',
            'FALSE: "put as few PBIs as possible per Sprint" or "complete the entire Backlog upfront"',
            'Incremental = finished usable pieces step by step · Iterative = rough sketch, test, refine continuously'
          ],
          highlight: 'Primary measure of progress (Principle 7) = Working Software!',
          caption: 'Almost everyone missed Principle 10 in Mock #1 — now you have it nailed!'
        }
      ],
      summary: {
        tldr: 'The Agile Tree shows that invisible Mindset and Values drive the highest impact. Growth Mindset and Servant/Vulnerable Leadership build Psychological Safety. Simplicity means value-driven focus — not artificially doing little work.',
        merke: 'Tree bottom-up: Mindset (Soil) → Values (Roots) → Principles (Trunk) → Frameworks (Branches) → Practices (Leaves).',
        trap: '"Focus on the trunk with stricter rules" = FALSE (Trunk = Principles, not rules!). "Documentation is worthless" = FALSE!',
        formula: 'Agile Mindset → Servant + Vulnerable Leadership → Psychological Safety → Adaptation',
        example: 'Mock #1 Q1 Simplicity: "PO orders by value, short cycles + feedback reveal what is truly needed" = TRUE!'
      },
      exercises: [
        {
          id: 'prm-2-q1',
          type: 'mc',
          question: 'Mock #1 Q4: A company introduces Sprints, Daily Scrums, and Reviews, yet managers still make all decisions alone and employees fear admitting mistakes. Which statement is TRUE?',
          options: [
            'The company should introduce even more agile practices',
            'The branches/leaves are implemented, but the roots (Values) and soil (Mindset) are weak',
            'The trunk of the Agile Tree needs stricter procedural rules',
            'Mindset is the most visible part of the Agile Tree'
          ],
          answer: 1,
          explanation: 'Doing agile (leaves/branches) without Being agile (roots/soil) fails! More practices or rules never fix a mindset problem.'
        },
        {
          id: 'prm-2-q2',
          type: 'tf',
          question: 'Mock #1 Q1 (Simplicity): "Applying Agile Principle 10 (Simplicity) means the team should put as few PBIs as possible into each sprint."',
          answer: false,
          explanation: 'False! Simplicity means prioritizing by value and using short feedback cycles to avoid unnecessary features — NOT artificially doing as little work as possible!'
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
          explanation: 'Principle 7: "Working software is the primary measure of progress."'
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
          explanation: 'Mona Lisa analogy: Incremental = finished piece by piece; Iterative = rough sketch first, then feedback & continuous refinement (Scrum combines both!).'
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
          question: 'True or False (Agile Manifesto): "Valuing working software over comprehensive documentation means documentation has zero value and should be completely eliminated."',
          answer: false,
          explanation: 'False! The closing line of the Agile Manifesto explicitly states: "While there is value in the items on the right, we value the items on the left MORE."'
        }
      ]
    },
    {
      id: 'prm-3',
      title: 'Scrum, Velocity/Burndown, Kanban, Scrumban & Scaling',
      subtitle: 'Incl. new ELO deck Topic 04c (Scrum Velocity & Sprint 5 Case!)',
      duration: '10 Min',
      xp: 85,
      profPdf: { path: '02_Project Management - Methods and Tools/01_Vorlesung/Topic 04c - Scrum Velocity.pdf', page: 1, label: 'Prof. Jaritz Topic 04c Velocity (NEW ELO!)' },
      originalVideo: { subjectKey: 'prm', startSec: 826, label: 'Chapter Video p. 7 (13:46)' },
      diagramId: 'scrum',
      scenes: [
        {
          badge: 'Topic 4: Scrum Guide 2020',
          title: '3 Pillars · 5 Values · 3 Accountabilities',
          bullets: [
            'Pillars: Transparency, Inspection, Adaptation · Values: Commitment, Focus, Openness, Respect, Courage',
            'PO (1 person!): maximizes value, orders Backlog, SOLE person allowed to cancel a Sprint',
            'Developers: Sprint Backlog, Sizing, DoD quality · Scrum Master: Servant Leader, coaches Team/PO/Org, causes impediment removal'
          ],
          highlight: 'Artifacts → Commitments: Product Backlog (Product Goal) · Sprint Backlog (Sprint Goal) · Increment (DoD)',
          caption: 'Events (1-month Sprint max timebox): Planning 8h · Daily 15m · Review 4h · Retro 3h!'
        },
        {
          badge: 'PSM-I Traps ⚠️',
          title: 'Where Most Students Lose Points!',
          bullets: [
            'Daily Scrum belongs to the Developers (SM does NOT have to facilitate!)',
            'Sprint Goal is crafted by the ENTIRE Scrum Team in Planning (not PO alone)',
            'AC (single PBI, functional, PO) ≠ DoD (all PBIs, quality, Scrum Team)',
            'No Sprint 0, no Hardening Sprint, releasing BEFORE Sprint Review is allowed!'
          ],
          highlight: 'Not Done at Sprint end? → Returns to Product Backlog! Velocity = capacity, NOT productivity!',
          caption: 'Lessons Learned (project end) ≠ Retrospective (every Sprint, immediate impact)!'
        },
        {
          badge: 'NEW: Mock Exam #2 (12.11.2026)',
          title: 'The 6 Role Traps & User Story + Acceptance Criteria (3 Cs)',
          bullets: [
            'Mock #2 Q1 (6 pts matching): "How much work in Sprint?" = Development Team (NEVER Scrum Master!) · "Accept/reject work at Sprint end" = Product Owner (NEVER Stakeholders!) · "Accountable for Product Backlog refinement" = Product Owner (Team assists!) · "Remove impediments" = Scrum Master!',
            'Mock #2 Distractors: "Project Manager" & "Responsible Manager" do NOT exist in Scrum — always wrong!',
            'Mock #2 Q2 (9 pts image task — 2 cards!): Left card = User Story (Card: As a [role], I want [goal], so that [benefit]) · Right card = Acceptance Criteria (Confirmation — NOT the "so that" clause!!). Together = 3 Cs (Card, Conversation, Confirmation)!',
            'Improvement check (INVEST & Given-When-Then): Left missed "so that…" + vague "a text message"; right described editing ("remove text / save modified") instead of deleting → always rewrite completely + justify with "because…"'
          ],
          highlight: 'Mock #2 Golden Rule: The right side of the story card holds ACCEPTANCE CRITERIA (Confirmation), NOT the "so that" benefit! And on "Improve", ALWAYS write full sentences + number 1.–4.!',
          caption: 'Directly from Original Mock Exam #2 (12.11.2026) — also trainable in the PRM Past Exam Simulation!'
        },
        {
          badge: 'NEW: Topic 04c (Scrum Velocity & Burndown)',
          title: 'Velocity, Burndown Curve & Sprint 5 Case (Day 8!)',
          bullets: [
            'Sprint 1–4 Planning Case (Slide 3): Planned 25/22/24/20 SP vs. Completed 20/21/18/19 SP → Avg Velocity = 78 ÷ 4 = 19.5 SP · Avg overcommitment = (5+1+6+1) ÷ 4 = 3.25 SP → Recommendation for Sprint 5: 20 SP (NOT 22 or 25!)',
            'Sprint 5 Burndown (Slide 5, 20 SP / 10 days): Ideal line drops linearly by 2 SP/day (20 → 0). Actual: Start 20 → D1: 20 → D2: 17 → D3–4: 17 → D5: 12 → D6: 10 → D7: 10 → D8: 5 → D9: 5 → D10: 3 SP open (return to Product Backlog!). Flat lines on days 1, 3, 4, 7, 9 → raise impediments by Day 3–4 at the latest!',
            'Day-8 Management Challenge (Slide 7): Story more complex + 1 Dev sick 2 days + PO wants +3 SP extra → NEVER extend Sprint or secretly add scope! Protect Sprint Goal, reject +3 SP / put into Product Backlog, renegotiate scope with PO & replan within team!',
            'Velocity vs. Burndown (Slide 9): Velocity = completed SP per Sprint (historical, future planning — capacity, NOT productivity & never compare teams!) · Burndown = remaining SP daily during the active Sprint. Both are practices, NOT official Scrum artifacts!'
          ],
          highlight: 'Velocity Traps: Only COMPLETED SP count · Velocity ≠ productivity · Never compare teams · No Scope Creep on Day 8!',
          caption: 'Complete coverage of Prof. Jaritz’s new ELO deck "Topic 04c - Scrum Velocity.pdf" (Slides 1–9).'
        },
        {
          badge: 'Topic 5 & 6',
          title: 'Kanban, Scrumban & Scaling',
          bullets: [
            'Kanban (Toyota 1947 / Anderson 2007): Pull, 3+ columns, WIP limit, NO Sprints, NO new roles, not for huge projects',
            'Scrumban (Ladas 2009): Iterations ≤2 wks, NO roles, Planning Buckets (1Y / 6M / 3M) + On-Demand Trigger + Work Freeze/Triage',
            'Scaling: SAFe (Enterprise, ART 50–125) · Scrum@Scale (SM Cycle "how" + PO Cycle "what") · Scrum of Scrums (Ambassadors)'
          ],
          highlight: 'Scrumban WIP Limit = Team members × Tasks per person',
          caption: 'Mock #3 Trap: "Kanban uses iterations" = FALSE! "Each Kanban card is a user story" = FALSE!'
        }
      ],
      summary: {
        tldr: 'Scrum is immutable (3 Pillars, 5 Values, 3 Accountabilities, 5 Events, 3 Artifacts + Commitments). Kanban runs continuous flow via Pull and WIP limits without roles or Sprints. Scrumban combines short iterations with 1Y/6M/3M Planning Buckets and On-Demand Triggers.',
        merke: 'Only PO cancels Sprints · SM does NOT lead Daily · Timeboxes are MAXIMUMS · AC ≠ DoD · Planning Buckets = Scrumban only!',
        trap: 'Burndown Chart & Velocity are practices, NOT Scrum artifacts! And Stakeholders may NEVER push tasks directly into the Sprint Backlog (always go through the PO!).',
        formula: 'Velocity = Σ Done Story Points / Sprint   |   WIP Limit (Scrumban) = People × Tasks/Person',
        example: 'Support team with daily tickets, part-time members, no new roles → Kanban! Large project with shifting priorities and no Scrum roles → Scrumban!'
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
          explanation: 'According to the Scrum Guide 2020, ONLY the Product Owner has the authority to cancel a Sprint.'
        },
        {
          id: 'prm-3-q2',
          type: 'tf',
          question: 'Mock #3 True/False: "In Kanban, work is organized into fixed-length iterations, and every card on the board must be written as a User Story."',
          answer: false,
          explanation: 'Both False! Kanban has NO fixed-length iterations (continuous flow) and a card represents any general work item, not necessarily a User Story.'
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
          explanation: 'Planning Buckets (1Y/6M/3M) + On-Demand Planning via a Planning Trigger (+ Work Freeze & Triage) uniquely characterize Scrumban!'
        },
        {
          id: 'prm-3-q4',
          type: 'tf',
          question: 'True or False: "Acceptance Criteria and Definition of Done mean the same thing in Scrum."',
          answer: false,
          explanation: 'False! Acceptance Criteria are functional conditions for a single PBI (PO/Stakeholders); DoD is the global quality standard for all items (Scrum Team).'
        },
        {
          id: 'prm-3-q5',
          type: 'calc',
          question: 'NEW (Original Topic 04c Slide 3): Over the last 4 Sprints, the Scrum Team completed 20, 21, 18, and 19 Story Points (planned: 25, 22, 24, 20). What is the average Velocity?',
          unit: 'Story Points',
          answer: 19.5,
          tolerance: 0.1,
          hint: '(20 + 21 + 18 + 19) ÷ 4 — Velocity ALWAYS counts only COMPLETED Story Points!',
          steps: [
            'Velocity = completed (Done) SP, never planned SP!',
            'Sum = 20 + 21 + 18 + 19 = 78 SP',
            'Average Velocity = 78 ÷ 4 = 19.5 SP → Recommendation for Sprint 5: 20 SP (not 22 or 25!)'
          ]
        },
        {
          id: 'prm-3-q6',
          type: 'mc',
          question: 'NEW (Original Topic 04c Slide 9): How does Velocity differ from a Burndown Chart?',
          options: [
            'Velocity tracks daily remaining work; Burndown measures historical Sprint capacity',
            'Velocity measures completed SP at Sprint level (historical, for future planning); Burndown tracks remaining SP daily during the current Sprint',
            'Both are official Scrum artifacts in the Scrum Guide',
            'Burndown Charts apply only to Kanban'
          ],
          answer: 1,
          explanation: 'Original table Slide 9: Velocity = completed work, Sprint-level, historical, future planning · Burndown = remaining work, Daily perspective, current Sprint progress.'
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
          explanation: 'Scrum Guide 2020: The Daily Scrum belongs to the Developers (15-min max timebox). The SM only coaches if needed, and Stakeholders NEVER push tasks directly into the Sprint Backlog!'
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
          explanation: 'Scrum Guide 2020: Unfinished items (not Done) are NOT presented as part of the Increment and return to the Product Backlog (no Sprint 0, no Hardening Sprint, no Sprint extension!).'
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
          explanation: 'Exact official Mock #2 solution key by Prof. Jaritz: "How much" = Development Team · Accept/Reject = Product Owner (Stakeholders only give feedback!) · Accountable for Product Backlog refinement = Product Owner!'
        },
        {
          id: 'prm-3-q10',
          type: 'mc',
          question: 'Original Mock Exam #2 (12.11.2026, Q2): An agile artifact shows TWO index cards — left: "As Peter, I want to delete a text message." and right: "I can select any text message. I can remove the text. I can save the modified message." What are the TWO elements and the biggest weakness on the right card?',
          options: [
            'Left = Sprint Goal, Right = "so that"-benefit; no weakness',
            'Left = User Story (Card, missing "so that" benefit & role), Right = Acceptance Criteria (Confirmation — contradicts the story because it describes editing/saving text instead of deleting!)',
            'Left = Definition of Done, Right = Burndown Chart',
            'Left = Epic, Right = Sprint Backlog'
          ],
          answer: 1,
          explanation: 'The 2 elements of a story card are User Story (Card) + Acceptance Criteria (Confirmation; together with Conversation = 3 Cs!). The right card erroneously described editing instead of deleting — never confuse it with the "so that" clause!'
        },
        {
          id: 'prm-3-q11',
          type: 'mc',
          question: 'NEW (Topic 04c, Slide 5 — Sprint 5 Burndown, 20 SP / 10 days): On Days 1, 3, and 4 remaining effort does not drop at all (Days 2–4 stay flat at 17 SP) and on Day 10, 3 SP remain open. What does the Burndown Chart indicate?',
          options: [
            'Everything went perfectly; the 3 open SP still count as Done toward Velocity',
            'The team should have raised potential impediments in the Daily by Day 3–4 at the latest; the 3 unfinished SP on Day 10 return to the Product Backlog (no Sprint extension!)',
            'The Scrum Master automatically extends Sprint 5 to 12 days',
            'The ideal burndown line must always rise in steps'
          ],
          answer: 1,
          explanation: 'For 20 SP over 10 days, the ideal line drops 2 SP/day. Multiple flat days (Days 3–4 stuck at 17 SP) are an early warning of impediments; the 3 unfinished SP at Sprint end return to the Product Backlog!'
        },
        {
          id: 'prm-3-q12',
          type: 'mc',
          question: 'NEW (Topic 04c, Slide 7 — Day 8 Challenge): On Day 8 of Sprint 5, a story proves more complex than expected, one developer is out sick for 2 days, and the PO wants to add an extra 3-SP feature into the active Sprint. How should the Scrum Team respond?',
          options: [
            'Immediately accept the extra 3-SP feature and mandate overtime',
            'Quietly extend the Sprint by 4 days',
            'Protect the Sprint Goal, decline the extra 3-SP feature (place it in the Product Backlog), and transparently renegotiate the remaining Sprint scope with the PO',
            'Temporarily lower the Definition of Done so all stories count as Done'
          ],
          answer: 2,
          explanation: 'Scrum Guide 2020 & Topic 04c: Sprint length and DoD are NEVER compromised! When capacity drops on Day 8, do not add new scope — protect the Sprint Goal and renegotiate scope transparently with the PO.'
        }
      ]
    },
    {
      id: 'prm-4',
      title: 'Consulting, Change (Lewin/ADKAR) & OKR',
      subtitle: 'SCQA, ADKAR Barrier Point & OKR rules without pitfalls',
      duration: '8 Min',
      xp: 65,
      profPdf: { path: '02_Project Management - Methods and Tools/01_Vorlesung/Topic 06-08.pdf', page: 60, label: 'Prof. Jaritz Topic 06–08 (PDF)' },
      originalVideo: { subjectKey: 'prm', startSec: 1874, label: 'Chapter Video p. 14 (31:14)' },
      scenes: [
        {
          badge: 'Topic 7: Consulting',
          title: 'SCQA, Issue Tree, BCG & NPS',
          bullets: [
            'Strategic Problem Solving: Understanding → Key Question → Hypotheses → Issue Tree → Workplan',
            'SCQA: Situation · Complication · Question · Answer',
            'BCG Matrix: Star (invest) · Cash Cow (milk) · Question Mark (invest/divest) · Dog (liquidate)',
            'NPS = % Promoters (9–10) − % Detractors (0–6) · Range −100 to +100'
          ],
          highlight: 'Market-sizing tasks (Café Vienna / E-Bikes): Estimate top-down & state every assumption explicitly!',
          caption: 'Method origins: NPS = Bain · Portfolio = BCG · Balanced Scorecard = KPMG · Five Forces = Monitor.'
        },
        {
          badge: 'Topic 8: Change Management',
          title: 'Lewin (Organization) vs. ADKAR (Individual)',
          bullets: [
            'Lewin (1947, Organization): Unfreeze → Change → Refreeze (Force Field: Driving vs. Restraining)',
            'ADKAR (Hiatt/Prosci, Individual): Awareness · Desire · Knowledge · Ability · Reinforcement',
            'Golden ADKAR Diagnosis: Mark all scores ≤ 3 → ALWAYS start at the FIRST marked step (A→D→K→A→R)!'
          ],
          highlight: 'Mock #3 Trap: If Awareness ≤ 3, "offer training" is FALSE — communicate the WHY first!',
          caption: 'Do NOT start at the lowest bar — always start at the FIRST Barrier Point ≤ 3!'
        },
        {
          badge: 'Topic 9: OKR',
          title: 'Objectives (qualitative!) & Key Results (numbers!)',
          bullets: [
            'History: Drucker MBO → Andy Grove (Intel) → John Doerr → Google (1999)',
            'Objective = inspiring, NO numbers · Key Result = measurable, WITH numbers (all KRs needed to achieve O)',
            'Rules: Max. 4 O × 4 KR · 3-month cycle · Weekly Check-in (15m) · ~40% top-down / 60% bottom-up'
          ],
          highlight: 'Trap: "Increase revenue by 10%" is a poor Objective (numbers belong in Key Results!)',
          caption: 'Hierarchy: Vision (3–10Y) → MOALs (1Y) → Company / Team / Employee OKRs (3M).'
        }
      ],
      summary: {
        tldr: 'Consulting structures problems hypothesis-driven via SCQA and Issue Trees. In Change Management, Lewin models the organization (3 phases) and ADKAR models the individual (5 sequential stages, start at first score ≤ 3). OKRs separate qualitative Objectives from measurable Key Results.',
        merke: 'ADKAR start = FIRST score ≤ 3 in A-D-K-A-R order! OKR = max. 4×4, 3 months, 40% top-down / 60% bottom-up, Objective without numbers.',
        trap: '"Start training immediately when Desire is low" = FALSE! "ADKAR is an organizational model" = FALSE! "OKRs are annual & purely top-down" = FALSE!',
        formula: 'NPS = % Promoters (9–10) − % Detractors (0–6)',
        example: 'Mock #3 ADKAR scores: A=2, D=2, K=4, A=4, R=2 → Barrier Point = Awareness! Action: CEO explains the business reason (Why), NOT training!'
      },
      exercises: [
        {
          id: 'prm-4-q1',
          type: 'mc',
          question: 'Mock #3 ADKAR: A team has scores Awareness = 2, Desire = 2, Knowledge = 4, Ability = 4, Reinforcement = 1. Where do you start?',
          options: [
            'Reinforcement, because score 1 is the lowest',
            'Knowledge, by offering additional training sessions',
            'Awareness, because it is the first Barrier Point ≤ 3 in the A-D-K-A-R sequence',
            'Ability, through on-the-job coaching'
          ],
          answer: 2,
          explanation: 'ADKAR is sequential: you ALWAYS start at the FIRST element ≤ 3 (here Awareness → senior leadership explains the "Why").'
        },
        {
          id: 'prm-4-q2',
          type: 'tf',
          question: 'True or False (OKR): "A well-written Objective must always include a concrete numerical target like +15% revenue, and OKRs are set purely top-down once a year."',
          answer: false,
          explanation: 'Triple False! Objectives are qualitative WITHOUT numbers (numbers belong in Key Results), the cycle is 3 months, and ~60% are set bottom-up!'
        },
        {
          id: 'prm-4-q3',
          type: 'calc',
          question: 'Net Promoter Score (NPS): 65% of your customers rate you 9–10 (Promoters), 20% rate 7–8 (Passives), and 15% rate 0–6 (Detractors). What is your NPS?',
          unit: 'NPS',
          answer: 50,
          tolerance: 0.5,
          hint: 'NPS = % Promoters − % Detractors (Passives are ignored).',
          steps: [
            'Promoters (9–10) = 65%',
            'Detractors (0–6) = 15%',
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
          explanation: 'SCQA (Situation → Complication → Question → Answer) structures executive summaries and consulting storylines cleanly!'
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
          explanation: 'Exam trap: Lewin = organizational level (incl. Driving vs. Restraining Forces); ADKAR (Hiatt/Prosci) = individual level (first score ≤ 3 = Barrier Point!).'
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
      subtitle: 'WBS, MTA, Traffic Light, DoI & guaranteed Earned Value points!',
      duration: '10 Min',
      xp: 80,
      profPdf: { path: '02_Project Management - Methods and Tools/02_Methoden-Module vhb/English/05 Earned Value.pdf', page: 14, label: 'vhb Module 05 Earned Value (PDF)' },
      originalVideo: { subjectKey: 'prm', startSec: 2469, label: 'Chapter Video p. 18 (41:09)' },
      diagramId: 'earned-value',
      scenes: [
        {
          badge: 'Topic 10: Planning & Control',
          title: 'RfP, Charter, WBS, MTA & Traffic Light',
          bullets: [
            'Project Charter formally authorizes the project (before start!) · WBS breaks work into Work Packages (object / function / phase)',
            'Milestone Trend Analysis (MTA): Line RISING = delay · HORIZONTAL = on plan · FALLING = ahead!',
            'Traffic Light: Yellow = critical, solvable WITHIN project · Red = critical, CANNOT be solved within project (Steering Board!)',
            'Degree of Implementation: Only DoI 5 = financial impact realized (DoI 4 = implemented only!)'
          ],
          highlight: 'Ethics Case "Megan Bedding": Bribery → do not bid, refuse (Code of Ethics)!',
          caption: 'Watch out for the MTA trap: A rising line is BAD (milestone date slips later)!'
        },
        {
          badge: 'Topic 11: Earned Value',
          title: 'Golden Rule: EV ALWAYS Comes First!',
          bullets: [
            'PV = % planned × BAC · EV = % complete × BAC · AC = Actual Cost',
            'CV = EV − AC (< 0 over budget) · SV = EV − PV (< 0 behind schedule)',
            'CPI = EV / AC (< 1 over budget) · SPI = EV / PV (< 1 behind schedule)',
            'Forecast: EAC = BAC / CPI · ETC = EAC − AC'
          ],
          highlight: 'Test Example: BAC €10,000, 82% complete (EV €8,200), 75% planned (PV €7,500), AC €8,500 → CV = −€300 (over budget), SV = +€700 (ahead!)',
          caption: 'Test all 4 scenarios live in the interactive Earned Value Calculator below!'
        },
        {
          badge: 'Topic 12: PMO vs. PO',
          title: 'Project Management Office vs. Project Office',
          bullets: [
            'PMO = permanent, corporate/division level, standardizes governance & methodology',
            'PO (Project Office) = temporary for ONE single project (not Product Owner!)',
            '3 PMO types: Supportive (on demand) · Controlling (mandatory + reviews) · Directive (directly assigns PMs!)'
          ],
          highlight: 'Step 1 in launching a PMO: Mandate from the Executive Sponsor!',
          caption: '7 out of 10 organizations operate a PMO.'
        }
      ],
      summary: {
        tldr: 'Effective monitoring links cost to performance: MTA shows delays as rising lines, Red escalates to the Steering Board, DoI 5 confirms realized impact. In Earned Value, EV ALWAYS comes first (CV = EV−AC, SV = EV−PV, CPI = EV/AC, SPI = EV/PV).',
        merke: 'EV always first! Negative / < 1 = bad! Rising MTA = delay! DoI 5 = impact realized! Directive PMO = assigns PMs!',
        trap: '"Positive SV in € means the project costs less" = FALSE (SV is a SCHEDULE metric!). "CV = AC − EV" = FALSE!',
        formula: 'CV = EV − AC · SV = EV − PV · CPI = EV/AC · SPI = EV/PV · EAC = BAC/CPI',
        example: '100 interviews, BAC €10,000, Week 3 (75% planned), 82 completed, AC €8,500 → EV €8,200, PV €7,500 → CV −€300 (over budget), SV +€700 (ahead of schedule)!'
      },
      exercises: [
        {
          id: 'prm-5-q1',
          type: 'calc',
          question: 'Earned Value (Slide Example): BAC = €10,000; after Week 3, 75% is planned and 82% is completed. Actual Cost AC = €8,500. Calculate Schedule Variance SV (in €, plain number).',
          unit: '€',
          answer: 700,
          tolerance: 1,
          hint: 'EV = 0.82 × 10,000; PV = 0.75 × 10,000; SV = EV − PV.',
          steps: [
            'EV = 82% × 10,000 = €8,200',
            'PV = 75% × 10,000 = €7,500',
            'SV = EV − PV = 8,200 − 7,500 = +€700 (ahead of schedule!)'
          ]
        },
        {
          id: 'prm-5-q2',
          type: 'mc',
          question: 'A project has CPI = 0.85 and SPI = 1.12. What is the project’s status?',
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
          question: 'True or False: "In a Milestone Trend Analysis (MTA), a rising milestone line indicates that the milestone will be completed earlier than originally planned."',
          answer: false,
          explanation: 'False! A rising line means the forecasted completion date is slipping further into the future = DELAY!'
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
          explanation: 'Supportive = on demand; Controlling = mandatory + reviews; Directive = directly assigns project managers.'
        },
        {
          id: 'prm-5-q5',
          type: 'calc',
          question: 'Earned Value Forecast (EAC): A project has BAC = €100,000. Currently EV = €40,000 and AC = €50,000 (CPI = 0.80). What is the forecasted final cost EAC (= BAC / CPI) in euros?',
          unit: '€',
          answer: 125000,
          tolerance: 50,
          hint: 'CPI = EV / AC = 40,000 / 50,000 = 0.80 → EAC = BAC / CPI = 100,000 / 0.80.',
          steps: [
            'CPI = EV / AC = 40,000 / 50,000 = 0.80',
            'EAC = BAC / CPI = 100,000 / 0.80 = €125,000',
            'Remaining cost ETC = EAC − AC = 125,000 − 50,000 = €75,000'
          ]
        },
        {
          id: 'prm-5-q6',
          type: 'mc',
          question: 'In Traffic-Light Reporting, what exactly distinguishes YELLOW from RED?',
          options: [
            'Yellow means minor delay; Red means project is already finished',
            'Yellow = critical deviation that can still be solved WITHIN the project team; Red = critical deviation that CANNOT be solved inside the project and requires Steering Board escalation!',
            'Yellow is only for budget; Red is only for scope',
            'Yellow never requires corrective action'
          ],
          answer: 1,
          explanation: 'Exact Traffic-Light definition (Topic 10): Green = on plan · Yellow = critical, solvable WITHIN project · Red = critical, CANNOT be solved within project → Steering Board decision required!'
        },
        {
          id: 'prm-5-q7',
          type: 'tf',
          question: 'True or False (Earned Value): "A positive Schedule Variance (SV = +€700) means the project spent €700 less than budgeted."',
          answer: false,
          explanation: 'False! Although expressed in €, SV = EV − PV is strictly a SCHEDULE metric (ahead of schedule)! Cost variance is measured exclusively by CV = EV − AC.'
        }
      ]
    },
    {
      id: 'prm-6',
      title: 'Portfolio (NPV), Design Thinking (Chow) & Certifications',
      subtitle: 'Incl. new ELO deck by Prof. Rosan Chow (DVFR, Open-ended, Market Research vs. DT)',
      duration: '9 Min',
      xp: 75,
      profPdf: { path: '02_Project Management - Methods and Tools/01_Vorlesung/Topic 14 - Design Thinking und Codesign/Slides Chow - Design Thinking Workshop 03.12. (ELO-Fassung).pdf', page: 1, label: 'Prof. Chow Design Thinking 03.12. (ELO Edition)' },
      originalVideo: { subjectKey: 'prm', startSec: 3202, label: 'Chapter Video p. 22 (53:22)' },
      scenes: [
        {
          badge: 'Topic 13: Portfolio',
          title: 'Doing the RIGHT Projects (NPV & Matrix)',
          bullets: [
            'Portfolio = "doing the right projects" · PM = "doing projects right"',
            'Payback = Investment / annual savings · NPV = −I₀ + Σ F_t / (1+k)^t (Careful: year after investment = t1!)',
            'Matheson Matrix: Pearl (high/high) · Oyster (low feas./high pot.) · Bread & Butter (high/low) · White Elephant (low/low → stop/kill!)'
          ],
          highlight: 'Mock #3 NPV Trap: Investment year = t0, the following year = t1!',
          caption: 'NPV < 0 does not mean loss every year, but missing the minimum required return k → reject!'
        },
        {
          badge: 'Topic 14: Design Thinking',
          title: '5 Modes, Abduction & Co-Creation',
          bullets: [
            'Stanford d.school (iterative!): Empathize → Define (POV without solution!) → Ideate (HMW, flare) → Prototype (cheap/low-res) → Test',
            '5 HP D-School Pillars (Chow ELO Edition!): Human-centered Design · Experimentation & Prototyping · Bias towards Action · Show don’t tell · Power of Iteration',
            'Roger Martin: Abductive reasoning ("logic of what might be") + Integrative Thinking + Constraints as creative spark · IDEO DVFR: Desirability, Feasibility, Viability, Responsibility',
            'Co-Creation & Convivial Toolbox: 4 levels (doing → adapting → making → creating) · Osborn Brainstorming (defer judgement, go for quantity)'
          ],
          highlight: '"Prototype as if you know you’re right, test as if you know you’re wrong."',
          caption: 'Updated with Prof. Chow’s official ELO edition from Dec 3!'
        },
        {
          badge: 'NEW ELO 03.12.2026 (Prof. Rosan Chow)',
          title: 'Co-Design Lab, Wallet Challenge, HMW, Reinecke & Interviews',
          bullets: [
            'Design Thinking Workshop (03.12.2026, Prof. Dr. Rosan Chow): DT is a form of "inquiry / investigation" — a process to discover WHAT should be designed in the first place (Human-Centered Design + Co-Design Lab: users as active co-creators!).',
            'Wallet Challenge Bootcamp (Steps 0–10): 0 Baseline → 1 Interview → 2 Dig deeper → 3 Capture findings → 4 Point of view → 5 Meet user needs → 6 Get feedbacks → 7 Reflect → 8 Build → 9 Get feedbacks → 10 Wrap up.',
            'Close-ended vs. Open-ended Design Questions (Slide 5): Close-ended (e.g., "Design a refrigerator that scans food") = problem & solution predefined · Open-ended ("How might we avoid food waste? / enhance shopping experience in Regensburg center?") = problem NOT defined & solution NOT known!',
            'Market Research vs. Design Thinking (Reinecke 2016, Slide 7): MR = Business POV, numerical/statistical, large samples, objectivity/replicability vs. DT = End-User POV, language-based, small focused samples, deep hidden insights & context.',
            'Empathetic Interview Tips (Slide 8): Short open questions · ask for stories · ask "Why?" repeatedly · avoid "usually" (ask "When was the last time…" instead) · one question at a time · embrace silence · observe body language & contradictions!'
          ],
          highlight: 'Interview Golden Rule (Slide 8): Never ask "What do you usually do?" — always ask for a concrete recent story ("When was the last time…")!',
          caption: 'All 8 slides of Prof. Rosan Chow’s official ELO deck (03.12.2026) fully integrated.'
        },
        {
          badge: 'Topic 15: Standards',
          title: 'De-facto vs. De-jure & Certifications',
          bullets: [
            'De-facto: PMBOK (PMI), ICB 4.0 (IPMA/GPM), PRINCE2',
            'De-jure (Slide): DIN 69900/1, ISO 21500, ISO 10006, IEC 62198 (Practice update: ISO 21500:2021 = Context/Concepts, ISO 21502:2020 = Project Guidance!)',
            'For students without work experience: IPMA D, GPM Basis, PMI CAPM, PRINCE2 Foundation, PSM I (PMP: slide "> 5 years", current PMI rules: 36 months with Bachelor’s / 60 months without degree)'
          ],
          highlight: 'Trap: ISO 21500/21502 = de jure · PMBOK = de facto! In the exam, always follow Topic 15 slides.',
          caption: 'That covers all 15 PRM topics completely!'
        }
      ],
      summary: {
        tldr: 'Portfolio Management picks the right projects (NPV > 0, Pearls/Oysters instead of White Elephants). Design Thinking tackles wicked problems iteratively across 5 modes using abduction, low-res prototypes, and co-creation. ISO/DIN are de-jure; PMBOK/PRINCE2/ICB are de-facto.',
        merke: 'Empathize → Define (POV without solution!) → Ideate → Prototype → Test. NPV: Investment in t0, first cash flow in t1! ISO = de jure, PMBOK = de facto.',
        trap: '"POV already specifies the concrete solution" = FALSE! "Design Thinking is linear" = FALSE! "PMP without experience" = FALSE!',
        formula: 'Payback = Investment / annual savings   |   NPV = −I₀ + Σ F_t / (1 + k)^t',
        example: 'Mock #3 NPV: −10,000 (2026, t0) + 2,000/1.09 + 3,000/1.09² + 6,000/1.09³ = −€1,007 → Reject!'
      },
      exercises: [
        {
          id: 'prm-6-q1',
          type: 'calc',
          question: 'Mock #3 NPV: Investment of €10,000 in 2026 (t0). Savings: €2,000 (2027), €3,000 (2028), €6,000 (2029) at k = 9%. Compute the NPV (rounded to whole euros, include minus sign).',
          unit: '€',
          answer: -1007,
          tolerance: 5,
          hint: 'NPV = −10,000 + 2,000/1.09 + 3,000/1.09^2 + 6,000/1.09^3.',
          steps: [
            't1 (2027): 2,000 / 1.09 = €1,834.86',
            't2 (2028): 3,000 / 1.09² = €2,525.04',
            't3 (2029): 6,000 / 1.09³ = €4,633.10',
            'NPV = −10,000 + 8,993.00 = −€1,007 → Reject project!'
          ]
        },
        {
          id: 'prm-6-q2',
          type: 'mc',
          question: 'Which type of reasoning is the key engine of Design Thinking according to Dunne & Martin (2006) because it generates new ideas ("logic of what might be")?',
          options: [
            'Deductive reasoning only',
            'Inductive reasoning only',
            'Abductive reasoning',
            'Financial NPV reasoning'
          ],
          answer: 2,
          explanation: 'Abductive reasoning ("logic of what might be") generates new ideas; deduction derives predictions, induction generalizes from tests.'
        },
        {
          id: 'prm-6-q3',
          type: 'tf',
          question: 'True or False: "In the Stanford d.school Design Thinking process, a good Point of View (POV) statement should already specify the final technical solution, and prototypes should be built to perfection from day one."',
          answer: false,
          explanation: 'Both False! A POV describes User + Need + Insight WITHOUT prescribing a solution; prototypes start cheap and low-resolution!'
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
          explanation: 'DIN 69900/1 and ISO 21500 are de-jure standards; PMBOK, PRINCE2, and ICB 4.0 are de-facto standards.'
        },
        {
          id: 'prm-6-q5',
          type: 'mc',
          question: 'NEW (Prof. Chow Slides 8 & 10): Which 4 lenses form the IDEO DVFR Framework for User-Centered Innovation, and how does Market Research differ from Design Thinking?',
          options: [
            'Desirability, Feasibility, Viability, Responsibility — Market Research uses large numerical samples from a business POV, whereas DT uses small focused samples & deep end-user insights',
            'Data, Velocity, Finance, Risk — both rely exclusively on large surveys',
            'Only Desirability and Profit — Design Thinking tests statistical hypotheses',
            'Market Research is always qualitative, Design Thinking is always quantitative'
          ],
          answer: 0,
          explanation: 'Original Prof. Chow Slide 8 (IDEO DVFR: Desirability, Feasibility, Viability, Responsibility) & Slide 10 (Market Research = Business POV, numerical, large samples vs. DT = End-User POV, language-based, small focused samples, hidden insights)!'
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
          explanation: 'Entry-level certifications for students: IPMA D, GPM Basis, PMI CAPM, PRINCE2 Foundation, PSM I. PMP requires multi-year PM leadership experience!'
        },
        {
          id: 'prm-6-q8',
          type: 'mc',
          question: 'NEW (Prof. Chow ELO Edition 03.12., Slide 8): Which rule applies to a strong Empathetic Interview in Design Thinking?',
          options: [
            'Ask multiple questions at once and immediately fill every silence with solution ideas',
            'Ask what the user "usually" does to get generalized answers',
            'Ask short open questions, elicit concrete stories ("When was the last time…") instead of "usually", ask "Why?" repeatedly, embrace silence, and observe body language',
            'Use only closed Yes/No questions in a large online survey'
          ],
          answer: 2,
          explanation: 'Directly from Prof. Chow ELO Edition Slide 8: Open, short questions, one at a time, concrete stories ("When was the last time…" instead of "usually"), ask "Why?" repeatedly, do not fear silence, and watch body language & contradictions!'
        },
        {
          id: 'prm-6-q9',
          type: 'mc',
          question: 'NEW (Prof. Chow ELO Edition 03.12.): What distinguishes an Open-ended Design Question ("How might we…") from a Close-ended Question?',
          options: [
            'In an Open-ended Question, both problem and solution are already fixed',
            'In a Close-ended Question, problem and solution are predefined; in an Open-ended Question ("How might we…"), neither problem nor solution is fixed upfront',
            'Open-ended Questions are forbidden in Design Thinking',
            'Both terms mean the exact same thing'
          ],
          answer: 1,
          explanation: 'Original Prof. Chow ELO Edition: Close-ended = problem & solution defined; Open-ended ("How might we…") = problem NOT defined & solution NOT known — ideal for Design Thinking!'
        }
      ]
    }
  ]
};

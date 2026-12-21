export const ccSubject = {
  id: 'cc',
  lang: 'en',
  short: 'CC',
  name: 'Corporate Communications',
  prof: 'Prof. Dr. Claudia Wörz-Hackenberg',
  color: '#ec4899',
  gradient: 'from-pink-500 to-rose-600',
  badge: 'Closed Book · English · 60 Min',
  examInfo: '60 Min, Closed Book, English (80 pts = 80 %) · Reflective Paper 20 % (Sun 06.12.) · −0.3 Bonus',
  profTip: 'Aim for ~45 seconds per point! Actively drill the English "Exam Sentences" with exact keywords (proactive, reactive, immediate, intent, evolves over time). Cross-chapter links (e.g., Buffering/Bridging, Transparency, Harari) earn valuable extra marks!',
  videoKey: 'cc',
  officialPdfs: [
    { label: 'Prof. Wörz-Hackenberg – Corporate Communications Script WS 26/27 (full, 69 slides)', path: '03_Corporate Communications/01_Vorlesung/Skript Corporate Communications WS 2627.pdf' },
    { label: 'How AI Sees AI in the Communication Model (17.11.2026, ELO)', path: '03_Corporate Communications/01_Vorlesung/How AI Sees AI in the Communication Model (17.11.2026).pdf' },
    { label: 'Guest Lecture Dr. Anne-Kathrin Bräu (Krones AG, 27.11.2026) – Slides & Task', path: '03_Corporate Communications/04_Reflective Paper Bräu/Gastvortrag Bräu - Folien und Aufgabe.pdf' },
  ],
  lessons: [
    {
      id: 'cc-1',
      title: 'Identity, Image, Reputation & Communication Model',
      subtitle: 'Ch. 1–2: Cornelissen Foundations, Branding Structures & Crowd-Casting',
      duration: '8 Min',
      xp: 60,
      profPdf: { path: '03_Corporate Communications/01_Vorlesung/Skript Corporate Communications WS 2627.pdf', page: 11, label: 'Prof. Wörz Script (pp. 11–28)' },
      originalVideo: { subjectKey: 'cc', startSec: 207, label: 'Chapter Video p. 2 (03:27)' },
      scenes: [
        {
          badge: 'Chapter 1',
          title: 'From Tactical PR to Stakeholder Engagement',
          bullets: [
            'Cornelissen: Management function that establishes & nurtures relationships with stakeholders on which the organization is economically & socially dependent',
            'Until 1970s: tactical PR (press focus) → today: Stakeholder Engagement (transparency, authenticity, interactivity)',
            'Integrated Communication: all 11 CC disciplines speak with ONE consistent voice'
          ],
          highlight: 'Branding: Monolithic (BMW/Sony) · Endorsed (Nestlé/Kellogg) · Branded (P&G Ariel / Unilever Dove)',
          caption: 'Knowing all three branding structures with concrete company examples is a classic exam favorite!'
        },
        {
          badge: 'Exam Classic!',
          title: 'Identity vs. Image vs. Reputation',
          bullets: [
            'Corporate Identity: what the company SENDS (behavior, communication, symbolism)',
            'Corporate Image: the IMMEDIATE mental picture held by audiences (a snapshot!)',
            'Corporate Reputation: a collective VALUE JUDGEMENT that evolves over time (can even rely on misinformation!)'
          ],
          highlight: 'Image & reputation can only be INFLUENCED—never directly controlled!',
          caption: 'Exam sentence: "Identity is sent; image is immediate; reputation evolves over time."'
        },
        {
          badge: 'Chapter 2',
          title: 'Communication Model & New Media',
          bullets: [
            'Chain: Source → Encoding → Channel/Message → Decoding → Receiver → Response/Feedback (+ Noise)',
            'Fields of Experience must overlap — the sender CANNOT directly control decoding!',
            'Traditional Media (broadcasting, one-to-many, controlled) vs. New Media (crowd-casting, many-to-many, messy & emergent)'
          ],
          highlight: 'Merkel quote (SZ 2021): Echo chambers & filter bubbles make democratic compromise much harder!',
          caption: 'Make sure you can sketch the Communication Model (2 overlapping circles + feedback + noise) from memory!'
        },
        {
          badge: 'NEW · 17.11.2026 Slide',
          title: 'How AI Sees AI in the Communication Model (17.11.2026)',
          bullets: [
            'Sender & AI as Co-Producer: Humans supply core intent via prompt; AI handles encoding (wording, tone adjustment, real-time translation)',
            'Channel & Algorithmic Control: Transmission path is no longer neutral — AI algorithms on social media & search engines decide which messages get amplified or suppressed',
            'Receiver & AI as Co-Receiver: AI summarizes, filters, and drafts replies — stakeholders often decode only an AI-generated summary',
            'New Noise & Autonomous Actor: AI introduces new Noise (hallucinations, deepfakes, automated bot comments distorting feedback) and can act as an autonomous sender (chatbots, automated news tickers) with no human source'
          ],
          highlight: '5 AI shifts: Co-Producer · Algorithmic Channel · Co-Receiver · New Noise (Hallucinations/Deepfakes/Bots) · Autonomous Actor!',
          caption: 'Prof. Wörz-Hackenberg’s ELO slide "How AI Sees the Role of AI in the Communication Model" (Gemini, 17.11.2026) — link every classic element to an AI example!'
        }
      ],
      summary: {
        tldr: 'Corporate Communication manages stakeholder relationships in an integrated way across all channels. Identity is internal self-presentation, image is the immediate mental snapshot, and reputation is the long-term value judgement. New media shifts communication from controlled broadcasting to messy crowd-casting.',
        merke: 'Identity = behavior, communication, symbolism · Image = immediate mental picture · Reputation = value judgement evolving over time.',
        trap: 'Never confuse Image with Reputation! And remember: Reputation can even be based on MISINFORMATION.',
        formula: 'Source (Encode) → Channel (+ Noise) → Receiver (Decode) → Feedback',
        example: 'Monolithic: BMW, Sony · Endorsed: Nestlé, Kellogg · Branded: P&G (Ariel), Unilever (Dove).'
      },
      exercises: [
        {
          id: 'cc-1-q1',
          type: 'mc',
          question: 'Which statement accurately distinguishes corporate image from corporate reputation (Cornelissen)?',
          options: [
            'Both can be directly controlled by the company’s PR department',
            'Image is the immediate mental picture of audiences; reputation is a value judgement that evolves over time',
            'Reputation is only based on verified facts, never on misinformation',
            'Image is the internal self-presentation via behavior, communication, and symbolism'
          ],
          answer: 1,
          explanation: 'Identity = internal self-presentation; Image = immediate mental picture; Reputation = value judgement evolving over time (can even rely on misinformation).'
        },
        {
          id: 'cc-1-q2',
          type: 'mc',
          question: 'Procter & Gamble sells Ariel and Pampers under distinct brand names that appear unrelated to the parent company. Which branding structure is this?',
          options: [
            'Monolithic identity',
            'Endorsed identity',
            'Branded identity',
            'Integrated identity'
          ],
          answer: 2,
          explanation: 'Branded = each product carries its own distinct brand name (P&G, Unilever). Monolithic = one single name (BMW, Sony). Endorsed = parent badge supports sub-brands (Nestlé, Kellogg).'
        },
        {
          id: 'cc-1-q3',
          type: 'tf',
          question: 'True or False: "In the new media environment, corporate communication operates primarily via one-to-many broadcasting with fixed and controlled rules."',
          answer: false,
          explanation: 'False! That describes the TRADITIONAL media environment. New media = crowd-casting, many-to-many, user content generation, messy & emergent platforms/arenas!'
        },
        {
          id: 'cc-1-q4',
          type: 'mc',
          question: 'Nestlé puts its corporate "Nestlé" emblem on KitKat and Nesquik packages while keeping each product name prominent. Which branding structure is this?',
          options: [
            'Monolithic identity',
            'Endorsed identity',
            'Branded identity',
            'Decentralized PR'
          ],
          answer: 1,
          explanation: 'Endorsed identity combines a recognizable parent endorsement badge with distinct sub-brand names (classic examples: Nestlé, Kellogg).'
        },
        {
          id: 'cc-1-q5',
          type: 'mc',
          question: 'In the Communication Model (Ch. 2), why can a company NEVER guarantee that stakeholders understand a message exactly as intended?',
          options: [
            'Because encoding happens after feedback',
            'Because decoding happens inside the receiver’s own field of experience and can be distorted by noise',
            'Because corporate identity excludes symbolism',
            'Because traditional media does not use channels'
          ],
          answer: 1,
          explanation: 'Decoding takes place inside the receiver’s Field of Experience, outside the sender’s direct control, and Noise can interfere at every stage.'
        },
        {
          id: 'cc-1-q6',
          type: 'case',
          question: 'Exam Practice (English): In 3–4 crisp sentences, explain why a company’s corporate reputation can be severely damaged even if its internal corporate identity is completely honest.',
          promptHint: 'Connect Identity (sent) → Decoding/Noise (Ch. 2) → Reputation can rely on misinformation + New Media crowd-casting.',
          rubric: [
            'Defines Corporate Identity (behavior, communication, symbolism sent by the firm)',
            'Explains Reputation as a collective value judgement evolving over time that can rely on misinformation',
            'Notes that decoding happens in the receiver’s field of experience (influence only, no control)',
            'Links to messy, emergent many-to-many crowd-casting in the new media environment'
          ],
          modelAnswer: 'While corporate identity reflects what a company sends through behavior, communication, and symbolism, stakeholders form image and reputation through decoding inside their own fields of experience. Because corporate reputation is a collective value judgement that evolves over time—and can even be shaped by misinformation—organizations can influence but never control it. In today’s messy, emergent many-to-many crowd-casting environment, rumors or misinterpretations can rapidly distort reputation despite an honest internal identity.'
        },
        {
          id: 'cc-1-q7',
          type: 'mc',
          question: 'New Slide (17.11.2026 — AI in the Communication Model): Which of the following correctly lists the NEW AI-driven interference factors ("Noise") in the Communication Model?',
          options: [
            'Only slow internet connections and printing typos',
            'Fabricated facts (hallucinations), deceptive media (deepfakes), and automated bot comments distorting feedback',
            'Monolithic, Endorsed, and Branded identities',
            'Buffering, Bridging, and Advocacy'
          ],
          answer: 1,
          explanation: 'According to the 17.11.2026 slide, AI transforms all 5 elements: Co-Producer (encoding), Algorithmic Channel Control, Co-Receiver (summaries), New Noise (hallucinations, deepfakes, bot comments), and AI as Autonomous Actor (chatbots/news tickers).'
        }
      ]
    },
    {
      id: 'cc-2',
      title: 'Stakeholder Salience, Engagement & Media Framing',
      subtitle: 'Ch. 3–4: 7 Salience Types, Power-Interest Matrix & Agenda Setting',
      duration: '8 Min',
      xp: 70,
      profPdf: { path: '03_Corporate Communications/01_Vorlesung/Skript Corporate Communications WS 2627.pdf', page: 30, label: 'Prof. Wörz Script (pp. 30–40)' },
      originalVideo: { subjectKey: 'cc', startSec: 717, label: 'Chapter Video p. 4 (11:57)' },
      diagramId: 'salience',
      scenes: [
        {
          badge: 'Chapter 3: Salience Model',
          title: 'Power · Legitimacy · Urgency = 7 Types',
          bullets: [
            '1 Attribute (Latent): Dormant (Power) · Discretionary (Legitimacy) · Demanding (Urgency)',
            '2 Attributes (Expectant): Dominant (P+L: customers/staff) · Dangerous (P+U: wildcat strikes) · Dependent (L+U: residents without power!)',
            '3 Attributes: DEFINITIVE (P+L+U) → must be communicated with immediately!'
          ],
          highlight: 'Memory hook: DEPENDENT depends on others (press/lobbyists) → holds NO power of its own!',
          caption: 'Try all 7 attribute combinations right below in the interactive Salience Lab!'
        },
        {
          badge: 'Matrix & Engagement',
          title: 'Power-Interest & Buffering vs. Bridging',
          bullets: [
            'Quadrants: A Minimal effort · B Keep informed · C Keep satisfied · D Key players',
            'Matrix limits: Information spreads at lightning speed & stakeholders jump quadrants rapidly!',
            'Management = Buffering (shielding, short-term) vs. Engagement = Bridging (partnerships, long-term)'
          ],
          highlight: '6 Engagement Principles: transparent/honest · no hiding · multi-channel · listen · give feedback · careful documentation',
          caption: 'Buffering vs. Bridging appears in BOTH Ch. 3 and Ch. 5 — an ideal cross-chapter link!'
        },
        {
          badge: 'Chapter 4: Media Relations',
          title: 'Agenda Setting (2 Levels) & Framing',
          bullets: [
            'News media exert a powerful "amplifying effect" on corporate reputation',
            'First level: WHAT people think about (the topic/object) · Second level: HOW they think about it (Framing!)',
            'Mutual dependence: Up to 80 % of corporate news originates directly from Corporate Communications!'
          ],
          highlight: 'Goal: Align the corporate frame with news frames ("turning a corporate tale into a news story")!',
          caption: 'Journalists distrust CC as non-objective, yet depend heavily on CC content (up to 80 %).'
        }
      ],
      summary: {
        tldr: 'The Stakeholder Salience Model classifies 7 stakeholder types by Power, Legitimacy, and Urgency. Stakeholder Engagement prioritizes long-term Bridging and transparency over short-term Buffering. Media Relations leverages First-Level (topic) and Second-Level Agenda Setting (framing).',
        merke: 'Dangerous = Power + Urgency (no legitimacy). Dependent = Legitimacy + Urgency (no power). Definitive = all 3! Up to 80 % of company news comes from CC.',
        trap: 'Never mix up Dangerous and Dependent! And always remember the limits of the Power-Interest Matrix (speed of information + rapid quadrant shifts).',
        formula: 'Salience = Power ∩ Legitimacy ∩ Urgency → 7 Types',
        example: 'Local residents beside a noisy factory have Legitimacy + Urgency but no own power → Dependent stakeholders (once journalists join them, they gain Power and turn into Definitive stakeholders!).'
      },
      exercises: [
        {
          id: 'cc-2-q1',
          type: 'mc',
          question: 'Local residents affected by factory emissions have legitimate claims and urgent concerns, but lack direct power—so they rely on the press to be heard. Which stakeholder type are they?',
          options: [
            'Dangerous stakeholder',
            'Dominant stakeholder',
            'Dependent stakeholder',
            'Dormant stakeholder'
          ],
          answer: 2,
          explanation: 'Dependent = Legitimacy + Urgency (no own power, dependent on others such as press/NGOs). Dangerous = Power + Urgency (e.g., wildcat strikes, no legitimacy).'
        },
        {
          id: 'cc-2-q2',
          type: 'mc',
          question: 'What is the difference between first-level and second-level agenda setting?',
          options: [
            'First level determines what people think about (the object/topic); second level is framing—how they think about it',
            'First level applies to print media; second level applies to social media',
            'First level is proactive; second level is reactive',
            'There is no difference; both mean framing'
          ],
          answer: 0,
          explanation: 'First level = object of communication (what people think about); second level = framing (how the issue is evaluated/perceived).'
        },
        {
          id: 'cc-2-q3',
          type: 'tf',
          question: 'True or False: "Stakeholder engagement focuses primarily on buffering the organization from external interference to achieve short-term business goals."',
          answer: false,
          explanation: 'False! Buffering and short-term protection define Stakeholder MANAGEMENT. Stakeholder ENGAGEMENT emphasizes Bridging, partnerships, and long-term mutual goals!'
        },
        {
          id: 'cc-2-q4',
          type: 'mc',
          question: 'A group of activists stages an unauthorized wildcat strike that halts factory operations immediately. They have Power and Urgency, but NO Legitimacy. Which salience type are they?',
          options: [
            'Dependent stakeholder',
            'Dangerous stakeholder',
            'Demanding stakeholder',
            'Dominant stakeholder'
          ],
          answer: 1,
          explanation: 'Power + Urgency without Legitimacy = Dangerous stakeholder (classic lecture example: wildcat strikes or coercive sabotage).'
        },
        {
          id: 'cc-2-q5',
          type: 'mc',
          question: 'What is a key limitation of the classic Power-Interest Matrix (Quadrants A–D) in today’s digital communication landscape?',
          options: [
            'It has too many quadrants to draw in an exam',
            'Information spreads at high speed and stakeholders can switch quadrants rapidly (e.g., from Minimal Effort to Key Players via social media)',
            'It excludes customers and employees completely',
            'It only measures financial profit'
          ],
          answer: 1,
          explanation: 'Static categorization fails when viral news lets low-power stakeholders mobilize allies and jump straight into Quadrant D (Key Players) overnight.'
        },
        {
          id: 'cc-2-q6',
          type: 'case',
          question: 'Exam Practice (English): Explain the "mutual dependence" between journalists and Corporate Communications (Ch. 4) and how CC turns a "corporate tale into a news story."',
          promptHint: 'Mention up to 80 % CC-sourced news, journalist skepticism, news values/frames, and second-level agenda setting.',
          rubric: [
            'Notes mutual dependence: up to 80 % of corporate news originates from CC, yet CC needs media reach/credibility',
            'Mentions journalists’ skepticism (CC is seen as non-objective)',
            'Explains framing / second-level agenda setting (shaping HOW audiences think about the topic)',
            'States the goal: aligning the corporate frame with journalists’ news frames (relevance, timeliness, conflict, human interest)'
          ],
          modelAnswer: 'Journalists and corporate communicators live in mutual dependence: journalists often view CC with skepticism as biased, yet up to 80 % of corporate news originates from CC materials, while firms need media reach and its amplifying effect on reputation. To turn a corporate tale into a news story, CC uses agenda setting—not only placing a topic on the agenda (first level) but aligning the corporate frame with journalists’ news frames (second-level agenda setting/framing).'
        }
      ]
    },
    {
      id: 'cc-3',
      title: 'Issues, Crisis & Misleading Information',
      subtitle: 'Ch. 5–6: Proactive vs. Reactive, 4 Issue Strategies & Mis- vs. Disinformation',
      duration: '8 Min',
      xp: 65,
      profPdf: { path: '03_Corporate Communications/01_Vorlesung/Skript Corporate Communications WS 2627.pdf', page: 42, label: 'Prof. Wörz Script (pp. 42–49)' },
      originalVideo: { subjectKey: 'cc', startSec: 1159, label: 'Chapter Video p. 5 (19:19)' },
      scenes: [
        {
          badge: 'Chapter 5: 4 Definitions',
          title: 'Issue (Proactive) vs. Crisis (Reactive)',
          bullets: [
            'Issue = unsettled matter ready for a decision · Issues Management = PROACTIVE pre-emption',
            'Crisis = requires IMMEDIATE action, threatens existence · Crisis Management = REACTIVE damage limitation',
            'Lifecycle: latent → active → intense → Crisis!'
          ],
          highlight: '4 Issue Strategies: Buffering (stay silent) · Advocacy (change others) · Bridging (adapt yourself) · Thought Leadership (lead the debate)',
          caption: 'Careful: Advocacy tries to change OTHERS’ views; Bridging changes YOUR OWN practices!'
        },
        {
          badge: 'Crisis Communication & SCCT',
          title: 'Perceived Culpability & SCCT (Coombs)',
          bullets: [
            'Situational Crisis Communication Theory (SCCT, Coombs): Matches crisis response strategy directly to perceived organizational responsibility across 3 clusters — Victim (minimal responsibility), Accidental (low), and Preventable/Intentional (high)!',
            'Perceived NOT responsible (5 options, slide 44) → 1. Deny / accuse others · 2. Distance / downplay · 3. Connect/associate with positively valued things (bolstering) · 4. Stress higher-order goals · 5. Victim role (gain sympathy as a sufferer)',
            'Directly responsible / culpable (Preventable cluster) → Rebuild strategy: accept responsibility, apologize, offer compensation, and take corrective action to prevent recurrence!',
            'Crucial rule: What drives reputational damage is PERCEIVED responsibility in the public eye (plus crisis history & prior reputation)!'
          ],
          highlight: 'SCCT Exam Sentence: "Match crisis response to perceived culpability — if directly responsible, accept responsibility, apologize, compensate, and take corrective action."',
          caption: 'Denying obvious guilt in a preventable crisis destroys corporate reputation permanently.'
        },
        {
          badge: 'Chapter 6: Misleading Info',
          title: 'Mis- vs. Disinformation, Threat Actors & Defense',
          bullets: [
            'Misinformation = false WITHOUT malicious intent · Disinformation = DELIBERATE (with intent to profit or harm)!',
            'Fake News (social media viral falsehoods) · Deepfakes (AI-manipulated media)',
            '3 Threat Actors: Trolls (malice/dogma) · Profiteers (financial gain) · Foreign Flags (state-backed groups)'
          ],
          highlight: '3 Defenses: 1) Social Listening · 2) Active direct communication · 3) Responsibility anchored in SENIOR (!) Management!',
          caption: 'Prof. Wörz underlines with an exclamation mark: Defense belongs in SENIOR management!'
        }
      ],
      summary: {
        tldr: 'Issues Management is proactive (Buffering, Advocacy, Bridging, Thought Leadership), whereas Crisis Management is reactive and follows SCCT logic (Coombs) based on perceived culpability. Misinformation (unintentional) and Disinformation (deliberate) are separated solely by intent.',
        merke: 'Issue = proactive · Crisis = immediate & reactive · SCCT (Coombs): Victim / Accidental / Preventable clusters → Deny / Diminish / Rebuild · Misinformation = no intent · Disinformation = deliberate intent · Preparation = senior (!) management.',
        trap: 'Advocacy (changing others’ opinion) ≠ Bridging (changing your own behavior)! And BOTH misinformation and disinformation are false — the sole dividing line is INTENT!',
        formula: 'Latent → Active → Intense → Crisis   |   High Culpability → Apologize + Compensate + Correct',
        example: 'A defective product injured customers (company is culpable) → Never use Buffering or Denial! Immediately accept responsibility, apologize, recall/compensate, and fix the process.'
      },
      exercises: [
        {
          id: 'cc-3-q1',
          type: 'mc',
          question: 'What is the exact dividing line between misinformation and disinformation?',
          options: [
            'Misinformation is partly true, disinformation is completely false',
            'Disinformation only occurs via AI deepfakes',
            'Intent: misinformation is spread without malicious intent; disinformation is deliberate and orchestrated to manipulate or harm',
            'Misinformation is spread by state actors, disinformation by customers'
          ],
          answer: 2,
          explanation: 'Both are false or misleading — the dividing line is exclusively INTENT!'
        },
        {
          id: 'cc-3-q2',
          type: 'mc',
          question: 'A company launches lobbying and PR campaigns to persuade stakeholders that its current practices are acceptable, without changing its own operations. Which issue management strategy is this?',
          options: [
            'Buffering',
            'Advocacy',
            'Bridging',
            'Thought leadership'
          ],
          answer: 1,
          explanation: 'Advocacy tries to change stakeholders’ minds via campaigns/lobbying without changing internal practices. Bridging adapts the firm’s own behavior!'
        },
        {
          id: 'cc-3-q3',
          type: 'mc',
          question: 'Which threat actor spreads misleading information specifically as a state-backed group to hurt foreign competitors and help domestic businesses?',
          options: [
            'Trolls',
            'Profiteers',
            'Foreign flags',
            'Discretionary stakeholders'
          ],
          answer: 2,
          explanation: 'Trolls act out of malice/dogma (no profit motive); Profiteers seek financial gain; Foreign flags are state-backed groups!'
        },
        {
          id: 'cc-3-q4',
          type: 'mc',
          question: 'Which organizational level MUST hold responsibility for preparing against and defending corporate reputation from disinformation attacks (Ch. 6)?',
          options: [
            'Interns managing social media accounts',
            'External ad agencies only',
            'Senior (!) management',
            'Only the IT helpdesk'
          ],
          answer: 2,
          explanation: 'Ch. 6 emphasizes explicitly: alongside social listening and active direct communication, responsibility MUST sit in SENIOR (!) management!'
        },
        {
          id: 'cc-3-q5',
          type: 'tf',
          question: 'True or False: "When a company is NOT perceived as responsible for a crisis, its only viable response is silence (buffering)."',
          answer: false,
          explanation: 'False! Slide 44 lists 4 active options when perceived NOT responsible: (1) Deny/Accuse, (2) Distance/Downplay, (3) Connect to positively valued things, (4) Stress higher-order values.'
        },
        {
          id: 'cc-3-q6',
          type: 'case',
          question: 'Exam Practice (English): Contrast Issues Management vs. Crisis Management along the issue lifecycle, and explain how perceived culpability shapes the crisis response.',
          promptHint: 'Include latent → active → intense → crisis, proactive vs. reactive, and both culpable vs. non-culpable responses.',
          rubric: [
            'Names the lifecycle: latent → active → intense → crisis',
            'Contrasts Issues Management (proactive pre-emption) vs. Crisis Management (reactive, immediate damage limitation)',
            'Explains that PERCEIVED culpability decides the crisis strategy',
            'States culpable response (accept responsibility, apologize, compensate, corrective action) vs. non-culpable options (deny, distance, connect to positive values, stress higher-order values)'
          ],
          modelAnswer: 'Issues develop along a lifecycle from latent to active to intense before escalating into a crisis. Issues management acts proactively to pre-empt escalation (via buffering, advocacy, bridging, or thought leadership), whereas crisis management is reactive, immediate damage limitation when organizational existence is threatened. In a crisis, perceived culpability determines the strategy: if perceived not culpable, a firm may deny, distance, connect to positively valued achievements, or stress higher-order values; if directly culpable, it must accept responsibility, apologize, compensate, and take corrective action.'
        },
        {
          id: 'cc-3-q7',
          type: 'mc',
          question: 'According to Situational Crisis Communication Theory (SCCT by Coombs) and Chapter 5 (slide 44), which crisis response strategy fits a PREVENTABLE crisis where the company is perceived as directly culpable?',
          options: [
            'Deny the crisis and blame external critics',
            'Adopt the victim role to gain public sympathy',
            'Rebuild strategy: accept responsibility, apologize, offer compensation, and take corrective action',
            'Pure buffering (stay completely silent until media attention fades)'
          ],
          answer: 2,
          explanation: 'In Coombs’ SCCT, high perceived responsibility (Preventable cluster) requires Rebuild strategies: accepting responsibility, apologizing, compensating victims, and implementing corrective action. Deny/Distance/Victim-role apply only when perceived culpability is minimal or absent.'
        }
      ]
    },
    {
      id: 'cc-4',
      title: 'AI in CC, CSR, ESG & Greenhushing',
      subtitle: 'Ch. 7–8: Davenport & Mittal, 5 CSR Approaches & 85 % vs. 16 %',
      duration: '8 Min',
      xp: 65,
      profPdf: { path: '03_Corporate Communications/01_Vorlesung/Skript Corporate Communications WS 2627.pdf', page: 51, label: 'Prof. Wörz Script (pp. 51–60)' },
      originalVideo: { subjectKey: 'cc', startSec: 1539, label: 'Chapter Video p. 7 (25:39)' },
      scenes: [
        {
          badge: 'Chapter 7: CC & AI',
          title: '4 Opportunities vs. 4 Challenges',
          bullets: [
            'Opportunities (GenAI): Automated creation · Improved quality · More variety · PERSONALIZED CONTENT (most important!)',
            'Challenges: Cheaper/more frequent deepfakes · Unresolved content ownership & IP · Ethics & liability · Human shifts to prompter/editor',
            'Cross-link (Harari): Hyper-personalization threatens Integrated Communication & shared social fictions!'
          ],
          highlight: 'Davenport & Mittal (HBR): Generative AI upends content creation!',
          caption: 'Weaving in the Harari link from class group work (slide 53) earns strong bonus marks in essay questions!'
        },
        {
          badge: 'Chapter 8: CSR & ESG',
          title: 'Carroll & 5 CSR Approaches (Cornelissen)',
          bullets: [
            'Carroll (1991): Economic, Legal, Ethical, and Philanthropic responsibilities pursued simultaneously',
            'CC team only: Defensive · Charitable · Promotional (= GREENWASHING!)',
            'Spread across whole organization: Strategic (Management Systems) · Transformational / CSR 2.0 (Business Models, incl. future generations)'
          ],
          highlight: 'ESG (Investor lens!): Environment · Social · Governance → measurable ratings!',
          caption: 'CSR = corporate societal responsibility · ESG = measurable evaluation criteria for investors.'
        },
        {
          badge: 'Top Trend 2025/26!',
          title: 'Greenhushing Instead of Greenwashing',
          bullets: [
            'Hawkins & Cooper (HBR 2025): Among 85 % of firms maintaining/expanding ESG, only 16 % reaffirm it publicly!',
            'Greenhushing = doing more than you say (strategic silence to avoid political backlash)',
            'Winston (HBR): Megatrends persist → Coca-Cola CEO: "Stop saying ESG, keep the strategy"'
          ],
          highlight: 'Critique (Ch. 3 link): Greenhushing violates transparency & forfeits hard-earned reputation!',
          caption: 'Greenwashing = say more than you do · Greenhushing = do more than you say!'
        },
        {
          badge: 'Guest Lecture · 27.11.2026',
          title: 'Dr. Anne-Kathrin Bräu (Krones AG): Consistent Corporate Narrative',
          bullets: [
            'Krones AG Profile (Head of PR & Spokesperson, 27.11.2026): €5,664 m sales (2025), 21,000+ employees, 6,800+ patents, every 4th beverage container worldwide runs on Krones lines; Net-zero target by 2040',
            'Core Challenge (Slide 12): How to ensure a consistent corporate narrative in an increasingly complex stakeholder & media environment without losing relevance and credibility for individual target groups?',
            'Key Takeaway ("Consistency is key!", Slides 13–14): Stakeholder groups talk to each other across channels (employees ↔ applicants, journalists ↔ customers at trade fairs). Communications strategy must mirror Company Strategy across 4 transformations (organizational, product, digital, sustainable)',
            'Branding & Implementation (Esch 2018, Slide 19): Brand Identity ("Who & what do you want to be?") → consistent internal & external implementation ("What you communicate") → Brand Image ("What is perceived"). Krones bundles ~100 subsidiaries under clear sub-brands (e.g., "Krones Processing") while evolving its core umbrella brand step by step'
          ],
          highlight: 'Bräu’s Golden Rule: Consistency through ONE clear corporate narrative + relevance through target-group-specific implementation!',
          caption: 'Key practice bridge from the Krones guest lecture (27.11.2026) connecting Integrated Communication (Ch. 1), Branding (Ch. 1), and Stakeholder Engagement (Ch. 3).'
        }
      ],
      summary: {
        tldr: 'Generative AI enables personalized content at scale, but creates deepfake, IP, and ethical challenges. In CSR, Defensive/Charitable/Promotional (greenwashing) stay siloed in CC; only Strategic and Transformational embed responsibility across the whole organization. Greenhushing (85 % act, only 16 % speak) avoids short-term political backlash but sacrifices transparency. Dr. Bräu (Krones AG, 27.11.2026) highlights that a consistent corporate narrative backed by aligned internal/external implementation (Esch 2018) is vital because stakeholders talk across channels.',
        merke: 'Promotional CSR = Greenwashing · Strategic/Transformational = spread across the organization · Greenhushing = 85 % vs. 16 % (Hawkins & Cooper 2025) · Krones Guest Lecture (Bräu): "Consistency is key!" (Brand Identity → Implementation → Brand Image).',
        trap: 'Never equate Greenwashing with Greenhushing! And do not treat ESG as identical to CSR (ESG = measurable investor-facing criteria).',
        formula: 'Carroll CSR = Economic + Legal + Ethical + Philanthropic',
        example: 'A firm invests heavily in renewable energy yet removes the acronym "ESG" from all press releases → Greenhushing (e.g., Coca-Cola CEO James Quincey).'
      },
      exercises: [
        {
          id: 'cc-4-q1',
          type: 'mc',
          question: 'In Cornelissen’s five CSR approaches, which one is equated with "greenwashing" and run mainly by PR/event managers?',
          options: [
            'Defensive approach',
            'Promotional approach',
            'Strategic approach',
            'Transformational approach (CSR 2.0)'
          ],
          answer: 1,
          explanation: 'Promotional CSR = PR campaigns and events run mainly by CC (= Greenwashing). Only Strategic and Transformational CSR are embedded across the whole organization.'
        },
        {
          id: 'cc-4-q2',
          type: 'mc',
          question: 'What does "greenhushing" mean according to Hawkins & Cooper (HBR 2025)?',
          options: [
            'Exaggerating sustainability achievements in flashy ads',
            'Abandoning all sustainability programs immediately',
            'Strategically staying silent about ongoing sustainability/ESG initiatives to avoid political or activist backlash (85 % maintain, only 16 % reaffirm)',
            'Using AI to generate ESG reports automatically'
          ],
          answer: 2,
          explanation: 'Greenhushing = doing more than you say (strategic silence) — lowers short-term political exposure, but undermines transparency and wastes reputation value.'
        },
        {
          id: 'cc-4-q3',
          type: 'tf',
          question: 'True or False: "In the strategic and transformational CSR approaches, responsibility remains solely inside the corporate communications department."',
          answer: false,
          explanation: 'False! Only the first three (Defensive, Charitable, Promotional) sit inside CC; Strategic & Transformational are "spread across the organization."'
        },
        {
          id: 'cc-4-q4',
          type: 'mc',
          question: 'According to Davenport & Mittal (HBR), what is considered the single most transformative opportunity of Generative AI in Corporate Communications?',
          options: [
            'Eliminating all human editors permanently',
            'Hyper-personalized content creation tailored to individual stakeholder segments',
            'Replacing ESG metrics with PR slogans',
            'Guaranteeing zero IP or copyright disputes'
          ],
          answer: 1,
          explanation: 'Personalized content is highlighted as the strongest opportunity alongside automated drafting, improved quality, and greater variety — while human editors remain essential.'
        },
        {
          id: 'cc-4-q5',
          type: 'mc',
          question: 'How does ESG primarily differ from CSR?',
          options: [
            'ESG focuses only on charity donations, while CSR measures stock returns',
            'ESG provides measurable Environment, Social, and Governance criteria mainly used by investors and rating agencies',
            'CSR is legally binding worldwide while ESG is illegal',
            'There is no conceptual difference between CSR and ESG'
          ],
          answer: 1,
          explanation: 'CSR is the broader corporate societal responsibility (Carroll’s 4 dimensions), whereas ESG translates sustainability into measurable Environment, Social, and Governance investor criteria.'
        },
        {
          id: 'cc-4-q6',
          type: 'case',
          question: 'Exam Practice (English): Critically evaluate "greenhushing" (Hawkins & Cooper, 2025) by weighing its short-term benefit against Stakeholder Engagement principles from Chapter 3.',
          promptHint: 'Cite 85 % vs. 16 %, contrast with greenwashing, mention political backlash avoidance, and critique via transparency/reputation.',
          rubric: [
            'Defines greenhushing accurately (doing more than saying; 85 % maintain/expand ESG, only 16 % publicly reaffirm)',
            'Contrasts greenhushing with greenwashing (promotional CSR: saying more than doing)',
            'States the short-term motive: avoiding political, media, or activist backlash',
            'Critiques via Ch. 3 Stakeholder Engagement: violates transparency/openness and forfeits long-term reputation & trust'
          ],
          modelAnswer: 'Greenhushing—doing more on sustainability than a company communicates—has surged as Hawkins & Cooper (2025) show 85 % of firms maintain or expand ESG while only 16 % reaffirm it publicly, the exact opposite of greenwashing (promotional CSR). In the short term, staying silent helps companies dodge polarized political or activist backlash. However, viewed through Chapter 3’s stakeholder engagement principles, greenhushing violates transparency and openness, prevents honest dialogue, and wastes hard-earned long-term corporate reputation.'
        },
        {
          id: 'cc-4-q7',
          type: 'mc',
          question: 'Guest Lecture Dr. Anne-Kathrin Bräu (Krones AG, 27.11.2026): Why is a consistent corporate narrative essential across all stakeholder groups, and how does Esch (2018) model brand image creation?',
          options: [
            'Because stakeholders never interact with one another, so each group can receive contradictory messages',
            'Because stakeholders talk to each other across channels (e.g., employees, journalists, customers); Brand Identity ("who you want to be") translates via consistent internal & external implementation into Brand Image ("what is perceived")',
            'Because brand image is created solely by advertising slogans without internal behavior',
            'Because Krones replaces its main logo every year to stay relevant'
          ],
          answer: 1,
          explanation: 'Dr. Bräu stressed "Consistency is key!": audiences cross-communicate across channels, so corporate narrative and behavior must align. Following Esch (2018), Brand Identity drives internal and external implementation, which shapes perceived Brand Image.'
        }
      ]
    },
    {
      id: 'cc-5',
      title: 'Employee Communication & Intercultural CC',
      subtitle: 'Ch. 9–10: 5 Goals, Channel Diversity & Culture A ↔ Culture B',
      duration: '6 Min',
      xp: 55,
      profPdf: { path: '03_Corporate Communications/01_Vorlesung/Skript Corporate Communications WS 2627.pdf', page: 62, label: 'Prof. Wörz Script (pp. 62–68)' },
      originalVideo: { subjectKey: 'cc', startSec: 1905, label: 'Chapter Video p. 9 (31:45)' },
      scenes: [
        {
          badge: 'Chapter 9',
          title: 'Employee Communication: 5 Goals & Requirements',
          bullets: [
            'Employees = crucial internal stakeholders & the company’s strongest brand and culture ADVOCATES!',
            '5 Goals: Driving motivation · Creating emotions · Getting feedback · Creating awareness · Building knowledge',
            'Requirements: Win the battle for attention (engaging!) · safe & easy channels · multi-directional (top-down, bottom-up, horizontal, criss-cross) · location-independent'
          ],
          highlight: 'Golden Rule: NO UNIVERSAL SOLUTION — tailor channels to the diversity of your workforce!',
          caption: 'Factory vs. office example: shift workers without PCs need mobile apps, boards, or briefings rather than intranet-only emails!'
        },
        {
          badge: 'Chapter 10',
          title: 'Cultures and Communication',
          bullets: [
            'Same base model as Ch. 2, but Fields of Experience become CULTURE A (Source) & CULTURE B (Receiver)!',
            'The smaller the overlap, the higher the Noise and risk of decoding misunderstandings',
            'Crucial (slide 68): Culture is NOT only national culture — it also includes corporate, departmental, professional & generational culture!'
          ],
          highlight: 'Channels MUST be accessible in BOTH cultures, otherwise communication breaks down!',
          caption: 'Exam sentence: "Culture is not only national culture, but also corporate, professional, or generational culture."'
        }
      ],
      summary: {
        tldr: 'Employees are decisive brand advocates; internal communication requires engaging, safe, multi-directional channels with no universal one-size-fits-all solution. Intercultural communication replaces fields of experience with Culture A and Culture B—extending far beyond nationality.',
        merke: '5 Employee Goals: Motivation, Emotions, Feedback, Awareness, Knowledge. Culture = national + corporate + departmental + professional + generational!',
        trap: 'Never recommend a SINGLE channel (e.g., intranet only) for Employee Communication — always combine digital and traditional channels matched to workforce profiles!',
        formula: 'Culture A (Encode) → Shared Channel → Culture B (Decode)',
        example: 'Factory shift workers without corporate email vs. remote office staff: combine mobile employee app, face-to-face team briefings & intranet instead of "one-size-fits-all."'
      },
      exercises: [
        {
          id: 'cc-5-q1',
          type: 'mc',
          question: 'Which statement best reflects the recommended solution for Employee Communication (Ch. 9)?',
          options: [
            'Replace all traditional channels with a single AI intranet for everyone',
            'Communicate purely top-down to prevent noise',
            'There is no universal solution: tailor a focused mix of new and traditional multi-directional channels to employees’ diverse profiles',
            'Only target office staff since production workers are not brand advocates'
          ],
          answer: 2,
          explanation: 'No universal solution! Channels must fit diverse employee profiles, keep traditional channels where needed, and enable multi-directional communication.'
        },
        {
          id: 'cc-5-q2',
          type: 'tf',
          question: 'True or False (Ch. 10): "In Corporate Communications, intercultural communication refers exclusively to communication between different national cultures."',
          answer: false,
          explanation: 'False! Slide 68 stresses explicitly that culture encompasses corporate, departmental, professional, and generational cultures as well!'
        },
        {
          id: 'cc-5-q3',
          type: 'mc',
          question: 'Which list correctly states ALL FIVE goals of Employee Communication (Ch. 9)?',
          options: [
            'Selling products, cutting wages, monitoring staff, legal compliance, press releases',
            'Driving motivation, creating emotions, getting feedback, creating awareness, building knowledge',
            'Buffering, advocacy, bridging, thought leadership, denial',
            'Power, legitimacy, urgency, salience, framing'
          ],
          answer: 1,
          explanation: 'The 5 Goals (M-E-F-A-K): Driving motivation, Creating emotions, Getting feedback, Creating awareness, Building knowledge.'
        },
        {
          id: 'cc-5-q4',
          type: 'mc',
          question: 'In the intercultural Communication Model (Culture A ↔ Culture B), what happens if a chosen communication channel is only available in Culture A?',
          options: [
            'Decoding accuracy improves automatically',
            'Noise drops to zero because only Culture A encodes',
            'The message fails to reach Culture B properly, causing severe noise and communication breakdown',
            'Culture B automatically adopts Culture A’s values'
          ],
          answer: 2,
          explanation: 'Ch. 10 requires that channels be available and accepted in BOTH Culture A and Culture B, otherwise information flow breaks down.'
        },
        {
          id: 'cc-5-q5',
          type: 'tf',
          question: 'True or False: "Multi-directional employee communication includes top-down, bottom-up, horizontal, and criss-cross flows."',
          answer: true,
          explanation: 'True! Modern employee communication is multi-directional (top-down, bottom-up, horizontal across peers, and criss-cross across departments/levels).'
        },
        {
          id: 'cc-5-q6',
          type: 'case',
          question: 'Exam Practice (English, 60-Min-Style): Explain in 3–4 English sentences why a factory with both Gen-Z office employees and shift workers without corporate emails faces communication challenges, linking Ch. 9 and Ch. 10.',
          promptHint: 'Link "no universal solution / channel fit" (Ch. 9) + "different cultures = generational/professional, small overlap" (Ch. 10).',
          rubric: [
            'Mentions employees are diverse / no universal solution (Ch. 9)',
            'Links channel availability & attractiveness (battle for attention, traditional + digital mix)',
            'Connects Ch. 10: generational & professional cultures act as Culture A / Culture B',
            'Explains smaller overlap increases noise and decoding misunderstandings'
          ],
          modelAnswer: 'Because employees are a diverse group, there is no universal solution in employee communication (Ch. 9): shift workers without email require accessible channels such as team briefings or mobile apps, while office staff use digital tools. From an intercultural perspective (Ch. 10), culture is not only national but also generational and professional; if the fields of experience between Culture A and Culture B barely overlap and channels are not shared by both groups, noise and decoding misunderstandings arise.'
        }
      ]
    }
  ]
};

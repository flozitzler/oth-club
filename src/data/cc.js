export const ccSubject = {
  id: 'cc',
  short: 'CC',
  name: 'Corporate Communications',
  prof: 'Prof. Dr. Claudia Wörz-Hackenberg',
  color: '#ec4899',
  gradient: 'from-pink-500 to-rose-600',
  badge: 'Closed Book · Englisch · 60 Min',
  examInfo: '60 Min, Closed Book, Englisch (80 P. = 80 %) · Reflective Paper 20 % (So 06.12.) · −0,3 Bonus',
  profTip: 'Pro Punkt ca. 45 Sekunden! Lerne die englischen „Exam Sentences“ aktiv mit den Schlüsselwörtern (proactive, reactive, immediate, intent, evolves over time). Querverbindungen zwischen Kapiteln (z. B. Buffering/Bridging, Transparency, Harari) bringen Zusatzpunkte!',
  videoKey: 'cc',
  officialPdfs: [
    { label: 'Prof. Wörz-Hackenberg – Skript Corporate Communications WS 26/27 (komplett, 69 Folien)', path: '03_Corporate Communications/01_Vorlesung/Skript Corporate Communications WS 2627.pdf' },
  ],
  lessons: [
    {
      id: 'cc-1',
      title: 'Identity, Image, Reputation & Communication Model',
      subtitle: 'Kap. 1–2: Cornelissen-Basics, Branding-Strukturen & Crowd-Casting',
      duration: '8 Min',
      xp: 60,
      profPdf: { path: '03_Corporate Communications/01_Vorlesung/Skript Corporate Communications WS 2627.pdf', page: 11, label: 'Prof. Wörz Skript (S. 11–28)' },
      originalVideo: { subjectKey: 'cc', startSec: 207, label: 'Kapitel-Video S. 2 (03:27)' },
      scenes: [
        {
          badge: 'Kapitel 1',
          title: 'Von PR zu Stakeholder Engagement',
          bullets: [
            'Cornelissen: Management function that establishes & nurtures relationships with stakeholders on which the organization is economically & socially dependent',
            'Bis 1970er: taktische PR (Presse) → heute: Stakeholder Engagement (transparency, authenticity, interactivity)',
            'Integrated Communication: alle 11 CC-Disziplinen sprechen mit EINER Stimme'
          ],
          highlight: 'Branding: Monolithic (BMW/Sony) · Endorsed (Nestlé/Kellogg) · Branded (P&G Ariel / Unilever Dove)',
          caption: 'Die drei Branding-Strukturen mit Beispielen sind ein absoluter Klausurklassiker!'
        },
        {
          badge: 'Exam-Klassiker!',
          title: 'Identity vs. Image vs. Reputation',
          bullets: [
            'Corporate Identity: was die Firma SENDET (behavior, communication, symbolism)',
            'Corporate Image: das IMMEDIATE mentale Bild beim Publikum (Momentaufnahme!)',
            'Corporate Reputation: VALUE JUDGEMENT that evolves over time (auch aus misinformation!)'
          ],
          highlight: 'Image & Reputation können nur BEEINFLUSST, niemals kontrolliert werden!',
          caption: 'Exam sentence: „Identity is sent; image is immediate; reputation evolves over time.“'
        },
        {
          badge: 'Kapitel 2',
          title: 'Communication Model & New Media',
          bullets: [
            'Kette: Source → Encoding → Channel/Message → Decoding → Receiver → Response/Feedback (+ Noise)',
            'Fields of Experience müssen sich überlappen – Decoding kann der Sender NICHT direkt steuern!',
            'Traditional (broadcasting, one-to-many, controlled) vs. New Media (crowd-casting, many-to-many, messy & emergent)'
          ],
          highlight: 'Merkel-Zitat (SZ 2021): Echo chambers & Meinungsecken erschweren Kompromisse!',
          caption: 'Das Kommunikationsmodell (2 überlappende Kreise + Feedback + Noise) unbedingt blind zeichnen können!'
        }
      ],
      summary: {
        tldr: 'Corporate Communication managt Stakeholder-Beziehungen über alle Kanäle integriert. Identity ist Innensicht, Image die sofortige Momentaufnahme, Reputation das langfristige Werturteil. Neue Medien verschieben Kommunikation von Broadcasting zu Crowd-Casting.',
        merke: 'Identity = behavior, communication, symbolism · Image = immediate mental picture · Reputation = value judgement over time.',
        trap: 'Image und Reputation NICHT verwechseln! Und: Reputation kann auch auf MISINFORMATION beruhen.',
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
          explanation: 'Branded = jede Produktmarke trägt eigenen Namen (P&G, Unilever). Monolithic = ein Name (BMW, Sony). Endorsed = Dachmarken-Badge (Nestlé, Kellogg).'
        },
        {
          id: 'cc-1-q3',
          type: 'tf',
          question: 'True or False: „In the new media environment, corporate communication operates primarily via one-to-many broadcasting with fixed and controlled rules.“',
          answer: false,
          explanation: 'False! Das beschreibt das TRADITIONAL media environment. New media = crowd-casting, many-to-many, content generation, messy & emergent, platforms/arenas!'
        }
      ]
    },
    {
      id: 'cc-2',
      title: 'Stakeholder Salience, Engagement & Media Framing',
      subtitle: 'Kap. 3–4: 7 Salience-Typen, Power-Interest & Agenda Setting',
      duration: '8 Min',
      xp: 70,
      profPdf: { path: '03_Corporate Communications/01_Vorlesung/Skript Corporate Communications WS 2627.pdf', page: 30, label: 'Prof. Wörz Skript (S. 30–40)' },
      originalVideo: { subjectKey: 'cc', startSec: 717, label: 'Kapitel-Video S. 4 (11:57)' },
      diagramId: 'salience',
      scenes: [
        {
          badge: 'Kapitel 3: Salience Model',
          title: 'Power · Legitimacy · Urgency = 7 Typen',
          bullets: [
            '1 Attribut: Dormant (Power) · Discretionary (Legitimacy) · Demanding (Urgency)',
            '2 Attribute: Dominant (P+L: Kunden/MA) · Dangerous (P+U: wilde Streiks) · Dependent (L+U: Anwohner ohne Macht!)',
            '3 Attribute: DEFINITIVE (P+L+U) → must be communicated with immediately!'
          ],
          highlight: 'Eselsbrücke: DEPENDENT hängt von anderen ab (Presse/Lobby) → hat KEINE Power!',
          caption: 'Probiere gleich im interaktiven Salience-Venn-Diagramm alle 7 Kombinationen aus!'
        },
        {
          badge: 'Matrix & Engagement',
          title: 'Power-Interest & Buffering vs. Bridging',
          bullets: [
            'Quadranten: A Minimal effort · B Keep informed · C Keep satisfied · D Key players',
            'Grenzen der Matrix: Infos verbreiten sich rasend schnell & Stakeholder wechseln blitzschnell Quadranten!',
            'Management = Buffering (abschirmen, kurzfristig) vs. Engagement = Bridging (Partnerschaften, langfristig)'
          ],
          highlight: '6 Engagement-Prinzipien: transparent/ehrlich · kein Verstecken · Kanalvielfalt · zuhören · Feedback geben · sorgfältige Dokumentation',
          caption: 'Buffering vs. Bridging taucht in Kap. 3 UND Kap. 5 auf – super Querverbindung!'
        },
        {
          badge: 'Kapitel 4: Media Relations',
          title: 'Agenda Setting (2 Levels) & Framing',
          bullets: [
            'Medien haben einen starken „amplifying effect“ auf Reputation',
            'First level: WHAT people think about (Thema) · Second level: HOW they think about it (Framing!)',
            'Gegenseitige Abhängigkeit: Bis zu 80 % der Unternehmensnews stammen direkt aus der CC!'
          ],
          highlight: 'Ziel: Corporate Frame mit News Frames abstimmen („corporate tale into a news story“)!',
          caption: 'Journalisten misstrauen CC (nicht objektiv), aber brauchen ihren Content (80 %).'
        }
      ],
      summary: {
        tldr: 'Das Stakeholder Salience Model klassifiziert 7 Typen nach Power, Legitimacy und Urgency. Engagement setzt auf Bridging und Transparenz statt Buffering. Media Relations nutzt First-Level (Thema) und Second-Level Agenda Setting (Framing).',
        merke: 'Dangerous = Power + Urgency (no legitimacy). Dependent = Legitimacy + Urgency (no power). Definitive = alle 3! 80 % der Firmennews kommen aus CC.',
        trap: 'Dangerous und Dependent NICHT vertauschen! Und Grenzen der Power-Interest-Matrix parat haben (Info-Geschwindigkeit + schnelle Quadrantenwechsel).',
        formula: 'Salience = Power ∩ Legitimacy ∩ Urgency → 7 Typen',
        example: 'Anwohner neben einer lauten Fabrik haben Legitimacy + Urgency, aber keine eigene Macht → Dependent Stakeholder (nutzen Presse/Lobby → werden mit deren Power zu Definitive!).'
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
          explanation: 'Dependent = Legitimacy + Urgency (keine eigene Power, hängen von anderen ab). Dangerous = Power + Urgency (z. B. wildcat strikes).'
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
          explanation: 'First level = object of communication (what); second level = framing (how the issue is perceived).'
        },
        {
          id: 'cc-2-q3',
          type: 'tf',
          question: 'True or False: „Stakeholder engagement focuses primarily on buffering the organization from external interference to achieve short-term business goals.“',
          answer: false,
          explanation: 'False! Buffering & short-term ist Stakeholder MANAGEMENT. Stakeholder ENGAGEMENT bedeutet Bridging, Partnerschaften & long-term goals!'
        }
      ]
    },
    {
      id: 'cc-3',
      title: 'Issues, Crisis & Misleading Information',
      subtitle: 'Kap. 5–6: Proaktiv vs. Reaktiv, 4 Strategien & Mis- vs. Disinformation',
      duration: '8 Min',
      xp: 65,
      profPdf: { path: '03_Corporate Communications/01_Vorlesung/Skript Corporate Communications WS 2627.pdf', page: 42, label: 'Prof. Wörz Skript (S. 42–49)' },
      originalVideo: { subjectKey: 'cc', startSec: 1159, label: 'Kapitel-Video S. 5 (19:19)' },
      scenes: [
        {
          badge: 'Kapitel 5: 4 Definitionen',
          title: 'Issue (Proactive) vs. Crisis (Reactive)',
          bullets: [
            'Issue = unsettled matter ready for a decision · Issues Management = PROACTIVE pre-emption',
            'Crisis = requires IMMEDIATE action, threatens existence · Crisis Management = REACTIVE damage limitation',
            'Lifecycle: latent → active → intense → Crisis!'
          ],
          highlight: '4 Issue Strategies: Buffering (schweigen) · Advocacy (andere ändern) · Bridging (selbst anpassen) · Thought Leadership (Vorreiter)',
          caption: 'Achtung: Advocacy ändert die Meinung ANDERER; Bridging ändert das EIGENE Verhalten!'
        },
        {
          badge: 'Crisis Communication',
          title: 'Strategie nach wahrgenommener Schuld',
          bullets: [
            'Nicht verantwortlich wahrgenommen (4 Optionen, S. 44) → 1. Deny/Accuse · 2. Distance/Downplay · 3. Connect to positively valued things · 4. Stress higher-order values',
            'Direkt verantwortlich / culpable → Verantwortung übernehmen, entschuldigen, entschädigen, korrigieren!',
            'Entscheidend ist die WAHRGENOMMENE Schuld in der Öffentlichkeit!'
          ],
          highlight: 'Exam sentence: „If directly responsible, accept responsibility, apologize, compensate, take corrective action.“',
          caption: 'Leugnen bei offensichtlicher Schuld zerstört die Reputation komplett.'
        },
        {
          badge: 'Kapitel 6: Falschinfos',
          title: 'Mis- vs. Disinformation, Angreifer & Abwehr',
          bullets: [
            'Misinformation = falsch OHNE Absicht · Disinformation = DELIBERATE (mit Absicht, für Profit/Schaden)!',
            'Fake News (Social Media) · Deepfakes (KI-manipuliert)',
            '3 Threat Actors: Trolls (Bosheit/Dogma) · Profiteers (Geld) · Foreign Flags (staatlich gesteuert)'
          ],
          highlight: '3 Gegenmaßnahmen: 1) Social Listening · 2) Aktive direkte Kommunikation · 3) Verantwortung im SENIOR (!) Management!',
          caption: 'Die Professorin betont mit Ausrufezeichen: Abwehr ist Chefsache im Senior Management!'
        }
      ],
      summary: {
        tldr: 'Issues Management ist proaktiv (Buffering, Advocacy, Bridging, Thought Leadership), Crisis Management reaktiv nach wahrgenommener Schuld. Misinformation (unabsichtlich) und Disinformation (absichtlich) unterscheiden sich allein an der Absicht.',
        merke: 'Issue = proactive · Crisis = immediate & reactive · Misinformation = no intent · Disinformation = deliberate intent · Preparation = senior (!) management.',
        trap: 'Advocacy (Meinung der anderen ändern) ≠ Bridging (eigene Praxis ändern)! Und falsch sind sowohl Mis- als auch Disinformation – der Unterschied liegt allein in der ABSICHT!',
        formula: 'Latent → Active → Intense → Crisis   |   Schuld hoch → Apologize + Compensate + Correct',
        example: 'Ein Produkt hat Kunden verletzt (Unternehmen schuld) → Keine Buffering/Denial-Strategie! Sofort Verantwortung übernehmen, entschuldigen, Rückruf/Entschädigung & Prozesskorrektur.'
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
          explanation: 'Beide sind falsch/irreführend – der Unterschied liegt ausschließlich in der Absicht (intent)!'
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
          explanation: 'Advocacy versucht die Meinung anderer per Kampagne/Lobbying zu ändern. Bridging passt das eigene Verhalten an!'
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
          explanation: 'Trolls = aus Bosheit/Dogma (kein Profit); Profiteers = finanzieller Gewinn; Foreign flags = state-backed groups!'
        }
      ]
    },
    {
      id: 'cc-4',
      title: 'AI in CC, CSR, ESG & Greenhushing',
      subtitle: 'Kap. 7–8: Davenport & Mittal, 5 CSR-Ansätze & 85 % vs. 16 %',
      duration: '8 Min',
      xp: 65,
      profPdf: { path: '03_Corporate Communications/01_Vorlesung/Skript Corporate Communications WS 2627.pdf', page: 51, label: 'Prof. Wörz Skript (S. 51–60)' },
      originalVideo: { subjectKey: 'cc', startSec: 1539, label: 'Kapitel-Video S. 7 (25:39)' },
      scenes: [
        {
          badge: 'Kapitel 7: CC & AI',
          title: '4 Opportunities vs. 4 Challenges',
          bullets: [
            'Opportunities (GPT-3): Automated creation · Improved quality · More variety · PERSONALIZED CONTENT (wichtigste!)',
            'Challenges: Deepfakes billiger/häufiger · Content Ownership & IP ungelöst · Ethik & Haftung · Mensch wird Prompter/Editor',
            'Querverbindung IUF (Harari): Hyper-Personalisierung gefährdet Integrated Communication & gemeinsame Fiktionen!'
          ],
          highlight: 'Davenport & Mittal (HBR): Generative AI upends content creation!',
          caption: 'Die Harari-Brücke aus der Gruppenarbeit (S. 53) bringt in einer Diskussionsfrage fette Extrapunkte!'
        },
        {
          badge: 'Kapitel 8: CSR & ESG',
          title: 'Carroll & 5 CSR Approaches (Cornelissen)',
          bullets: [
            'Carroll (1991): Economic, Legal, Ethical, Philanthropic responsibilities simultaneously',
            'Nur CC-Team: Defensive · Charitable · Promotional (= GREENWASHING!)',
            'Ganze Organisation: Strategic (Management Systems) · Transformational / CSR 2.0 (Business Models, inkl. future generations)'
          ],
          highlight: 'ESG (Investoren-Sicht!): Environment · Social · Governance → messbare Ratings!',
          caption: 'CSR = unternehmerische Verantwortung · ESG = messbare Bewertungskriterien für Investoren.'
        },
        {
          badge: 'Top-Trend 2025/26!',
          title: 'Greenhushing statt Greenwashing',
          bullets: [
            'Hawkins & Cooper (HBR 2025): Von 85 % der Firmen, die ESG halten/ausbauen, kommunizieren es nur 16 % öffentlich!',
            'Greenhushing = mehr tun als sagen (strategisches Schweigen gegen politischen Backlash)',
            'Winston (HBR): Megatrends bleiben → Coca-Cola CEO: „Stop saying ESG, keep the strategy“'
          ],
          highlight: 'Kritik (Kap. 3-Brücke): Greenhushing verstößt gegen Transparenz & verschenkt Reputation!',
          caption: 'Greenwashing = mehr sagen als tun · Greenhushing = mehr tun als sagen!'
        }
      ],
      summary: {
        tldr: 'KI bringt personalisierte Inhalte, aber auch Deepfakes, IP- und Ethikfragen. Bei CSR laufen Defensive/Charitable/Promotional (Greenwashing) nur im CC-Team; erst Strategic und Transformational prägen das ganze Unternehmen. Greenhushing (85 % tun es, nur 16 % sagen es) vermeidet politischen Gegenwind, opfert aber Transparenz.',
        merke: 'Promotional CSR = Greenwashing · Strategic/Transformational = spread across organization · Greenhushing = 85 % vs. 16 % (Hawkins & Cooper 2025).',
        trap: 'Greenwashing ≠ Greenhushing! Und ESG nicht mit CSR gleichsetzen (ESG = messbare Kriterien aus Investorensicht).',
        formula: 'Carroll CSR = Economic + Legal + Ethical + Philanthropic',
        example: 'Eine Firma investiert stark in grüne Energie, streicht aber das Wort „ESG“ aus allen Pressemitteilungen → Greenhushing (wie Coca-Cola CEO Quincey).'
      },
      exercises: [
        {
          id: 'cc-4-q1',
          type: 'mc',
          question: 'In Cornelissen’s five CSR approaches, which one is equated with „greenwashing“ and run mainly by PR/event managers?',
          options: [
            'Defensive approach',
            'Promotional approach',
            'Strategic approach',
            'Transformational approach (CSR 2.0)'
          ],
          answer: 1,
          explanation: 'Promotional = PR-Kampagnen/Events durch CC (= Greenwashing). Erst Strategic und Transformational sind in der gesamten Organisation verankert.'
        },
        {
          id: 'cc-4-q2',
          type: 'mc',
          question: 'What does „greenhushing“ mean according to Hawkins & Cooper (HBR 2025)?',
          options: [
            'Exaggerating sustainability achievements in flashy ads',
            'Abandoning all sustainability programs immediately',
            'Strategically staying silent about ongoing sustainability/ESG initiatives to avoid political or activist backlash (85 % maintain, only 16 % reaffirm)',
            'Using AI to generate ESG reports automatically'
          ],
          answer: 2,
          explanation: 'Greenhushing = mehr tun als sagen (strategisches Schweigen) – senkt kurzfristig politisches Risiko, verstößt aber gegen Transparenz.'
        },
        {
          id: 'cc-4-q3',
          type: 'tf',
          question: 'True or False: „In the strategic and transformational CSR approaches, responsibility remains solely inside the corporate communications department.“',
          answer: false,
          explanation: 'False! Nur die ersten drei (Defensive, Charitable, Promotional) laufen im CC-Team; Strategic & Transformational sind „spread across the organization“.'
        }
      ]
    },
    {
      id: 'cc-5',
      title: 'Employee Communication & Intercultural CC',
      subtitle: 'Kap. 9–10: 5 Ziele, Kanalvielfalt & Culture A ↔ Culture B',
      duration: '6 Min',
      xp: 55,
      profPdf: { path: '03_Corporate Communications/01_Vorlesung/Skript Corporate Communications WS 2627.pdf', page: 62, label: 'Prof. Wörz Skript (S. 62–68)' },
      originalVideo: { subjectKey: 'cc', startSec: 1905, label: 'Kapitel-Video S. 9 (31:45)' },
      scenes: [
        {
          badge: 'Kapitel 9',
          title: 'Employee Communication: 5 Ziele & Anforderungen',
          bullets: [
            'Mitarbeitende = crucial stakeholders & stärkste brand/culture ADVOCATES!',
            '5 Goals: Driving motivation · Creating emotions · Getting feedback · Creating awareness · Building knowledge',
            'Requirements: Battle for attention (attraktiv!) · safe & easy channels · multi-directional (top-down, bottom-up, horizontal, criss-cross) · location-independent'
          ],
          highlight: 'Goldene Regel: NO UNIVERSAL SOLUTION – Kanäle an die Diversität der Belegschaft anpassen!',
          caption: 'Beispiel Werk vs. Büro: Produktionsmitarbeiter ohne PC-Platz brauchen andere Kanäle (App/Schwarzes Brett/Team-Meetings) als Büro-Teams!'
        },
        {
          badge: 'Kapitel 10',
          title: 'Cultures and Communication',
          bullets: [
            'Gleiches Modell wie Kap. 2, aber Fields of Experience = CULTURE A (Source) & CULTURE B (Receiver)!',
            'Je kleiner die Überlappung, desto größer Noise & Missverständnisse',
            'Wichtig (S. 68): Kultur ist NICHT nur nationale Kultur – auch Unternehmens-, Abteilungs-, Berufs- & Generationenkultur!'
          ],
          highlight: 'Kanäle müssen in BEIDEN Kulturen verfügbar sein, sonst fließt keine Info!',
          caption: 'Exam sentence: „Culture is not only national culture, but also corporate, professional, or generational culture.“'
        }
      ],
      summary: {
        tldr: 'Mitarbeitende sind entscheidende Markenbotschafter; interne Kommunikation braucht attraktive, sichere, multidirektionale Kanäle ohne Patentrezept (no universal solution). Interkulturelle Kommunikation ersetzt im Basismodell die Erfahrungsfelder durch Culture A und B – weit über Nationalkultur hinaus.',
        merke: '5 Employee-Goals: Motivation, Emotions, Feedback, Awareness, Knowledge. Kultur = national + corporate + professional + generational!',
        trap: 'Bei Lösungen für Employee Communication niemals EIN Tool (z. B. nur Intranet) für alle empfehlen – alte & neue Kanäle nach Zielgruppenprofil kombinieren!',
        formula: 'Culture A (Encode) → Shared Channel → Culture B (Decode)',
        example: 'Produktion ohne Firmen-E-Mail vs. Homeoffice-Büro: Multichannel-Mix aus Mitarbeiter-App, Team-Briefings & Intranet statt „one-size-fits-all“.'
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
          explanation: 'No universal solution! Kanäle müssen zum Profil der diversen Mitarbeitenden passen, traditionelle Kanäle nicht vergessen, multi-directional kommunizieren.'
        },
        {
          id: 'cc-5-q2',
          type: 'tf',
          question: 'True or False (Ch. 10): „In Corporate Communications, intercultural communication refers exclusively to communication between different national cultures.“',
          answer: false,
          explanation: 'False! Folie S. 68 betont ausdrücklich: Kultur umfasst auch Unternehmens-, Abteilungs-, Berufs- und Generationenkulturen!'
        },
        {
          id: 'cc-5-q3',
          type: 'case',
          question: 'Exam Practice (English, 60-Min-Style): Explain in 3–4 English sentences why a factory with both Gen-Z office employees and shift workers without corporate emails faces communication challenges, linking Ch. 9 and Ch. 10.',
          promptHint: 'Verknüpfe „no universal solution / channel fit“ (Kap. 9) + „different cultures = generational/professional, small overlap“ (Kap. 10).',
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

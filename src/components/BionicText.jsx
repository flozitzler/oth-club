import React from 'react';

// Smart Exam Key-Term Highlighter ("Fokus-Marker"):
// Instead of half-bolding every word, highlights ONLY high-signal exam terms,
// formulas, numbers, warnings, models, and quoted phrases for effortless scanning.

const KEY_TERM_REGEX = new RegExp(
  [
    // Quoted phrases „…“ or "…"
    '„[^“]{2,60}“',
    '"[^"]{2,60}"',
    // Numbers with units, %, €, dates, ratios, variables (e.g. 0,35 %, 500 Mrd. €, 24.03.2025, 1,0)
    '\\b\\d+(?:[.,]\\d+)?\\s*(?:%|Mrd\\.?|Mio\\.?|MEUR|EUR|€|BP|Min\\.?|Jahre?n?|Monate?n?|Stück|SP|P\\.)?',
    // Key economic / BWL / PM acronyms & short formulas
    '\\b(?:IS-LM|AS-AD|IS|LM|AD|AS|SGK|EGK|GK|PK|ÜR|ZBG|EZB|HRS|SRF|EF|HVPI|BIP|AL|M1|M2|M3|DSO|LIFE|ROI|ROCE|CAPM|WACC|EVA|DCF|NOPAT|EBIT|EBT|DCGK|IDW|PS\\s*980|HinSchG|CSRD|CSDDD|EmpCo|DEI|KKV|SGE|PESTEL|VRIO|SWOT|RBV|PRM|VUCA|PO|SM|DoD|AC|WIP|SAFe|SCQA|BCG|NPS|ADKAR|OKR|MTA|DoI|EVM|BAC|EV|PV|AC|CV|SV|CPI|SPI|EAC|ETC|PMO|NPV|POV|HMW|DVFR|ISO\\s*2150[02]|DIN\\s*6990[01]|PMBOK|PRINCE2|ICB\\s*4\\.0|PMP|CAPM|PSM\\s*I|CC|PR|CSR|ESG|GKV|UKV|HKU|HK|DB\\s*I{1,3}|DB\\s*IV|DB\\s*V|PUG|PÜ|AfA|EK|FK|CF|TOPSIM)\\b',
    // Warning & high-signal words (German & English)
    '\\b(?:NICHT|FALSCH|RICHTIG|TRUE|FALSE|IMMER|NIEMALS|NUR|KEIN(?:E|EN|ER)?|OHNE|PLUS|MINUS|VERZUG|ABGESETZTE|PRODUZIERTE|PROACTIVE|REACTIVE|DELIBERATE|IMMEDIATE|SENIOR|kurzfristig|langfristig|teilweise|überraschend|senkrecht|waagerecht|paritätisch|formal|informell|emergent(?:e|en)?|sequentiell|verursachungsgerecht|abbaubar)\\b',
    // Core exam models, theorists & concepts across all 5 subjects
    '\\b(?:Marktversagen|Staatsversagen|Pigou-Steuer|Pigou|Coase-Theorem|Coase|Allokationspolitik|Trittbrettfahrer|Moral\\s+Hazard|Adverse\\s+Selektion|Phillips-Kurve|Reallohn|Nominallohn|Stagflation|Neoklassik|Keynesianismus|Keynes|Saysches?\\s+Theorem|Multiplikator|Haavelmo(?:-Theorem)?|Crowding\\s+Out|Liquiditätsfalle|Investitionsfalle|Transaktionskasse|Spekulationskasse|Neutralität\\s+des\\s+Geldes|Time-Lags?|Erkennungs-|Handlungs-|Wirkungs-Lag|Schuldenbremse|Geldschöpfung|Mengentender|Zinstender|Repartierung|Zinskorridor|Spitzenrefinanzierungsfazilität|Einlagefazilität|Mindestreserve|Erhaltungssubventionen|Kotter|Mintzberg|Chandler|Bleicher|St\\.\\s*Galler|Legitimität|Effektivität|Effizienz|horizontale\\s+Integration|vertikale\\s+Integration|Fiedler|Oktant(?:en)?|LPC(?:-Skala)?|Hersey|Blanchard|Jagged\\s+Frontier|EU\\s+AI\\s+Act|DuPont|Rappaport|Shareholder\\s+Value|Restwert|dualistisch(?:e|en|es)?|monistisch(?:e|en|es)?|Mitbestimmung|Comply\\s+or\\s+Explain|Schein|Artefakte|Basisannahmen|Dunbar|Harari|Fiktionen|Steers|Osland|Keiretsu|Codetermination|Einlinie(?:nsystem)?|Mehrlinie(?:nsystem)?|Matrixorganisation|divisional(?:e|en)?|Investment\\s+Center|Profit\\s+Center|Similarity-Attraction|Byrne|Porter|Five\\s+Forces|Ansoff|Stacey\\s+Matrix|Anarchy|Gemino|Hybrid|Agile\\s+Tree|Growth\\s+Mindset|Psychological\\s+Safety|Simplicity|Scrum|Product\\s+Owner|Developers|Scrum\\s+Master|Sprint\\s+Goal|Product\\s+Goal|Definition\\s+of\\s+Done|Acceptance\\s+Criteria|Velocity|Burndown|Kanban|Scrumban|Planning\\s+Buckets|Lewin|Barrier\\s+Point|Earned\\s+Value|Milestone\\s+Trend\\s+Analysis|Design\\s+Thinking|Abduktion|Abductive|de-facto|de-jure|Cornelissen|Corporate\\s+Identity|Corporate\\s+Image|Corporate\\s+Reputation|Monolithic|Endorsed|Branded|Crowd-Casting|Broadcasting|Salience\\s+Model|Definitive|Dependent|Dangerous|Dominant|Buffering|Bridging|Advocacy|Thought\\s+Leadership|Agenda\\s+Setting|Framing|Issues?\\s+Management|Crisis\\s+Management|Misinformation|Disinformation|Trolls|Profiteers|Foreign\\s+Flags|Greenwashing|Greenhushing|Employee\\s+Communication|Intercultural|Aktivtausch|Passivtausch|Bilanzverlängerung|Bilanzverkürzung|Auszahlung|Aufwand|Betriebsergebnis|Bestandserhöhung|Bestandsminderung|Bestandsveränderung|Herstellkosten|Selbstkosten|Durchschnittssatz|Deckungsbeitrag(?:srechnung)?|Großabnehmer|Break-Even|Preisuntergrenze|Engpass|Free\\s+Cash-Flow|Cash-Flow|Abschreibungen|Pensionsrückstellungen|Forderungen|Vorräte|Belbin|Teamrollen|zulässige\\s+Schwächen)\\b',
  ].join('|'),
  'g'
);

export default function BionicText({ text, enabled = false, className = '' }) {
  if (!text) return null;
  if (!enabled) return <span className={className}>{text}</span>;

  const str = String(text);
  const parts = [];
  let lastIdx = 0;
  let match;
  KEY_TERM_REGEX.lastIndex = 0;

  while ((match = KEY_TERM_REGEX.exec(str)) !== null) {
    if (match.index > lastIdx) {
      parts.push(<React.Fragment key={`t-${lastIdx}`}>{str.slice(lastIdx, match.index)}</React.Fragment>);
    }
    const token = match[0];
    parts.push(
      <strong
        key={`m-${match.index}`}
        className="font-extrabold text-amber-200 bg-amber-500/15 px-1 py-0.5 rounded"
      >
        {token}
      </strong>
    );
    lastIdx = match.index + token.length;
  }
  if (lastIdx < str.length) {
    parts.push(<React.Fragment key={`t-${lastIdx}`}>{str.slice(lastIdx)}</React.Fragment>);
  }

  return <span className={className}>{parts}</span>;
}

import React from 'react';
import GlossaryText from './GlossaryText';

// Smart Exam Key-Term Highlighter ("Fokus-Marker") + Permanent Inline Abbreviation Tooltips!
// Even when Fokus-Marker is OFF, every exam abbreviation (IS-LM, NOPAT, WACC, CPI, HKU, AfA, ...)
// stays interactive (hover/tap explains full name, plain-German meaning & practical use).

const KEY_TERM_REGEX = new RegExp(
  [
    '„[^“]{2,60}“',
    '"[^"]{2,60}"',
    '\\b\\d+(?:[.,]\\d+)?\\s*(?:%|Mrd\\.?|Mio\\.?|MEUR|EUR|€|BP|Min\\.?|Jahre?n?|Monate?n?|Stück|SP|P\\.)?',
    '\\b(?:IS-LM|AS-AD|IS|LM|AD|AS|SGK|EGK|GK|PK|ÜR|ZBG|EZB|HRS|SRF|EF|HVPI|BIP|AL|M1|M2|M3|DSO|LIFE|ROI|ROCE|CAPM|WACC|EVA|DCF|NOPAT|EBIT|EBT|DCGK|IDW|PS\\s*980|HinSchG|CSRD|CSDDD|EmpCo|DEI|KKV|SGE|PESTEL|VRIO|SWOT|RBV|PRM|VUCA|PO|SM|DoD|AC|WIP|SAFe|SCQA|BCG|NPS|ADKAR|OKR|MTA|DoI|EVM|BAC|EV|PV|CV|SV|CPI|SPI|EAC|ETC|PMO|NPV|POV|HMW|DVFR|ISO\\s*2150[02]|DIN\\s*6990[01]|PMBOK|PRINCE2|ICB\\s*4\\.0|PMP|PSM\\s*I|CC|PR|CSR|ESG|GKV|UKV|HKU|HK|DB\\s*I{1,3}|DB\\s*IV|DB\\s*V|PUG|PÜ|AfA|EK|FK|CF|KFR|FCF|RBW|TOPSIM)\\b',
    '\\b(?:NICHT|FALSCH|RICHTIG|TRUE|FALSE|IMMER|NIEMALS|NUR|KEIN(?:E|EN|ER)?|OHNE|PLUS|MINUS|VERZUG|ABGESETZTE|PRODUZIERTE|PROACTIVE|REACTIVE|DELIBERATE|IMMEDIATE|SENIOR|kurzfristig|langfristig|teilweise|überraschend|senkrecht|waagerecht|paritätisch|formal|informell|emergent(?:e|en)?|sequentiell|verursachungsgerecht|abbaubar)\\b',
    '\\b(?:Marktversagen|Staatsversagen|Pigou-Steuer|Pigou|Coase-Theorem|Coase|Allokationspolitik|Trittbrettfahrer|Moral\\s+Hazard|Adverse\\s+Selektion|Phillips-Kurve|Reallohn|Nominallohn|Stagflation|Neoklassik|Keynesianismus|Keynes|Saysches?\\s+Theorem|Multiplikator|Haavelmo(?:-Theorem)?|Crowding\\s+Out|Liquiditätsfalle|Investitionsfalle|Transaktionskasse|Spekulationskasse|Neutralität\\s+des\\s+Geldes|Time-Lags?|Erkennungs-|Handlungs-|Wirkungs-Lag|Schuldenbremse|Geldschöpfung|Mengentender|Zinstender|Repartierung|Zinskorridor|Spitzenrefinanzierungsfazilität|Einlagefazilität|Mindestreserve|Erhaltungssubventionen|Kotter|Mintzberg|Chandler|Bleicher|St\\.\\s*Galler|Legitimität|Effektivität|Effizienz|horizontale\\s+Integration|vertikale\\s+Integration|Fiedler|Oktant(?:en)?|LPC(?:-Skala)?|Hersey|Blanchard|Jagged\\s+Frontier|EU\\s+AI\\s+Act|DuPont|Rappaport|Shareholder\\s+Value|Restwert|dualistisch(?:e|en|es)?|monistisch(?:e|en|es)?|Mitbestimmung|Comply\\s+or\\s+Explain|Schein|Artefakte|Basisannahmen|Dunbar|Harari|Fiktionen|Steers|Osland|Keiretsu|Codetermination|Einlinie(?:nsystem)?|Mehrlinie(?:nsystem)?|Matrixorganisation|divisional(?:e|en)?|Investment\\s+Center|Profit\\s+Center|Similarity-Attraction|Byrne|Porter|Five\\s+Forces|Ansoff|Stacey\\s+Matrix|Anarchy|Gemino|Hybrid|Agile\\s+Tree|Growth\\s+Mindset|Psychological\\s+Safety|Simplicity|Scrum|Product\\s+Owner|Developers|Scrum\\s+Master|Sprint\\s+Goal|Product\\s+Goal|Definition\\s+of\\s+Done|Acceptance\\s+Criteria|Velocity|Burndown|Kanban|Scrumban|Planning\\s+Buckets|Lewin|Barrier\\s+Point|Earned\\s+Value|Milestone\\s+Trend\\s+Analysis|Design\\s+Thinking|Abduktion|Abductive|de-facto|de-jure|Cornelissen|Corporate\\s+Identity|Corporate\\s+Image|Corporate\\s+Reputation|Monolithic|Endorsed|Branded|Crowd-Casting|Broadcasting|Salience\\s+Model|Definitive|Dependent|Dangerous|Dominant|Buffering|Bridging|Advocacy|Thought\\s+Leadership|Agenda\\s+Setting|Framing|Issues?\\s+Management|Crisis\\s+Management|Misinformation|Disinformation|Trolls|Profiteers|Foreign\\s+Flags|Greenwashing|Greenhushing|Employee\\s+Communication|Intercultural|Aktivtausch|Passivtausch|Bilanzverlängerung|Bilanzverkürzung|Auszahlung|Aufwand|Betriebsergebnis|Bestandserhöhung|Bestandsminderung|Bestandsveränderung|Herstellkosten|Selbstkosten|Durchschnittssatz|Deckungsbeitrag(?:srechnung)?|Großabnehmer|Break-Even|Preisuntergrenze|Engpass|Free\\s+Cash-Flow|Cash-Flow|Abschreibungen|Pensionsrückstellungen|Forderungen|Vorräte|Belbin|Teamrollen|zulässige\\s+Schwächen)\\b',
  ].join('|'),
  'g'
);

export default function BionicText({ text, enabled = false, subjectShort = '', className = '' }) {
  if (!text) return null;
  if (!enabled) {
    return <GlossaryText text={text} subjectShort={subjectShort} className={className} />;
  }

  const str = String(text);
  const parts = [];
  let lastIdx = 0;
  let match;
  KEY_TERM_REGEX.lastIndex = 0;

  while ((match = KEY_TERM_REGEX.exec(str)) !== null) {
    if (match.index > lastIdx) {
      parts.push(
        <GlossaryText
          key={`t-${lastIdx}`}
          text={str.slice(lastIdx, match.index)}
          subjectShort={subjectShort}
        />
      );
    }
    const token = match[0];
    parts.push(
      <strong
        key={`m-${match.index}`}
        className="font-semibold text-[#ffd60a] bg-[#ff9f0a]/15 px-1 py-0.5 rounded"
      >
        <GlossaryText text={token} subjectShort={subjectShort} />
      </strong>
    );
    lastIdx = match.index + token.length;
  }
  if (lastIdx < str.length) {
    parts.push(
      <GlossaryText key={`t-${lastIdx}`} text={str.slice(lastIdx)} subjectShort={subjectShort} />
    );
  }

  return <span className={className}>{parts}</span>;
}

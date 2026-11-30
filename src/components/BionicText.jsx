import React from 'react';

// Bionic Reading component: bolds the fixation prefix of each word so ADHD eyes anchor effortlessly
export default function BionicText({ text, enabled = false, className = '' }) {
  if (!text) return null;
  if (!enabled) return <span className={className}>{text}</span>;

  const tokens = String(text).split(/(\s+)/);
  return (
    <span className={className}>
      {tokens.map((tok, i) => {
        if (/^\s+$/.test(tok) || tok.length <= 2) return tok;
        const cut = tok.length <= 4 ? 2 : Math.ceil(tok.length * 0.46);
        return (
          <React.Fragment key={i}>
            <strong className="font-extrabold text-white">{tok.slice(0, cut)}</strong>
            <span className="text-slate-300/90">{tok.slice(cut)}</span>
          </React.Fragment>
        );
      })}
    </span>
  );
}

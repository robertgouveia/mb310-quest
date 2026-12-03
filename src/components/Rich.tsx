import type { ReactNode } from 'react';

/** Renders plain text: blank line = paragraph, "- " lines = bullets, **bold** supported. */
export function Rich({ text }: { text: string }) {
  const blocks = text.trim().split(/\n\s*\n/);
  return (
    <>
      {blocks.map((b, i) => {
        const lines = b.split('\n');
        if (lines.every(l => l.trim().startsWith('- ')))
          return <ul key={i}>{lines.map((l, j) => <li key={j}>{inline(l.trim().slice(2))}</li>)}</ul>;
        const firstBullet = lines.findIndex(l => l.trim().startsWith('- '));
        if (firstBullet > 0)
          return <div key={i}><p>{inline(lines.slice(0, firstBullet).join(' '))}</p>
            <ul>{lines.slice(firstBullet).map((l, j) => <li key={j}>{inline(l.trim().replace(/^- /, ''))}</li>)}</ul></div>;
        return <p key={i}>{inline(lines.join(' '))}</p>;
      })}
    </>
  );
}

function inline(s: string): ReactNode[] {
  return s.split(/(\*\*[^*]+\*\*)/g).map((part, i) =>
    part.startsWith('**') && part.endsWith('**') ? <b key={i}>{part.slice(2, -2)}</b> : part);
}

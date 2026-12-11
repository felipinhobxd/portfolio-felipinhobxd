import { useEffect, useState } from 'react';

export function Typewriter({ words }: { words: string[] }) {
  const [index, setIndex] = useState(0);
  const [text, setText] = useState('');
  const [deleting, setDeleting] = useState(false);

  const reduced = typeof window.matchMedia === 'function'
    && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  useEffect(() => {
    if (reduced) return;
    const word = words[index % words.length];
    const finishedWord = !deleting && text === word;
    const finishedDeleting = deleting && text === '';

    const delay = finishedWord ? 1700 : finishedDeleting ? 320 : deleting ? 38 : 68;

    const timer = window.setTimeout(() => {
      if (finishedWord) {
        setDeleting(true);
      } else if (finishedDeleting) {
        setDeleting(false);
        setIndex((current) => (current + 1) % words.length);
      } else {
        setText(word.slice(0, text.length + (deleting ? -1 : 1)));
      }
    }, delay);

    return () => window.clearTimeout(timer);
  }, [deleting, index, reduced, text, words]);

  return (
    <span className="typewriter">
      <span className="typewriter__text">{reduced ? words[0] : text}</span>
      <span className="typewriter__caret" aria-hidden="true" />
    </span>
  );
}

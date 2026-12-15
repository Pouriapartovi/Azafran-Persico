import { Fragment } from "react";

// Copy can mark a few words: *word* turns saffron red, ~word~ turns pomegranate pink.
export function Accent({ text }: { text: string }) {
  const parts = text.split(/(\*[^*]+\*|~[^~]+~)/);
  return (
    <>
      {parts.map((p, i) =>
        p.startsWith("*") && p.endsWith("*") && p.length > 2 ? (
          <span key={i} className="text-accent">{p.slice(1, -1)}</span>
        ) : p.startsWith("~") && p.endsWith("~") && p.length > 2 ? (
          <span key={i} className="text-rose">{p.slice(1, -1)}</span>
        ) : (
          <Fragment key={i}>{p}</Fragment>
        )
      )}
    </>
  );
}

// The same text without the marks, for titles, alt text and metadata.
export const plain = (text: string) => text.replace(/[*~]/g, "");

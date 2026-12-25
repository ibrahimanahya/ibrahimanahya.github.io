/**
 * Syntax colours for the short Java and JavaScript excerpts. A small tokenizer instead of a library:
 * the excerpts use only keywords, strings, numbers, calls and punctuation. The text is unchanged.
 */
const TOKEN =
  /(?<string>"[^"\n]*"|'[^'\n]*')|(?<keyword>\b(?:var|let|const|function|return|new|public|private|protected|static|final|void|class|if|else)\b)|(?<number>\b\d+\b)|(?<function>\b[A-Za-z_]\w*(?=\())|(?<punctuation>[{}()[\];,.=])/g;

export function Code({ source }: { source: string }) {
  const parts: (string | JSX.Element)[] = [];
  let at = 0;
  for (const m of source.matchAll(TOKEN)) {
    if (m.index > at) parts.push(source.slice(at, m.index));
    const kind = Object.entries(m.groups!).find(([, v]) => v !== undefined)![0];
    parts.push(
      <span key={m.index} className={`tok-${kind}`}>
        {m[0]}
      </span>,
    );
    at = m.index + m[0].length;
  }
  parts.push(source.slice(at));
  return <code>{parts}</code>;
}

/** The intake as an email in the visitor's own mail program, for as long as the form has no endpoint. */
export function letter(to: string, subject: string, answers: [question: string, answer: string][]) {
  const text = answers.map(([q, a]) => [q, a.trim()]).filter(([, a]) => a).map(([q, a]) => `${q}\n${a}`).join('\n\n');
  // Half an emoji, cut off by a length limit, would make encodeURIComponent throw. Mail wants CRLF.
  const safe = (s: string) => encodeURIComponent(s.replace(/\p{Surrogate}/gu, '').replace(/\r?\n/g, '\r\n'));
  return { text, href: `mailto:${safe(to).replace('%40', '@')}?subject=${safe(subject.replace(/\s+/g, ' '))}&body=${safe(text)}` };
}

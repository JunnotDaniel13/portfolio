const hyphenatedWord = /(\b[\p{L}\p{N}]+(?:-[\p{L}\p{N}]+)+\b)/gu

// Every part is an element, never a loose text node: browser translators replace text nodes, and React
// crashes ("removeChild") when it later has to remove one, for example on a language switch.
export function NoBreakHyphen({ children }: { children: string }) {
  return <>{children.split(hyphenatedWord).filter(Boolean).map((part, index) => (
    <span className={part.length <= 14 && part.includes('-') ? 'nb' : undefined} key={index}>{part}</span>
  ))}</>
}

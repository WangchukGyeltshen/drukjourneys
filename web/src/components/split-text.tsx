/**
 * Renders a short phrase one word at a time, each word sliding up from behind
 * its own line. Plain CSS, so it needs no JavaScript. The words stay normal
 * text in normal order, so screen readers read the phrase as usual.
 */
export function SplitText({ text, stepMs = 90 }: { text: string; stepMs?: number }) {
  const words = text.split(' ')
  return (
    <>
      {words.map((word, index) => (
        <span key={`${word}-${index}`}>
          <span className="split-mask">
            <span className="split-word" style={{ animationDelay: `${index * stepMs}ms` }}>
              {word}
            </span>
          </span>
          {index < words.length - 1 ? ' ' : null}
        </span>
      ))}
    </>
  )
}

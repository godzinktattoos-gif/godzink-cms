/** AEO blocks: the direct answer (marked speakable in JSON-LD) and key takeaways. */
export function AnswerBox({summary, takeaways, label = 'In short'}: {summary?: string | null; takeaways?: string[] | null; label?: string}) {
  if (!summary && !takeaways?.length) return null
  return (
    <section className="answer" aria-label={label}>
      <div className="container narrow">
        <div className="answer__box">
          <p className="eyebrow">{label}</p>
          {summary && <p data-speakable>{summary}</p>}
          {takeaways?.length ? (
            <ul>
              {takeaways.map((t, i) => (
                <li key={i}>{t}</li>
              ))}
            </ul>
          ) : null}
        </div>
      </div>
    </section>
  )
}

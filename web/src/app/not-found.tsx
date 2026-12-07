import Link from 'next/link'

export default function NotFound() {
  return (
    <section className="section">
      <div className="container narrow empty">
        <p className="eyebrow">404</p>
        <h1>This page has faded away</h1>
        <p>The page you’re looking for doesn’t exist or has moved.</p>
        <div className="actions actions--center">
          <Link className="btn btn--primary" href="/">
            Back to home
          </Link>
          <Link className="btn btn--ghost" href="/find-your-style/">
            Find your style
          </Link>
        </div>
      </div>
    </section>
  )
}

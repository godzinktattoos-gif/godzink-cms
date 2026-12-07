import Link from 'next/link'
import {imgSrc, whatsappHref} from '@/lib/site'
import type {Settings} from '@/lib/types'
import {Button, SmartLink} from './ui'

export function Header({settings}: {settings: Settings}) {
  const logo = settings.logoLight || settings.logo
  return (
    <header className="site-header">
      <div className="container site-header__inner">
        <Link href="/" className="brand" aria-label={`${settings.siteName} – home`}>
          {logo?.url ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={imgSrc(logo, 320)} alt={logo.alt || settings.siteName || ''} width={160} height={48} />
          ) : (
            settings.siteName
          )}
        </Link>
        <nav aria-label="Main" className="main-nav">
          <ul>
            {settings.mainNav?.map((item, i) => (
              <li key={i}>
                <SmartLink link={item.link} />
              </li>
            ))}
          </ul>
        </nav>
        <div className="site-header__cta">
          <Button link={settings.headerCta} />
        </div>
        <details className="mobile-nav">
          <summary aria-label="Open menu">
            <span />
            <span />
            <span />
          </summary>
          <div className="mobile-nav__panel">
            <ul>
              {settings.mainNav?.map((item, i) => (
                <li key={i}>
                  <SmartLink link={item.link} />
                </li>
              ))}
            </ul>
            <Button link={settings.headerCta} />
          </div>
        </details>
      </div>
    </header>
  )
}

export function Footer({settings}: {settings: Settings}) {
  const a = settings.address
  const year = new Date().getFullYear()
  return (
    <footer className="site-footer">
      <div className="container site-footer__grid">
        <div>
          {settings.logoLight?.url && (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={imgSrc(settings.logoLight, 320)} alt={settings.logoLight.alt || ''} width={160} height={48} className="footer-logo" />
          )}
          <p className="muted">{settings.tagline}</p>
          <ul className="social">
            {settings.socialLinks?.map((s) => (
              <li key={s.url}>
                <a href={s.url} target="_blank" rel="noopener noreferrer me">
                  {s.platform}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <address className="nap">
          <h2 className="footer-title">Visit the studio</h2>
          {a && (
            <p>
              {a.streetAddress}
              <br />
              {a.addressLocality}, {a.addressRegion} {a.postalCode}
            </p>
          )}
          {settings.openingHoursText && <p>{settings.openingHoursText}</p>}
          {settings.phone && (
            <p>
              <a href={`tel:${settings.phone.replace(/\s/g, '')}`}>{settings.phone}</a>
            </p>
          )}
          {settings.email && (
            <p>
              <a href={`mailto:${settings.email}`}>{settings.email}</a>
            </p>
          )}
        </address>
        <nav aria-label="Footer">
          <h2 className="footer-title">Explore</h2>
          <ul className="footer-nav">
            {settings.footerNav?.map((item, i) => (
              <li key={i}>
                <SmartLink link={item.link} />
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="container site-footer__bottom">
        <p>{(settings.copyright || `© {year} ${settings.siteName}`).replace('{year}', String(year))}</p>
        {settings.footerText && <p className="muted">{settings.footerText}</p>}
      </div>
    </footer>
  )
}

export function WhatsAppButton({settings}: {settings: Settings}) {
  const href = whatsappHref(settings)
  if (!href) return null
  return (
    <a className="whatsapp-fab" href={href} target="_blank" rel="noopener noreferrer" aria-label="Chat with us on WhatsApp">
      <svg viewBox="0 0 32 32" width="28" height="28" aria-hidden="true">
        <path
          fill="currentColor"
          d="M16 3C9 3 3.3 8.6 3.3 15.6c0 2.2.6 4.4 1.7 6.3L3 29l7.3-1.9c1.8 1 3.8 1.5 5.8 1.5 7 0 12.7-5.7 12.7-12.6C28.8 8.6 23 3 16 3zm0 23.1c-1.9 0-3.7-.5-5.3-1.4l-.4-.2-4.3 1.1 1.2-4.2-.3-.4a10.4 10.4 0 0 1-1.6-5.5c0-5.8 4.8-10.5 10.7-10.5s10.6 4.7 10.6 10.5S21.9 26.1 16 26.1zm5.8-7.8c-.3-.2-1.9-.9-2.2-1-.3-.1-.5-.2-.7.2-.2.3-.8 1-1 1.2-.2.2-.4.2-.7.1-.3-.2-1.3-.5-2.5-1.6-.9-.8-1.6-1.9-1.7-2.2-.2-.3 0-.5.1-.7l.5-.6.3-.5c.1-.2 0-.4 0-.6l-1-2.4c-.3-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.2 1.1-1.2 2.8s1.2 3.2 1.4 3.5c.2.2 2.4 3.7 5.8 5.1 2.9 1.1 3.4.9 4 .8.6-.1 1.9-.8 2.2-1.5.3-.8.3-1.4.2-1.5-.1-.2-.3-.2-.6-.4z"
        />
      </svg>
    </a>
  )
}

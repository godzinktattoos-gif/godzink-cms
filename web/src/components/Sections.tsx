import Link from 'next/link'
import {pathFor} from '@cms/paths'
import type {Faq, ImageValue, Portfolio, PostCard as PostCardT, Section, Settings} from '@/lib/types'
import {whatsappHref} from '@/lib/site'
import {BookingForm} from './BookingForm'
import {PostCard} from './PostCard'
import {RichText} from './RichText'
import {Button, Img, SectionHead, SmartLink, YouTube} from './ui'

type Ctx = {settings: Settings; isHome: boolean; isFirst: boolean}

function Hero({s, ctx}: {s: Section; ctx: Ctx}) {
  const images = (s.backgroundImages || []).filter((i: {url?: string}) => i?.url)
  const offers = (s.offers || []).filter(Boolean)
  return (
    <section className={`hero${ctx.isHome ? ' hero--home' : ''}`}>
      <div className="hero__media" aria-hidden={images.length > 1 ? undefined : true}>
        {images.map((img: ImageValue, i: number) => (
          <div
            key={i}
            className={`hero__slide${images.length > 1 ? ' hero__slide--anim' : ''}`}
            style={images.length > 1 ? {animationDelay: `${i * 6}s`, animationDuration: `${images.length * 6}s`} : undefined}
          >
            <Img image={img} width={1920} priority={i === 0} />
          </div>
        ))}
      </div>
      <div className="container hero__content">
        {s.eyebrow && <p className="eyebrow">{s.eyebrow}</p>}
        {ctx.isFirst ? <h1 className="hero__title">{s.heading}</h1> : <h2 className="hero__title">{s.heading}</h2>}
        {s.subheading && <p className="hero__sub">{s.subheading}</p>}
        {(s.primaryCta || s.secondaryCta) && (
          <div className="actions">
            <Button link={s.primaryCta} />
            <Button link={s.secondaryCta} variant="ghost" />
          </div>
        )}
        {offers.length > 0 && (
          <div className="offers">
            {s.offersHeading && <p className="offers__title">{s.offersHeading}</p>}
            <div className="offers__list">
              {offers.map((o: Section) => (
                <div className="offer" key={o._id}>
                  <span className="offer__value">
                    {o.discountType === 'amount' ? `₹${o.discountValue}` : `${o.discountValue}%`}
                    <small> Off</small>
                  </span>
                  <span className="offer__label">{o.title}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  )
}

function TextImage({s}: {s: Section}) {
  const hasMedia = s.image?.url || s.videoUrl
  return (
    <section className="section" id={s.anchorId}>
      <div className={`container split${hasMedia ? '' : ' split--text'} ${s.mediaPosition === 'left' ? 'split--media-left' : ''}`}>
        <div className="split__text">
          <SectionHead eyebrow={s.eyebrow} heading={s.heading} />
          <RichText value={s.body} />
          {s.cta && (
            <div className="actions">
              <Button link={s.cta} />
            </div>
          )}
        </div>
        {hasMedia && <div className="split__media">{s.videoUrl ? <YouTube url={s.videoUrl} title={s.heading} /> : <Img image={s.image} width={1200} />}</div>}
      </div>
    </section>
  )
}

function Services({s}: {s: Section}) {
  return (
    <section className="section" id={s.anchorId}>
      <div className="container">
        <SectionHead eyebrow={s.eyebrow} heading={s.heading} intro={s.intro} center />
        <div className={`services services--${s.layout || 'alternating'}`}>
          {(s.services || []).map((sv: Section) => {
            const href = sv.hasLandingPage ? pathFor({_type: 'service', slug: sv.slug, serviceType: sv.serviceType}) : null
            return (
              <article className="service" key={sv._id} id={sv.slug}>
                {sv.image?.url && (
                  <div className="service__media">
                    <Img image={sv.image} width={900} />
                  </div>
                )}
                <div className="service__body">
                  <h3>{href ? <Link href={href}>{sv.title}</Link> : sv.title}</h3>
                  {sv.headline && <p className="service__headline">{sv.headline}</p>}
                  <p>{sv.shortDescription}</p>
                  {href && (
                    <Link href={href} className="text-link">
                      Explore {sv.title.toLowerCase()} →
                    </Link>
                  )}
                </div>
              </article>
            )
          })}
        </div>
        {s.cta && (
          <div className="actions actions--center">
            <Button link={s.cta} />
          </div>
        )}
      </div>
    </section>
  )
}

function Features({s}: {s: Section}) {
  return (
    <section className="section section--alt" id={s.anchorId}>
      <div className="container">
        <SectionHead eyebrow={s.eyebrow} heading={s.heading} intro={s.intro} center />
        <div className="features">
          {(s.items || []).map((f: Section, i: number) => (
            <div className="feature" key={i}>
              {f.icon?.url && <Img image={f.icon} width={128} className="feature__icon" />}
              <h3>{f.title}</h3>
              <p>{f.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function PortfolioTile({p}: {p: Portfolio}) {
  return (
    <figure className="tile">
      <Img image={p.image} width={800} />
      <figcaption>{p.title}</figcaption>
    </figure>
  )
}

function Gallery({s}: {s: Section}) {
  const items: Portfolio[] = s.items || []
  if (s.layout === 'vertical-marquee') {
    const cols = [0, 1, 2].map((c) => items.filter((_, i) => i % 3 === c))
    return (
      <section className="section section--tight" id={s.anchorId} aria-label={s.heading || 'Portfolio'}>
        <div className="container">
          <SectionHead eyebrow={s.eyebrow} heading={s.heading} intro={s.intro} center />
          <div className="marquee">
            {cols.map((col, c) => (
              <div className={`marquee__col${c === 1 ? ' marquee__col--up' : ''}`} key={c}>
                <div className="marquee__track">
                  {[...col, ...col].map((p, i) => (
                    <Img key={`${p._id}-${i}`} image={p.image} width={600} />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    )
  }
  return (
    <section className="section" id={s.anchorId}>
      <div className="container">
        <SectionHead eyebrow={s.eyebrow} heading={s.heading} intro={s.intro} center />
        <div className={`gallery gallery--${s.layout || 'grid'}`}>
          {items.map((p) => (
            <PortfolioTile key={p._id} p={p} />
          ))}
        </div>
        {s.cta && (
          <div className="actions actions--center">
            <Button link={s.cta} />
          </div>
        )}
      </div>
    </section>
  )
}

function Testimonials({s}: {s: Section}) {
  return (
    <section className="section section--image" id={s.anchorId}>
      {s.backgroundImage?.url && (
        <div className="section__bg" aria-hidden>
          <Img image={s.backgroundImage} width={1920} />
        </div>
      )}
      <div className="container">
        <SectionHead eyebrow={s.eyebrow} heading={s.heading} intro={s.intro} center />
        <div className="testimonials">
          {(s.items || []).map((t: Section) => (
            <figure className="testimonial" key={t._id}>
              {t.rating ? <p className="stars" aria-label={`${t.rating} out of 5 stars`}>{'★'.repeat(t.rating)}</p> : null}
              <blockquote>
                {String(t.quote)
                  .split(/\n+/)
                  .map((para: string, i: number) => (
                    <p key={i}>{para}</p>
                  ))}
              </blockquote>
              <figcaption>
                <strong>{t.name}</strong>
                {t.location && <span> · {t.location}</span>}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}

export function FaqList({faqs}: {faqs: Faq[]}) {
  return (
    <div className="faq">
      {faqs.map((f, i) => (
        <details key={f._id || i} open={i === 0}>
          <summary>{f.question}</summary>
          <p>{f.answer}</p>
        </details>
      ))}
    </div>
  )
}

function FaqSection({s}: {s: Section}) {
  return (
    <section className="section" id={s.anchorId}>
      <div className="container split split--faq">
        <SectionHead eyebrow={s.eyebrow} heading={s.heading} intro={s.intro} />
        <FaqList faqs={s.faqs || []} />
      </div>
    </section>
  )
}

function Cta({s}: {s: Section}) {
  return (
    <section className="cta-band" id={s.anchorId}>
      <div className="container cta-band__inner">
        <div>
          <h2>{s.heading}</h2>
          {s.text && <p>{s.text}</p>}
        </div>
        <div className="actions">
          <Button link={s.cta} />
          <Button link={s.secondaryCta} variant="ghost" />
        </div>
      </div>
    </section>
  )
}

function Artist({s}: {s: Section}) {
  const p = s.person
  return (
    <section className="section section--alt" id={s.anchorId}>
      <div className="container split split--media-left">
        <div className="split__media">{s.videoUrl ? <YouTube url={s.videoUrl} title={s.videoTitle || s.heading} /> : <Img image={p?.image} width={900} />}</div>
        <div className="split__text">
          <SectionHead eyebrow={s.eyebrow} heading={s.heading} />
          {s.intro && <p className="lead">{s.intro}</p>}
          {p?.quote && (
            <blockquote className="pull-quote">
              <p>“{p.quote}”</p>
              <cite>— {p.name}</cite>
            </blockquote>
          )}
          <div className="actions">
            {s.cta ? (
              <Button link={s.cta} />
            ) : (
              p?.slug && (
                <Link className="btn btn--ghost" href={pathFor({_type: 'person', slug: p.slug})}>
                  Meet {p.name?.split(' ')[0]}
                </Link>
              )
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

function Contact({s, ctx}: {s: Section; ctx: Ctx}) {
  const st = ctx.settings
  const a = st.address
  const mapQuery = encodeURIComponent([st.siteName, a?.streetAddress, a?.addressLocality, a?.addressRegion].filter(Boolean).join(', '))
  return (
    <section className="section" id={s.anchorId}>
      <div className="container">
        <SectionHead eyebrow={s.eyebrow} heading={s.heading} intro={s.intro} />
        <div className="contact">
          {s.showDetails !== false && (
            <ul className="contact__details">
              {st.phone && (
                <li>
                  <span className="label">Call</span>
                  <a href={`tel:${st.phone.replace(/\s/g, '')}`}>{st.phone}</a>
                </li>
              )}
              {st.whatsappNumber && (
                <li>
                  <span className="label">WhatsApp</span>
                  <a href={whatsappHref(st)} target="_blank" rel="noopener noreferrer">
                    Chat with us
                  </a>
                </li>
              )}
              {st.email && (
                <li>
                  <span className="label">Email</span>
                  <a href={`mailto:${st.email}`}>{st.email}</a>
                </li>
              )}
              {a && (
                <li>
                  <span className="label">Studio</span>
                  <span>
                    {a.streetAddress}, {a.addressLocality}, {a.addressRegion} {a.postalCode}
                  </span>
                </li>
              )}
              {st.openingHoursText && (
                <li>
                  <span className="label">Hours</span>
                  <span>{st.openingHoursText}</span>
                </li>
              )}
            </ul>
          )}
          {s.showForm !== false && <BookingForm whatsappNumber={st.whatsappNumber} heading={s.formHeading} />}
        </div>
        {s.showMap !== false && (
          <div className="map">
            <iframe title={`Map to ${st.siteName}`} src={`https://www.google.com/maps?q=${mapQuery}&output=embed`} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
          </div>
        )}
      </div>
    </section>
  )
}

function Video({s}: {s: Section}) {
  return (
    <section className="section" id={s.anchorId}>
      <div className="container narrow">
        <SectionHead eyebrow={s.eyebrow} heading={s.heading} intro={s.intro} center />
        <YouTube url={s.url} title={s.videoTitle} />
        {s.transcript && (
          <details className="transcript">
            <summary>Video transcript</summary>
            <p>{s.transcript}</p>
          </details>
        )}
      </div>
    </section>
  )
}

function Posts({s}: {s: Section}) {
  const posts: PostCardT[] = s.posts || []
  if (!posts.length) return null
  return (
    <section className="section" id={s.anchorId}>
      <div className="container">
        <SectionHead eyebrow={s.eyebrow} heading={s.heading} intro={s.intro} center />
        <div className="post-grid">
          {posts.map((p) => (
            <PostCard key={p._id} post={p} />
          ))}
        </div>
        {s.cta && (
          <div className="actions actions--center">
            <Button link={s.cta} />
          </div>
        )}
      </div>
    </section>
  )
}

function Social({s}: {s: Section}) {
  return (
    <section className="section section--alt" id={s.anchorId}>
      <div className="container">
        <div className="social-head">
          <SectionHead eyebrow={s.eyebrow} heading={s.heading} intro={s.intro} />
          {s.cta && <SmartLink link={s.cta} className="btn btn--ghost" />}
        </div>
      </div>
      <div className="strip" tabIndex={0} aria-label="Recent work">
        {(s.items || []).map((p: Portfolio) => (
          <Img key={p._id} image={p.image} width={600} />
        ))}
      </div>
    </section>
  )
}

const MAP: Record<string, (props: {s: Section; ctx: Ctx}) => React.ReactNode> = {
  heroSection: Hero,
  textImageSection: TextImage,
  servicesSection: Services,
  featuresSection: Features,
  gallerySection: Gallery,
  testimonialsSection: Testimonials,
  faqSection: FaqSection,
  ctaSection: Cta,
  artistSection: Artist,
  contactSection: Contact,
  videoSection: Video,
  postsSection: Posts,
  socialSection: Social,
}

export function Sections({sections, settings, isHome = false}: {sections?: Section[] | null; settings: Settings; isHome?: boolean}) {
  return (
    <>
      {(sections || []).map((s, i) => {
        const C = MAP[s._type]
        return C ? <C key={s._key} s={s} ctx={{settings, isHome, isFirst: i === 0}} /> : null
      })}
    </>
  )
}

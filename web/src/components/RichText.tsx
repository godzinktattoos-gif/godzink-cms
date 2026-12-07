import {PortableText, type PortableTextComponents} from '@portabletext/react'
import Link from 'next/link'
import {pathFor} from '@cms/paths'
import {Img, SmartLink, YouTube} from './ui'

const components: PortableTextComponents = {
  types: {
    imageWithAlt: ({value}) => (
      <figure className="rt-figure">
        <Img image={value} width={1400} />
        {value.caption && <figcaption>{value.caption}</figcaption>}
      </figure>
    ),
    callout: ({value}) => (
      <aside className={`callout callout--${value.tone || 'tip'}`}>
        {value.title && <strong>{value.title}</strong>}
        <p>{value.text}</p>
      </aside>
    ),
    qaBlock: ({value}) => (
      <div className="qa">
        <h3>{value.question}</h3>
        <p>{value.answer}</p>
      </div>
    ),
    videoEmbed: ({value}) => (
      <figure className="rt-figure">
        <YouTube url={value.url} title={value.title} />
        {value.transcript && (
          <details className="transcript">
            <summary>Video transcript</summary>
            <p>{value.transcript}</p>
          </details>
        )}
      </figure>
    ),
    link: ({value}) => (
      <p>
        <SmartLink link={value} className="btn btn--primary" />
      </p>
    ),
  },
  marks: {
    internalLink: ({value, children}) => {
      const ref = value?.internal
      return ref ? <Link href={pathFor({_type: ref._type, slug: ref.slug, serviceType: ref.serviceType})}>{children}</Link> : <>{children}</>
    },
    externalLink: ({value, children}) => {
      const rel = [value?.openInNewTab ? 'noopener noreferrer' : '', value?.nofollow ? 'nofollow' : ''].filter(Boolean).join(' ') || undefined
      return (
        <a href={value?.href} target={value?.openInNewTab ? '_blank' : undefined} rel={rel}>
          {children}
        </a>
      )
    },
  },
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function RichText({value, className = 'prose'}: {value?: any[] | null; className?: string}) {
  if (!value?.length) return null
  return (
    <div className={className}>
      <PortableText value={value} components={components} />
    </div>
  )
}

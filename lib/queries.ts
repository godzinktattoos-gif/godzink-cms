import {defineQuery} from 'groq'

/**
 * GROQ queries for the website (Next.js, Astro, Remix …). Copy this folder into the
 * frontend, or import it from this repo. Run `npm run typegen` to get TypeScript types.
 *
 * Published-only filtering: query with the CDN client (perspective "published"), or
 * use perspective "drafts" for preview mode.
 */

// ---------- Fragments ----------
const image = /* groq */ `{
  alt, caption, crop, hotspot,
  "url": asset->url,
  "width": asset->metadata.dimensions.width,
  "height": asset->metadata.dimensions.height,
  "lqip": asset->metadata.lqip
}`

const linkFields = /* groq */ `{
  label, linkType, href, openInNewTab, nofollow,
  "internal": internal->{_type, "slug": slug.current, serviceType, title}
}`

const seoFields = /* groq */ `seo{
  metaTitle, metaDescription, focusKeyword, canonicalUrl, noIndex, noFollow, ogTitle, ogDescription,
  "ogImage": ogImage${image}
}`

const blockContent = /* groq */ `[]{
  ...,
  _type == "imageWithAlt" => ${image},
  _type == "link" => ${linkFields},
  markDefs[]{
    ...,
    _type == "internalLink" => {"internal": reference->{_type, "slug": slug.current, serviceType, title}}
  }
}`

const faqFields = /* groq */ `{_id, question, answer, topic}`
const aeo = /* groq */ `answerSummary, keyTakeaways, faqs[]{question, answer}`

const personCard = /* groq */ `{_id, _type, name, "slug": slug.current, role, shortBio, "image": image${image}, yearsExperience, specialties, "socialLinks": socialLinks[]{platform, url}}`

const serviceCard = /* groq */ `{_id, _type, title, "slug": slug.current, serviceType, headline, shortDescription, hasLandingPage, "image": image${image}, pricing}`

const portfolioCard = /* groq */ `{_id, title, "slug": slug.current, placement, description, "image": image${image}, "styles": styles[]->{title, "slug": slug.current, serviceType}}`

const postCard = /* groq */ `{
  _id, _type, title, "slug": slug.current, excerpt, publishedAt, updatedAt, featured,
  "mainImage": mainImage${image},
  "categories": categories[]->{_id, title, "slug": slug.current},
  "author": author->{name, "slug": slug.current},
  "readingTime": round(length(pt::text(body)) / 5 / 200)
}`

const sections = /* groq */ `sections[hidden != true]{
  ...,
  _type == "heroSection" => {
    ...,
    "backgroundImages": backgroundImages[]${image},
    "primaryCta": primaryCta${linkFields},
    "secondaryCta": secondaryCta${linkFields},
    "offers": *[_type == "offer" && _id in ^.offers[]._ref && active == true && (!defined(validFrom) || validFrom <= now()) && (!defined(validThrough) || validThrough >= now())] | order(discountValue desc){
      _id, title, discountValue, discountType, description, validThrough
    }
  },
  _type == "textImageSection" => {..., "body": body${blockContent}, "image": image${image}, "cta": cta${linkFields}},
  _type == "servicesSection" => {
    ...,
    "cta": cta${linkFields},
    "services": select(
      mode == "manual" => services[]->${serviceCard},
      *[_type == "service" && serviceType == ^.mode] | order(order asc) ${serviceCard}
    )
  },
  _type == "featuresSection" => {..., "items": items[]{title, text, "icon": icon${image}}},
  _type == "gallerySection" => {
    ...,
    "cta": cta${linkFields},
    "items": select(
      source == "manual" => items[]->${portfolioCard},
      source == "style" => *[_type == "portfolioItem" && references(^.style._ref)] | order(completedAt desc) [0...24] ${portfolioCard},
      *[_type == "portfolioItem" && featured == true] | order(completedAt desc) [0...24] ${portfolioCard}
    )
  },
  _type == "testimonialsSection" => {
    ...,
    "backgroundImage": backgroundImage${image},
    "items": select(
      count(items) > 0 => items[]->{_id, name, location, quote, rating, source, date},
      *[_type == "testimonial" && featured == true] | order(date desc) {_id, name, location, quote, rating, source, date}
    )
  },
  _type == "faqSection" => {..., "faqs": faqs[]->${faqFields}},
  _type == "ctaSection" => {..., "cta": cta${linkFields}, "secondaryCta": secondaryCta${linkFields}},
  _type == "artistSection" => {..., "person": person->{..., "image": image${image}, "bio": bio${blockContent}}, "cta": cta${linkFields}},
  _type == "postsSection" => {
    ...,
    "cta": cta${linkFields},
    "posts": *[_type == "post" && publishedAt <= now() && (!defined(^.category) || references(^.category._ref))] | order(publishedAt desc) [0...12] ${postCard}
  },
  _type == "socialSection" => {..., "cta": cta${linkFields}, "items": items[]->${portfolioCard}}
}`

// ---------- Queries ----------

export const SETTINGS_QUERY = defineQuery(`*[_id == "siteSettings"][0]{
  ...,
  "logo": logo${image},
  "logoLight": logoLight${image},
  "favicon": favicon.asset->url,
  "homePageId": homePage._ref,
  "founder": founder->${personCard},
  "bookingLink": bookingLink${linkFields},
  "headerCta": headerCta${linkFields},
  "mainNav": mainNav[]{"link": link${linkFields}, "children": children[]${linkFields}},
  "footerNav": footerNav[]{"link": link${linkFields}, "children": children[]${linkFields}},
  "seoDefaults": seoDefaults{..., "ogImage": ogImage${image}}
}`)

export const HOME_PAGE_QUERY = defineQuery(`*[_id == "siteSettings"][0].homePage->{
  _id, _type, _updatedAt, title, "slug": slug.current, pageType, ${aeo}, ${seoFields}, ${sections}, "body": body${blockContent}
}`)

export const PAGE_QUERY = defineQuery(`*[_type == "page" && slug.current == $slug][0]{
  _id, _type, _updatedAt, title, "slug": slug.current, pageType, showBreadcrumbs, ${aeo}, ${seoFields}, ${sections}, "body": body${blockContent}
}`)

export const POSTS_QUERY = defineQuery(`*[_type == "post" && defined(slug.current) && publishedAt <= now()] | order(publishedAt desc) [$start...$end] ${postCard}`)

export const POSTS_COUNT_QUERY = defineQuery(`count(*[_type == "post" && defined(slug.current) && publishedAt <= now()])`)

export const POST_QUERY = defineQuery(`*[_type == "post" && slug.current == $slug][0]{
  _id, _type, _createdAt, _updatedAt, title, "slug": slug.current, excerpt, publishedAt, updatedAt, articleType, tags,
  "mainImage": mainImage${image},
  "categories": categories[]->{_id, title, "slug": slug.current, "parent": parent->{title, "slug": slug.current}},
  "author": author->${personCard},
  "reviewedBy": reviewedBy->${personCard},
  "body": body${blockContent},
  "wordCount": length(string::split(pt::text(body), " ")),
  "readingTime": round(length(pt::text(body)) / 5 / 200),
  ${aeo},
  howToSteps[]{name, text, "image": image${image}},
  ${seoFields},
  "relatedServices": relatedServices[]->${serviceCard},
  "related": select(
    count(relatedPosts) > 0 => relatedPosts[]->${postCard},
    *[_type == "post" && _id != ^._id && publishedAt <= now() && (count(categories[@._ref in ^.^.categories[]._ref]) > 0 || count(tags[@ in ^.^.tags]) > 0)] | order(publishedAt desc) [0...3] ${postCard}
  )
}`)

export const CATEGORIES_QUERY = defineQuery(`*[_type == "category" && showInMenu != false] | order(order asc, title asc){
  _id, title, "slug": slug.current, description, "parent": parent->{title, "slug": slug.current},
  "postCount": count(*[_type == "post" && references(^._id) && publishedAt <= now()])
}`)

export const CATEGORY_QUERY = defineQuery(`*[_type == "category" && slug.current == $slug][0]{
  _id, _type, _updatedAt, title, "slug": slug.current, description,
  "image": image${image},
  "parent": parent->{title, "slug": slug.current},
  "children": *[_type == "category" && parent._ref == ^._id]{title, "slug": slug.current},
  "intro": intro${blockContent},
  ${aeo},
  ${seoFields},
  "posts": *[_type == "post" && references(^._id) && publishedAt <= now()] | order(publishedAt desc) ${postCard}
}`)

export const SERVICES_QUERY = defineQuery(`*[_type == "service" && serviceType == $serviceType] | order(order asc) ${serviceCard}`)

export const SERVICE_QUERY = defineQuery(`*[_type == "service" && serviceType == $serviceType && slug.current == $slug][0]{
  _id, _type, _updatedAt, title, "slug": slug.current, serviceType, headline, shortDescription, pricing,
  "image": image${image},
  "body": body${blockContent},
  ${aeo},
  "sharedFaqs": sharedFaqs[]->${faqFields},
  ${seoFields},
  "portfolio": select(
    count(portfolio) > 0 => portfolio[]->${portfolioCard},
    *[_type == "portfolioItem" && references(^._id)] | order(completedAt desc) [0...24] ${portfolioCard}
  ),
  "offers": *[_type == "offer" && active == true && references(^._id) && (!defined(validThrough) || validThrough >= now())]{title, discountValue, discountType, validThrough},
  "testimonials": *[_type == "testimonial" && references(^._id)]{name, location, quote, rating, date},
  "posts": *[_type == "post" && references(^._id) && publishedAt <= now()] | order(publishedAt desc) [0...3] ${postCard}
}`)

export const PERSON_QUERY = defineQuery(`*[_type == "person" && slug.current == $slug][0]{
  ...,
  "slug": slug.current,
  "image": image${image},
  "bio": bio${blockContent},
  ${seoFields},
  "portfolio": *[_type == "portfolioItem" && artist._ref == ^._id] | order(completedAt desc) [0...24] ${portfolioCard},
  "posts": *[_type == "post" && author._ref == ^._id && publishedAt <= now()] | order(publishedAt desc) ${postCard}
}`)

export const PORTFOLIO_QUERY = defineQuery(`*[_type == "portfolioItem"] | order(featured desc, completedAt desc) ${portfolioCard}`)

export const FAQS_QUERY = defineQuery(`*[_type == "faq"] | order(order asc) ${faqFields}`)

export const REDIRECTS_QUERY = defineQuery(`*[_type == "redirect" && defined(source) && defined(destination)]{source, destination, permanent}`)

/** Every indexable URL with its last-modified date – feed this to sitemap.xml and llms.txt. */
export const SITEMAP_QUERY = defineQuery(`{
  "homeId": *[_id == "siteSettings"][0].homePage._ref,
  "docs": *[
    _type in ["page", "post", "category", "service", "person", "portfolioItem"]
    && defined(slug.current)
    && seo.noIndex != true
    && !(_type == "page" && showInSitemap == false)
    && !(_type == "post" && publishedAt > now())
    && !(_type == "service" && hasLandingPage == false)
    && !(_type == "portfolioItem" && !defined(description))
    && !(_type == "category" && count(*[_type == "post" && references(^._id) && publishedAt <= now()]) == 0)
  ]{
    _id, _type, title, name, "slug": slug.current, serviceType,
    "description": coalesce(seo.metaDescription, excerpt, shortDescription, description),
    "lastModified": coalesce(updatedAt, _updatedAt),
    "image": coalesce(mainImage.asset->url, image.asset->url)
  }
}`)

/** Every slug per type – for static generation (generateStaticParams / getStaticPaths). */
export const SLUGS_QUERY = defineQuery(`*[_type == $type && defined(slug.current)].slug.current`)

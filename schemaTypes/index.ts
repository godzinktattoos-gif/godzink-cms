import {siteSettings} from './documents/siteSettings'
import {page} from './documents/page'
import {post} from './documents/post'
import {category} from './documents/category'
import {person} from './documents/person'
import {service} from './documents/service'
import {portfolioItem, testimonial, faq, offer, redirect} from './documents/content'

import {seo} from './objects/seo'
import {imageWithAlt} from './objects/imageWithAlt'
import {link} from './objects/link'
import {blockContent} from './objects/blockContent'
import {openingHours, postalAddress, socialLink, navItem, qaPair} from './objects/business'
import {pageSections} from './objects/sections'

export const schemaTypes = [
  // documents
  siteSettings,
  page,
  post,
  category,
  person,
  service,
  portfolioItem,
  testimonial,
  faq,
  offer,
  redirect,
  // objects
  seo,
  imageWithAlt,
  link,
  blockContent,
  openingHours,
  postalAddress,
  socialLink,
  navItem,
  qaPair,
  ...pageSections,
]

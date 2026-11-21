import {
  serviceTree as staticServiceTree,
  serviceData as staticServiceData,
  allServicesList as staticAllServicesList,
  serviceFormOptions as staticServiceFormOptions,
  legacySlugMap as staticLegacySlugMap,
} from '../data/servicesData'

/**
 * Payload CMS REST API client — runs SERVER-SIDE ONLY.
 *
 * All data fetching happens in Next.js async Server Components (page files).
 * The browser never calls Payload directly, so no CORS is needed.
 *
 * PAYLOAD_INTERNAL_URL  → Docker internal hostname (preferred: fast, no TLS)
 * PAYLOAD_PUBLIC_SERVER_URL → public HTTPS fallback
 */
const PAYLOAD_URL =
  process.env.PAYLOAD_INTERNAL_URL ||
  process.env.PAYLOAD_PUBLIC_SERVER_URL ||
  'http://plastid-cms:4000'


/**
 * Helper function to fetch data from Payload CMS REST API
 */
async function fetchPayload(endpoint, options = {}) {
  const url = `${PAYLOAD_URL}/api/${endpoint}`
  try {
    const res = await fetch(url, {
      next: { revalidate: 60 },
      ...options,
    })

    if (!res.ok) {
      console.warn(`Payload fetch warning: ${res.status} ${res.statusText} for ${url}`)
      return null
    }

    return await res.json()
  } catch (err) {
    console.error(`Failed to connect to Payload CMS at ${url}:`, err.message)
    return null
  }
}

/**
 * Fetch team members from pia-team collection
 */
export async function getPIATeam() {
  const data = await fetchPayload('pia-team?depth=2&sort=order')
  return data?.docs || []
}

/**
 * Extract plain text from Lexical rich text object
 */
export function extractTextFromLexical(lexicalObj) {
  if (!lexicalObj) return ''
  if (typeof lexicalObj === 'string') return lexicalObj
  if (lexicalObj.root && Array.isArray(lexicalObj.root.children)) {
    return lexicalObj.root.children
      .map((node) => {
        if (node.children && Array.isArray(node.children)) {
          return node.children.map((child) => child.text || '').join('')
        }
        return ''
      })
      .filter(Boolean)
      .join('\n\n')
  }
  return ''
}

/**
 * Helper to construct full media URL
 */
export function getMediaUrl(media) {
  if (!media) return null
  let rawUrl = typeof media === 'string' 
    ? media 
    : (media.url || media.sizes?.desktop?.url || media.sizes?.tablet?.url || media.sizes?.mobile?.url || media.sizes?.thumbnail?.url)
  
  if (!rawUrl) return null

  // Fix Docker internal container hostname 'minio:9000' for browser access
  if (rawUrl.includes('minio:9000')) {
    const publicBase = (process.env.NEXT_PUBLIC_PAYLOAD_URL || process.env.PAYLOAD_PUBLIC_SERVER_URL || '').replace(/\/api$/, '')
    rawUrl = rawUrl.replace('http://minio:9000', publicBase || 'http://localhost:9000')
  }

  if (rawUrl.startsWith('http://') || rawUrl.startsWith('https://')) {
    return rawUrl
  }

  // For relative media URLs, always use the public CMS URL (not the proxy)
  const publicCmsUrl = process.env.NEXT_PUBLIC_PAYLOAD_URL || process.env.PAYLOAD_PUBLIC_SERVER_URL || 'http://plastid-cms:4000'
  return `${publicCmsUrl}${rawUrl.startsWith('/') ? '' : '/'}${rawUrl}`
}

/**
 * Format raw Payload CMS project document to standard UI format
 */
export function formatProject(doc) {
  if (!doc) return null

  const category = doc.category || 'General'
  const tag = category.toLowerCase()
  const img = getMediaUrl(doc.thumbnail) || ''
  
  let galleryItems = []
  if (Array.isArray(doc.images) && doc.images.length > 0) {
    galleryItems = doc.images
      .map((item) => {
        const url = getMediaUrl(item?.image || item)
        const caption = item?.caption || ''
        return url ? { url, caption } : null
      })
      .filter(Boolean)
  }
  
  let galleryImgs = galleryItems.map((gi) => gi.url)
  if (galleryImgs.length === 0 && img) {
    galleryImgs = [img]
    galleryItems = [{ url: img, caption: '' }]
  }

  const fullDescription = extractTextFromLexical(doc.description) || doc.summary || ''

  return {
    id: doc.id,
    slug: doc.slug || String(doc.id),
    order: typeof doc.order === 'number' && Number.isFinite(doc.order) ? doc.order : null,
    title: doc.title || 'Untitled Project',
    category: category,
    tag: tag,
    img: img,
    mainImg: img,
    summary: doc.summary || (fullDescription.length > 120 ? fullDescription.slice(0, 120) + '...' : fullDescription),
    description: fullDescription || 'No description available for this project.',
    challenge: typeof doc.challenge === 'object' ? extractTextFromLexical(doc.challenge) : (doc.challenge || ''),
    solution: typeof doc.solution === 'object' ? extractTextFromLexical(doc.solution) : (doc.solution || ''),
    client: doc.client || 'N/A',
    location: doc.location || '',
    area: doc.area || '',
    duration: doc.duration || '',
    year: doc.year ? String(doc.year) : 'N/A',
    galleryImgs: galleryImgs,
    galleryItems: galleryItems,
    tags: Array.isArray(doc.tags) ? doc.tags.map((t) => (typeof t === 'string' ? t : t?.tag)).filter(Boolean) : [],
  }
}

/**
 * Fetch projects from pia-projects collection
 */
export async function getPIAProjects() {
  const data = await fetchPayload('pia-projects?depth=2&limit=100')
  if (!data?.docs || data.docs.length === 0) {
    return []
  }
  const sortedDocs = [...data.docs].sort((a, b) => {
    const aHasOrder = typeof a?.order === 'number' && Number.isFinite(a.order)
    const bHasOrder = typeof b?.order === 'number' && Number.isFinite(b.order)
    if (aHasOrder && bHasOrder) return a.order - b.order
    if (aHasOrder) return -1
    if (bHasOrder) return 1
    return 0
  })
  return sortedDocs.map(formatProject).filter(Boolean)
}

/**
 * Fetch single project by ID or slug
 */
export async function getPIAProjectByIdOrSlug(idOrSlug) {
  if (!idOrSlug) return null

  // Try fetching by slug first
  const slugData = await fetchPayload(`pia-projects?where[slug][equals]=${encodeURIComponent(idOrSlug)}&depth=2`)
  if (slugData?.docs && slugData.docs.length > 0) {
    return formatProject(slugData.docs[0])
  }

  // Fall back to ID
  const idData = await fetchPayload(`pia-projects/${encodeURIComponent(idOrSlug)}?depth=2`)
  if (idData && idData.id) {
    return formatProject(idData)
  }

  return null
}

/**
 * Format raw Payload CMS testimonial document to standard UI format
 */
export function formatTestimonial(doc) {
  if (!doc) return null
  const defaultPhoto = '/images/testimonial/user-placeholder.png'
  return {
    id: doc.id,
    name: doc.clientName || 'Anonymous Client',
    location: doc.company || 'Valued Client',
    img: getMediaUrl(doc.photo) || defaultPhoto,
    text: doc.quote || '',
    isFeatured: Boolean(doc.isFeatured),
  }
}

/**
 * Fetch testimonials from pia-testimonials collection (only featured testimonials)
 */
export async function getPIATestimonials() {
  const data = await fetchPayload('pia-testimonials?where[isFeatured][equals]=true&depth=2&limit=50')
  if (!data?.docs || data.docs.length === 0) {
    return []
  }
  return data.docs.map(formatTestimonial).filter((t) => Boolean(t && t.isFeatured))
}

/**
 * Fetch ALL testimonials for dedicated testimonials page
 */
export async function getAllPIATestimonials() {
  const data = await fetchPayload('pia-testimonials?depth=2&limit=100&sort=-createdAt')
  if (!data?.docs || data.docs.length === 0) {
    return []
  }
  return data.docs.map(formatTestimonial).filter(Boolean)
}

/**
 * Submit lead form data to pia-leads collection in Payload CMS
 */
export async function submitPIALead(leadData) {
  // POST goes to our own Next.js API route (same origin) which forwards
  // server-side to Payload — no CORS, no direct browser→CMS call.
  const url = '/api/submit-lead'
  try {
    const res = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(leadData),
    })

    if (!res.ok) {
      console.warn(`Failed to submit lead to Payload CMS: ${res.status} ${res.statusText}`)
      return { success: false, status: res.status }
    }

    const data = await res.json()
    return { success: true, doc: data.doc }
  } catch (err) {
    console.error('Error submitting lead to Payload CMS:', err)
    return { success: false, error: err.message }
  }
}

/**
 * Extract array of paragraph strings from a Lexical rich text object
 */
function extractParagraphsFromLexical(lexicalObj) {
  if (!lexicalObj) return []
  if (typeof lexicalObj === 'string') {
    return lexicalObj
      .split(/\n\n+/)
      .map((p) => p.trim())
      .filter(Boolean)
  }
  if (lexicalObj.root && Array.isArray(lexicalObj.root.children)) {
    return lexicalObj.root.children
      .map((node) => {
        if (node.children && Array.isArray(node.children)) {
          return node.children.map((child) => child.text || '').join('').trim()
        }
        return ''
      })
      .filter(Boolean)
  }
  return []
}

/**
 * Format raw Payload CMS `pia-services` document to the UI format expected by pia-react
 */
export function formatService(doc) {
  if (!doc || !doc.slug) return null

  const paragraphs = extractParagraphsFromLexical(doc.description)
  const description1 = paragraphs[0] || doc.shortDescription || ''
  const description2 = paragraphs.slice(1).join('\n\n') || ''

  const parentSlug =
    doc.parent && typeof doc.parent === 'object'
      ? doc.parent.slug || null
      : null

  const cardImg = getMediaUrl(doc.cardImage) || doc.cardImageFallback || ''
  const mainImg = getMediaUrl(doc.mainImage) || doc.mainImageFallback || cardImg
  const ogImage = getMediaUrl(doc.seo?.ogImage) || mainImg

  return {
    id: doc.id,
    slug: doc.slug,
    title: doc.title || doc.slug,
    heroTitle: doc.heroTitle || doc.title || doc.slug,
    h2Title: doc.h2Title || '',
    subtitle: doc.subtitle || '',
    category: doc.category || '',
    parentSlug,
    icon: doc.iconClass || '',
    iconUrl: getMediaUrl(doc.icon) || null,
    cardImg,
    mainImg,
    formOptionLabel: doc.formOptionLabel || '',
    legacySlugs: Array.isArray(doc.legacySlugs)
      ? doc.legacySlugs.map((item) => item?.slug).filter(Boolean)
      : [],
    specs: {
      timeline: doc.specs?.timeline || '',
      designRate: doc.specs?.designRate || '',
      rebate: doc.specs?.rebate || '',
      scope: doc.specs?.scope || '',
    },
    shortText: doc.shortDescription || '',
    description1,
    description2,
    highlights: Array.isArray(doc.features)
      ? doc.features.map((f) => (typeof f === 'string' ? f : f?.feature)).filter(Boolean)
      : [],
    advantages: Array.isArray(doc.advantages)
      ? doc.advantages
          .filter((a) => a && a.title)
          .map((a) => ({
            icon: a.iconClass || '',
            title: a.title,
            text: a.text || '',
          }))
      : [],
    processSteps: Array.isArray(doc.processSteps)
      ? doc.processSteps
          .filter((step) => step && step.title)
          .map((step) => ({
            title: step.title,
            duration: step.duration || '',
            desc: step.desc || '',
          }))
      : [],
    faqs: Array.isArray(doc.faqs)
      ? doc.faqs
          .filter((f) => f && f.question)
          .map((f) => ({
            q: f.question,
            a: f.answer || '',
          }))
      : [],
    seo: {
      metaTitle: doc.seo?.metaTitle || '',
      metaDescription: doc.seo?.metaDescription || '',
      ogImage,
      keywords: Array.isArray(doc.seo?.keywords)
        ? doc.seo.keywords.map((k) => (typeof k === 'string' ? k : k?.keyword)).filter(Boolean)
        : [],
      serviceType: doc.seo?.serviceType || doc.title || '',
    },
    order: typeof doc.order === 'number' && Number.isFinite(doc.order) ? doc.order : 999,
    updatedAt: doc.updatedAt || null,
  }
}

/**
 * Build the complete services bundle (tree, map, list, form options, legacy map)
 * from an ordered list of formatted service objects.
 */
export function buildServicesBundle(servicesList) {
  const sorted = [...servicesList].sort((a, b) => (a.order ?? 999) - (b.order ?? 999))

  const serviceData = {}
  const legacySlugMap = {}
  const childrenByParent = {}

  for (const svc of sorted) {
    serviceData[svc.slug] = svc
    if (Array.isArray(svc.legacySlugs)) {
      for (const oldSlug of svc.legacySlugs) {
        legacySlugMap[oldSlug] = svc.slug
      }
    }
    if (svc.parentSlug) {
      if (!childrenByParent[svc.parentSlug]) childrenByParent[svc.parentSlug] = []
      childrenByParent[svc.parentSlug].push({
        slug: svc.slug,
        label: svc.title,
        to: `/services/${svc.slug}`,
      })
    }
  }

  const serviceTree = sorted
    .filter((svc) => !svc.parentSlug)
    .map((svc) => {
      const kids = childrenByParent[svc.slug]
      return {
        slug: svc.slug,
        label: svc.title,
        to: `/services/${svc.slug}`,
        children: kids && kids.length > 0 ? kids : null,
      }
    })

  // Ordered flat list matching tree traversal (parent followed by its children)
  const allServicesList = serviceTree.flatMap((branch) => {
    const parentItem = serviceData[branch.slug]
    const childItems = (branch.children || [])
      .map((child) => serviceData[child.slug])
      .filter(Boolean)
    return parentItem ? [parentItem, ...childItems] : childItems
  })

  // Deduplicated consultation dropdown options preserving order
  const seenOptions = new Set()
  const serviceFormOptions = []
  for (const svc of allServicesList) {
    if (svc.formOptionLabel && !seenOptions.has(svc.formOptionLabel)) {
      seenOptions.add(svc.formOptionLabel)
      serviceFormOptions.push(svc.formOptionLabel)
    }
  }

  return {
    serviceTree,
    serviceData,
    allServicesList,
    serviceFormOptions:
      serviceFormOptions.length > 0 ? serviceFormOptions : staticServiceFormOptions,
    legacySlugMap:
      Object.keys(legacySlugMap).length > 0 ? legacySlugMap : staticLegacySlugMap,
  }
}

export function getStaticServicesBundle() {
  return {
    serviceTree: staticServiceTree,
    serviceData: staticServiceData,
    allServicesList: staticAllServicesList,
    serviceFormOptions: staticServiceFormOptions,
    legacySlugMap: staticLegacySlugMap,
  }
}

/**
 * Resolve a service from a bundle by canonical or legacy slug
 */
export function resolveServiceBySlug(bundle, slug) {
  if (!slug || !bundle?.serviceData) return null
  if (bundle.serviceData[slug]) return bundle.serviceData[slug]
  const mapped = bundle.legacySlugMap?.[slug]
  if (mapped && bundle.serviceData[mapped]) return bundle.serviceData[mapped]
  return null
}

/**
 * Fetch all services from `pia-services` in Payload CMS,
 * falling back cleanly to static `servicesData.js` if CMS is unavailable or empty.
 */
export async function getPIAServices() {
  const data = await fetchPayload('pia-services?depth=2&limit=100&sort=order')
  if (!data?.docs || data.docs.length === 0) {
    return getStaticServicesBundle()
  }

  const formatted = data.docs.map(formatService).filter(Boolean)
  if (formatted.length === 0) {
    return getStaticServicesBundle()
  }

  return buildServicesBundle(formatted)
}

/**
 * Fetch a single service by canonical or legacy slug from Payload CMS (with fallback)
 */
export async function getPIAServiceBySlug(slug) {
  const bundle = await getPIAServices()
  return {
    bundle,
    service: resolveServiceBySlug(bundle, slug),
  }
}




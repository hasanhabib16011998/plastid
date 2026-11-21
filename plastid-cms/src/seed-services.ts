/**
 * Seed / migration script — populates the `pia-services` collection from
 * `src/data/pia-services-seed.json` (exported from `pia-react/src/data/servicesData.js`).
 *
 * Idempotent: upserts all 15 services by `slug` and links `parent` relationships
 * in a second pass. Safe to re-run without creating duplicates.
 *
 * Usage:
 *   npm run seed:services
 *
 * Requires DATABASE_URI to be set in .env and migrations to be applied first (`npm run migrate`).
 */
import 'dotenv/config'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { getPayload } from 'payload'
import config from './payload.config.ts'

interface RawService {
  slug: string
  title: string
  heroTitle?: string
  h2Title?: string
  subtitle?: string
  category?: 'Residential' | 'Commercial' | 'Architecture' | 'Consultancy' | 'Hospitality' | 'Exterior' | 'Furniture'
  parentSlug?: string | null
  icon?: string
  cardImg?: string
  mainImg?: string
  formOptionLabel?: string
  specs?: {
    timeline?: string
    designRate?: string
    rebate?: string
    scope?: string
  }
  shortText?: string
  description1?: string
  description2?: string
  highlights?: string[]
  advantages?: Array<{ icon?: string; title: string; text: string }>
  processSteps?: Array<{ title: string; duration?: string; desc: string }>
  faqs?: Array<{ q: string; a: string }>
  seo?: {
    metaTitle?: string
    metaDescription?: string
    keywords?: string[]
    serviceType?: string
  }
}

interface SeedPayload {
  allServicesList: RawService[]
  legacySlugMap: Record<string, string>
}

function paragraphsToLexical(paragraphs: string[]) {
  const validParagraphs = paragraphs.map((p) => p.trim()).filter(Boolean)
  return {
    root: {
      type: 'root',
      format: '' as const,
      indent: 0,
      version: 1,
      direction: 'ltr' as const,
      children: validParagraphs.map((text) => ({
        type: 'paragraph',
        format: '' as const,
        indent: 0,
        version: 1,
        direction: 'ltr' as const,
        textFormat: 0,
        textStyle: '',
        children: [
          {
            type: 'text',
            detail: 0,
            format: 0,
            mode: 'normal',
            style: '',
            text,
            version: 1,
          },
        ],
      })),
    },
  }
}

async function seedServices() {
  const __dirname = path.dirname(fileURLToPath(import.meta.url))
  const seedFilePath = path.join(__dirname, 'data', 'pia-services-seed.json')
  const { allServicesList, legacySlugMap } = JSON.parse(
    fs.readFileSync(seedFilePath, 'utf-8'),
  ) as SeedPayload

  // Group legacy slugs by their target canonical slug
  const legacyByTarget = new Map<string, string[]>()
  for (const [oldSlug, targetSlug] of Object.entries(legacySlugMap || {})) {
    const list = legacyByTarget.get(targetSlug) || []
    list.push(oldSlug)
    legacyByTarget.set(targetSlug, list)
  }

  const payload = await getPayload({ config: await config })

  console.log(`🌱 Pass 1: Upserting ${allServicesList.length} services into 'pia-services'...`)

  const slugToId = new Map<string, number | string>()

  for (let i = 0; i < allServicesList.length; i++) {
    const svc = allServicesList[i]
    const order = i + 1
    const legacySlugs = (legacyByTarget.get(svc.slug) || []).map((slug) => ({ slug }))
    const descriptionParagraphs = [svc.description1, svc.description2].filter(
      (p): p is string => Boolean(p && p.trim()),
    )

    const data = {
      title: svc.title,
      slug: svc.slug,
      category: svc.category,
      heroTitle: svc.heroTitle || svc.title,
      h2Title: svc.h2Title || '',
      subtitle: svc.subtitle || '',
      iconClass: svc.icon || '',
      cardImageFallback: svc.cardImg || '',
      mainImageFallback: svc.mainImg || '',
      formOptionLabel: svc.formOptionLabel || '',
      legacySlugs,
      shortDescription: svc.shortText || '',
      description: paragraphsToLexical(descriptionParagraphs),
      specs: {
        timeline: svc.specs?.timeline || '',
        designRate: svc.specs?.designRate || '',
        rebate: svc.specs?.rebate || '',
        scope: svc.specs?.scope || '',
      },
      features: (svc.highlights || []).map((feature) => ({ feature })),
      advantages: (svc.advantages || []).map((adv) => ({
        iconClass: adv.icon || '',
        title: adv.title,
        text: adv.text,
      })),
      processSteps: (svc.processSteps || []).map((step) => ({
        title: step.title,
        duration: step.duration || '',
        desc: step.desc,
      })),
      faqs: (svc.faqs || []).map((faq) => ({
        question: faq.q,
        answer: faq.a,
      })),
      seo: {
        metaTitle: svc.seo?.metaTitle || '',
        metaDescription: svc.seo?.metaDescription || '',
        keywords: (svc.seo?.keywords || []).map((keyword) => ({ keyword })),
        serviceType: svc.seo?.serviceType || '',
      },
      order,
    }

    const existing = await payload.find({
      collection: 'pia-services',
      where: { slug: { equals: svc.slug } },
      limit: 1,
      overrideAccess: true,
    })

    if (existing.docs.length > 0) {
      const updated = await payload.update({
        collection: 'pia-services',
        id: existing.docs[0].id,
        data,
        overrideAccess: true,
      })
      slugToId.set(svc.slug, updated.id)
      console.log(`  🔄 Updated: ${svc.slug} (id=${updated.id})`)
    } else {
      const created = await payload.create({
        collection: 'pia-services',
        data,
        overrideAccess: true,
      })
      slugToId.set(svc.slug, created.id)
      console.log(`  ✅ Created: ${svc.slug} (id=${created.id})`)
    }
  }

  console.log('\n🔗 Pass 2: Linking parent-child service relationships...')

  for (const svc of allServicesList) {
    if (!svc.parentSlug) continue
    const childId = slugToId.get(svc.slug)
    const parentId = slugToId.get(svc.parentSlug)

    if (!childId || !parentId) {
      console.warn(`  ⚠️  Skipping parent link for '${svc.slug}' -> '${svc.parentSlug}' (missing ID)`)
      continue
    }

    await payload.update({
      collection: 'pia-services',
      id: childId,
      data: { parent: parentId as number },
      overrideAccess: true,
    })
    console.log(`  ↳ Linked ${svc.slug} -> parent: ${svc.parentSlug}`)
  }

  console.log(`\n✨ Done! Migrated ${slugToId.size} services into 'pia-services'.`)
  process.exit(0)
}

seedServices().catch((err) => {
  console.error('❌ Service seed failed:', err)
  process.exit(1)
})

import { notFound, permanentRedirect } from 'next/navigation'
import ServiceDetail from '../../../src/views/ServiceDetail/ServiceDetail'
import { SITE_URL } from '../../../src/data/servicesData'
import {
  getPIAProjects,
  getPIAServices,
  getPIAServiceBySlug,
} from '../../../src/lib/payload'

export const dynamic = 'force-dynamic'

function toAbsoluteUrl(url) {
  if (!url) return `${SITE_URL}/images/services/service-single/single-service-1.jpg`
  if (url.startsWith('http://') || url.startsWith('https://')) return url
  return `${SITE_URL}${url.startsWith('/') ? '' : '/'}${url}`
}

// Pre-render all service pages when CMS/fallback is available
export async function generateStaticParams() {
  const { allServicesList } = await getPIAServices()
  return allServicesList.map((service) => ({
    slug: service.slug,
  }))
}

// Dynamic per-service SEO Metadata (Title, Meta Description, Keywords, Canonical, OpenGraph, Twitter)
export async function generateMetadata({ params }) {
  const { slug } = await params
  const { service } = await getPIAServiceBySlug(slug)

  if (!service) {
    return {
      title: 'Service Not Found | Plastid Interior & Architecture',
      robots: { index: false, follow: false },
    }
  }

  const canonicalUrl = `${SITE_URL}/services/${service.slug}`
  const metaTitle =
    service.seo?.metaTitle ||
    `${service.heroTitle} | Plastid Interior & Architecture`
  const metaDescription =
    service.seo?.metaDescription || service.shortText || service.description1
  const ogImage = toAbsoluteUrl(service.seo?.ogImage || service.mainImg)

  return {
    title: metaTitle,
    description: metaDescription,
    keywords: service.seo?.keywords || [
      service.title,
      'Interior Design Dhaka',
      'Plastid Interior and Architecture',
    ],
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: metaTitle,
      description: metaDescription,
      url: canonicalUrl,
      siteName: 'Plastid Interior & Architecture',
      locale: 'en_BD',
      type: 'website',
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: `${service.heroTitle} - Plastid Interior & Architecture`,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: metaTitle,
      description: metaDescription,
      images: [ogImage],
    },
    robots: {
      index: true,
      follow: true,
    },
  }
}

export default async function ServiceDetailPage({ params }) {
  const { slug } = await params
  const [{ bundle, service }, projects] = await Promise.all([
    getPIAServiceBySlug(slug),
    getPIAProjects(),
  ])

  if (!service) {
    notFound()
  }

  // Redirect legacy slugs (e.g. /services/make-overs) to their canonical service URL
  if (slug !== service.slug) {
    permanentRedirect(`/services/${service.slug}`)
  }

  const parentService = service.parentSlug
    ? bundle.serviceData[service.parentSlug]
    : null
  const canonicalUrl = `${SITE_URL}/services/${service.slug}`

  // Structured Data (Schema.org JSON-LD): Service + BreadcrumbList + FAQPage
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        '@id': `${canonicalUrl}#service`,
        name: service.heroTitle,
        serviceType: service.seo?.serviceType || service.title,
        description: service.seo?.metaDescription || service.description1,
        url: canonicalUrl,
        image: toAbsoluteUrl(service.mainImg),
        provider: {
          '@type': 'HomeAndConstructionBusiness',
          name: 'Plastid Interior & Architecture',
          url: SITE_URL,
          telephone: '+8801768834417',
          email: 'plastidarchitecture@gmail.com',
          address: {
            '@type': 'PostalAddress',
            streetAddress:
              'House-11 (2nd Floor), Block-E, Sector-1, Aftab Nagar Main Rd',
            addressLocality: 'Dhaka',
            postalCode: '1212',
            addressCountry: 'BD',
          },
        },
        offers: {
          '@type': 'Offer',
          name: '3D Architectural Visualization & Turnkey Execution',
          price: '40',
          priceCurrency: 'BDT',
          description:
            'BDT 40 / sq.ft for 3D visualization, with a 50% design fee rebate upon turnkey project execution.',
        },
        areaServed: [
          { '@type': 'City', name: 'Dhaka' },
          { '@type': 'Country', name: 'Bangladesh' },
        ],
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${canonicalUrl}#breadcrumb`,
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: SITE_URL,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Services',
            item: `${SITE_URL}/services`,
          },
          ...(parentService
            ? [
                {
                  '@type': 'ListItem',
                  position: 3,
                  name: parentService.title,
                  item: `${SITE_URL}/services/${parentService.slug}`,
                },
                {
                  '@type': 'ListItem',
                  position: 4,
                  name: service.title,
                  item: canonicalUrl,
                },
              ]
            : [
                {
                  '@type': 'ListItem',
                  position: 3,
                  name: service.title,
                  item: canonicalUrl,
                },
              ]),
        ],
      },
      ...(service.faqs && service.faqs.length > 0
        ? [
            {
              '@type': 'FAQPage',
              '@id': `${canonicalUrl}#faq`,
              mainEntity: service.faqs.map((f) => ({
                '@type': 'Question',
                name: f.q,
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: f.a,
                },
              })),
            },
          ]
        : []),
    ],
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ServiceDetail slugProp={service.slug} initialProjects={projects} />
    </>
  )
}

import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { APPLE_APPS, getAppleAppBySlug } from '@/lib/apple-apps'
import { AppleAppOverviewView } from '@/components/AppleAppPages'
import { createPageMetadata, SITE_NAME } from '@/lib/seo'

export const dynamic = 'force-static'
export const dynamicParams = false

export function generateStaticParams() {
  return APPLE_APPS.map((app) => ({ slug: app.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const app = getAppleAppBySlug(slug)
  if (!app) return {}

  return createPageMetadata({
    title: `${app.name} (${app.platform}) | ${SITE_NAME}`,
    description: app.summary,
    path: `/products/${app.slug}`,
  })
}

export default async function AppleAppOverviewPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const app = getAppleAppBySlug(slug)
  if (!app) notFound()

  return <AppleAppOverviewView app={app} />
}

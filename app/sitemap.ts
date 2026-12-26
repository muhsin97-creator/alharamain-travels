import { MetadataRoute } from 'next'
import { umrahTrips } from '@/lib/data'
import { getAllPosts } from '@/lib/blog'
import { SITE_URL } from '@/lib/site'
import { cities, placeHref, places } from '@/lib/places'

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = SITE_URL

  // Static pages
  const staticPages = [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: 'weekly' as const,
      priority: 1,
    },
    {
      url: `${baseUrl}/about`,
      lastModified: new Date(),
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    },
    {
      url: `${baseUrl}/contact`,
      lastModified: new Date(),
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    },
    {
      url: `${baseUrl}/services/umrah`,
      lastModified: new Date(),
      changeFrequency: 'weekly' as const,
      priority: 0.9,
    },
    {
      url: `${baseUrl}/blog`,
      lastModified: new Date(),
      changeFrequency: 'weekly' as const,
      priority: 0.7,
    },
    {
      url: `${baseUrl}/privacy`,
      lastModified: new Date(),
      changeFrequency: 'yearly' as const,
      priority: 0.3,
    },
    {
      url: `${baseUrl}/terms`,
      lastModified: new Date(),
      changeFrequency: 'yearly' as const,
      priority: 0.3,
    },
    {
      url: `${baseUrl}/refund-policy`,
      lastModified: new Date(),
      changeFrequency: 'yearly' as const,
      priority: 0.3,
    },
  ]

  // Dynamic Umrah trip pages
  const tripPages = umrahTrips.map((trip) => ({
    url: `${baseUrl}/umrah/${trip.slug}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: trip.featured ? 0.9 : 0.8,
  }))

  // Blog posts from content/blog/*.md (published only, newest first)
  const blogPages = getAllPosts().map((post) => ({
    url: `${baseUrl}/blog/${post.slug}`,
    lastModified: new Date(post.updated ?? post.date),
    changeFrequency: 'monthly' as const,
    priority: 0.6,
  }))

  // Historical places in Makkah and Madinah. Change the date when the stories change.
  const checked = new Date('2026-12-27')
  const placePages = [
    ...Object.keys(cities).map((city) => ({ url: `${baseUrl}/discover/${city}`, lastModified: checked, changeFrequency: 'monthly' as const, priority: 0.7 })),
    ...places.map((p) => ({ url: `${baseUrl}${placeHref(p)}`, lastModified: checked, changeFrequency: 'yearly' as const, priority: 0.5 })),
  ]

  return [...staticPages, ...tripPages, ...placePages, ...blogPages]
}

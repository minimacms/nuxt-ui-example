import type { PublicArticle, PublicImage, PublicPage } from '~~/sdk/types.gen'

export function imageToStructuredData(image: PublicImage) {
  const url = `https://r2.minima.ltd/${image.path}`
  return {
    '@type': 'ImageObject',
    'height': image.height,
    'width': image.width,
    'url': url
  }
}

export function articleStructuredData(article: PublicArticle, siteUrl: string) {
  const url = `${siteUrl}${article.permalink.path}`
  return {
    '@context': 'https://schema.org',
    '@type': article.type,
    'headline': article.headline,
    'datePublished': new Date(article.publishedAt * 1000).toISOString(),
    'author': {
      '@type': 'Person',
      'name': article.author.name
    },
    'url': url,
    'image': article.heroImage ? imageToStructuredData(article.heroImage) : undefined
  }
}

export function pageStructuredData(page: PublicPage) {
  return {
    '@context': 'https://schema.org',
    '@type': page.type,
    'headline': page.headline,
    'datePublished': page.publishedAt
  }
}

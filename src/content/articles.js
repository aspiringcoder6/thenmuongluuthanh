import catalog from './articleCatalog.json'
import { photo } from '../thenPhotos.js'

const articleBodies = import.meta.glob('./article-bodies/*.json', { import: 'default' })

export const articles = catalog.map((article) => ({
  ...article,
  photos: article.photos.map((image) => ({
    ...image,
    ...photo(image.file, image.alt, image.source, image.credit),
  })),
}))

const articlesBySlug = new Map(articles.map((article) => [article.slug, article]))

export function getArticle(slug) {
  return articlesBySlug.get(slug)
}

export function getArticleFromPath(pathname) {
  const match = pathname.match(/^\/bai-viet\/([^/]+)\/?$/)
  return match ? getArticle(match[1]) : undefined
}

export function articleHref(slug, anchor) {
  return `/bai-viet/${slug}${anchor ? `#${anchor}` : ''}`
}

export function articleTopicHref(article) {
  return `/${article.category}#${article.section}`
}

export async function loadArticleBody(slug) {
  return articleBodies[`./article-bodies/${slug}.json`]()
}

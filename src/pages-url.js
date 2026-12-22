export function pagesUrl(repository) {
  if (!repository) return undefined
  const [owner, name] = repository.split('/')
  const host = `${owner.toLowerCase()}.github.io`
  return name.toLowerCase() === host ? `https://${host}/` : `https://${host}/${name}/`
}

export function sitemap(url) {
  const locs = [url, `${url}privacy.html`].map((loc) => `  <url><loc>${loc}</loc></url>\n`)
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${locs.join('')}</urlset>\n`
}

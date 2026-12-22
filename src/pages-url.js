export function pagesUrl(repository) {
  if (!repository) return undefined
  const [owner, name] = repository.split('/')
  const host = `${owner.toLowerCase()}.github.io`
  return name.toLowerCase() === host ? `https://${host}/` : `https://${host}/${name}/`
}

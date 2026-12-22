const unique = (items) => [...new Set(items)]

export function plan(selected) {
  const apis = unique(selected.flatMap((s) => s.apis))
  return {
    apis,
    scopes: unique(selected.flatMap((s) => s.scopes)),
    gcloud: `gcloud services enable ${apis.join(' ')} --project=PROJECT_ID`,
    consoleUrl: `https://console.cloud.google.com/flows/enableapi?apiid=${apis.join(',')}`,
  }
}

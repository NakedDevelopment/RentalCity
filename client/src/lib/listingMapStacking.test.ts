import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')

test('listing map isolates Leaflet stacking so page pop-ups stay above map layers', () => {
  const css = readFileSync(join(root, 'components/listingMap.css'), 'utf8')
  const map = readFileSync(join(root, 'components/TenantMatchesMap.tsx'), 'utf8')

  assert.match(css, /\.listing-map-root\.leaflet-container\s*\{[^}]*isolation:\s*isolate/s)
  assert.match(css, /\.listing-map-root\.leaflet-container\s*\{[^}]*z-index:\s*0/s)
  assert.match(map, /relative isolate z-0 min-h-\[300px\]/)
})

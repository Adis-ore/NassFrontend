// ─────────────────────────────────────────────────────────────────────────────
// SAMPLE portraits for the sample executives, so the pages can be previewed with photos.
// They are AI-generated faces (made with Canva's image generator) — not real people — and live on
// the website under /images/people/. Replace them with real photos in the admin.
// THIS FILE IS SHARED: identical copies in Admin/src/lib and Frontend/src/lib.
// ─────────────────────────────────────────────────────────────────────────────

export const SAMPLE_PHOTO_COUNTS = { f: 12, m: 9 } // files in Frontend/public/images/people

const FEMALE = new Set([
  'Chiamaka', 'Ifeoma', 'Zainab', 'Funmilayo', 'Ngozi', 'Aisha', 'Adaeze', 'Bisola', 'Folake',
  'Chisom', 'Amaka', 'Hauwa', 'Grace', 'Mariam', 'Ifeoluwa',
])
const MALE = new Set([
  'Adebayo', 'Babatunde', 'Emeka', 'Ibrahim', 'Uche', 'Segun', 'Yusuf', 'Chinedu', 'Musa', 'Akinola',
  'Rotimi', 'Sola', 'Kunle', 'Ebuka', 'Oluwadamilare', 'Tobiloba', 'Chukwuemeka',
])

// Small stable hash so a name always gets the same photo
function hash(s) {
  let h = 2166136261
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619)
  return h >>> 0
}

export const sampleGender = (name) => {
  const first = String(name).split(' ')[0]
  return FEMALE.has(first) ? 'f' : MALE.has(first) ? 'm' : hash(String(name)) % 2 ? 'f' : 'm'
}

// Give each person in a group (one department, or the faculty) a sample portrait. Photos are
// handed out in turn from the matching set, so faces only repeat once a set runs out.
// `offset` shifts the starting photo so different departments look different.
export function withSamplePhotos(people, offset = 0) {
  const used = { f: 0, m: 0 }
  return people.map((p) => {
    if (p.photo) return p
    const kind = sampleGender(p.name)
    const count = SAMPLE_PHOTO_COUNTS[kind]
    if (!count) return p
    const n = ((offset * 5 + used[kind]++) % count) + 1 // 5 shares no factor with 9 or 12
    return { ...p, photo: `/images/people/${kind}-${String(n).padStart(2, '0')}.jpg` }
  })
}

// A department's (or the faculty's) leadership groups, photographed as one group so no face
// repeats across its excos, house leaders and honourables.
// Starting photo for the faculty leadership, so it differs from the departments
export const FACULTY_PHOTO_OFFSET = 9

export function withLeadershipPhotos(groups, offset = 0) {
  const keys = Object.keys(groups)
  const all = withSamplePhotos(keys.flatMap((key) => groups[key]), offset)
  const out = {}
  let i = 0
  for (const key of keys) {
    out[key] = all.slice(i, i + groups[key].length)
    i += groups[key].length
  }
  return out
}

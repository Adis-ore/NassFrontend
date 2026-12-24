// ─────────────────────────────────────────────────────────────────────────────
// NASS sports — data shape, sample data and the maths behind the Sports page.
// THIS FILE IS SHARED: an identical copy lives in Admin/src/lib/sports.js and
// Frontend/src/lib/sports.js. Change both together (until the backend serves it).
//
// sports:   [{ id, name, icon, scoring, visible, roster: [{ id, name, position, department }] }]
//   scoring: 'goals' | 'points' | 'sets'  → head-to-head scores
//            'placing'                    → 1st / 2nd / 3rd finishes (athletics-style)
// matches:  [{ id, sportId, competition, status, date, time, venue, stage, ... }]
//   competition 'inter-faculty' → NASS vs another faculty: opponent, scoreA (NASS), scoreB (them),
//                                 or for placing sports: opponent = the event, placing 1|2|3|0 (0 = no medal)
//   competition 'departmental'  → the NASS Departmental Games: teamA vs teamB, scoreA, scoreB
//   status 'upcoming' (a fixture) | 'played' (a result)
// season:   { intro, pointsForWin, pointsForDraw }
// ─────────────────────────────────────────────────────────────────────────────

export const SCORING = {
  goals: { label: 'Goals', for: 'Goals For', against: 'Goals Against' },
  points: { label: 'Points', for: 'Pts For', against: 'Pts Against' },
  sets: { label: 'Sets / games', for: 'Sets Won', against: 'Sets Lost' },
  placing: { label: 'Placings (1st, 2nd, 3rd)' },
}

export const SPORT_ICONS = ['soccer', 'basketball', 'athletics', 'badminton', 'volleyball', 'table-tennis', 'tennis', 'handball', 'chess', 'boxing', 'other']

export const PLACINGS = [
  { value: 1, label: '1st place', medal: 'Gold' },
  { value: 2, label: '2nd place', medal: 'Silver' },
  { value: 3, label: '3rd place', medal: 'Bronze' },
  { value: 0, label: 'No medal', medal: '' },
]

export const OAU_FACULTIES = [
  'Faculty of Administration', 'Faculty of Agriculture', 'Faculty of Arts', 'Faculty of Basic Medical Sciences',
  'Faculty of Clinical Sciences', 'Faculty of Education', 'Faculty of Environmental Design & Management',
  'Faculty of Law', 'Faculty of Pharmacy', 'Faculty of Social Sciences', 'Faculty of Technology',
]

const isPlacing = (sport) => sport?.scoring === 'placing'
export const isHeadToHead = (sport) => !!sport && !isPlacing(sport)

// Win / draw / loss from NASS's (or team A's) point of view
export function outcome(m) {
  if (m.status !== 'played' || m.scoreA === '' || m.scoreA == null || m.scoreB === '' || m.scoreB == null) return null
  if (m.scoreA > m.scoreB) return 'W'
  if (m.scoreA < m.scoreB) return 'L'
  return 'D'
}

// The two sides of a match: NASS vs a faculty, or department vs department
export const sides = (m) => (m.competition === 'departmental' ? [m.teamA, m.teamB] : ['NASS', m.opponent])

export const placingLabel = (p) => PLACINGS.find((x) => x.value === Number(p))?.label || ''

const byDateAsc = (a, b) => `${a.date} ${a.time || ''}`.localeCompare(`${b.date} ${b.time || ''}`)
const byDateDesc = (a, b) => byDateAsc(b, a)

export const results = (matches, sportId, competition) =>
  matches.filter((m) => m.status === 'played' && (!sportId || m.sportId === sportId) && (!competition || m.competition === competition)).sort(byDateDesc)

export const fixtures = (matches, sportId, competition) =>
  matches.filter((m) => m.status === 'upcoming' && (!sportId || m.sportId === sportId) && (!competition || m.competition === competition)).sort(byDateAsc)

// NASS's record in one sport against other faculties → [{ key, label, value }]
export function teamStats(sport, matches) {
  const played = results(matches, sport.id, 'inter-faculty')
  if (isPlacing(sport)) {
    const count = (p) => played.filter((m) => Number(m.placing) === p).length
    return [
      { key: 'events', label: 'Events', value: played.length },
      { key: 'gold', label: 'Gold', value: count(1) },
      { key: 'silver', label: 'Silver', value: count(2) },
      { key: 'bronze', label: 'Bronze', value: count(3) },
    ]
  }
  const scored = played.filter((m) => outcome(m))
  const o = scored.map(outcome)
  const sum = (k) => scored.reduce((t, m) => t + (Number(m[k]) || 0), 0)
  const words = SCORING[sport.scoring] || SCORING.goals
  return [
    { key: 'played', label: 'Played', value: scored.length },
    { key: 'wins', label: 'Wins', value: o.filter((x) => x === 'W').length },
    { key: 'draws', label: 'Draws', value: o.filter((x) => x === 'D').length },
    { key: 'losses', label: 'Losses', value: o.filter((x) => x === 'L').length },
    { key: 'for', label: words.for, value: sum('scoreA') },
    { key: 'against', label: words.against, value: sum('scoreB') },
  ]
}

// Departmental Games league table. sportId = null → all head-to-head sports together.
export function departmentalStandings(departments, sports, matches, season, sportId = null) {
  const h2h = new Set(sports.filter(isHeadToHead).map((s) => s.id))
  const rows = Object.fromEntries(departments.map((d) => [d, { department: d, p: 0, w: 0, d: 0, l: 0, pts: 0 }]))
  for (const m of results(matches, sportId, 'departmental')) {
    if (!h2h.has(m.sportId) || !rows[m.teamA] || !rows[m.teamB]) continue
    const o = outcome(m)
    if (!o) continue // played but no score entered
    const a = rows[m.teamA]
    const b = rows[m.teamB]
    a.p += 1
    b.p += 1
    if (o === 'W') { a.w += 1; b.l += 1 }
    else if (o === 'L') { b.w += 1; a.l += 1 }
    else { a.d += 1; b.d += 1 }
  }
  const win = Number(season?.pointsForWin ?? 3)
  const draw = Number(season?.pointsForDraw ?? 1)
  return Object.values(rows)
    .map((r) => ({ ...r, pts: r.w * win + r.d * draw }))
    .sort((x, y) => y.pts - x.pts || y.w - x.w || x.l - y.l || x.department.localeCompare(y.department))
    .map((r, i) => ({ ...r, rank: i + 1 }))
}

// "15:00" → "3:00 PM"
export function formatTime(t) {
  if (!t) return ''
  const [h, m] = t.split(':').map(Number)
  return `${((h + 11) % 12) + 1}:${String(m).padStart(2, '0')} ${h < 12 ? 'AM' : 'PM'}`
}

// ── Sample data (SAMPLE — replace with real teams and fixtures in the admin) ─
export function createSportsSeed(now = new Date()) {
  const day = (n) => new Date(now.getTime() + n * 86400000).toISOString().slice(0, 10)
  let id = 0
  const pid = () => `pl${++id}`
  const mid = () => `m${++id}`
  const roster = (list) => list.map(([name, position, department]) => ({ id: pid(), name, position, department }))

  const sports = [
    { id: 'football', name: 'Football', icon: 'soccer', scoring: 'goals', visible: true, roster: roster([
      ['Chukwuemeka Ilo', 'Goalkeeper', 'Physics'], ['Babatunde Adeyemi', 'Defender', 'Chemistry'],
      ['Seun Olaitan', 'Midfielder', 'Mathematics'], ['Emmanuel Okonkwo', 'Forward', 'Geology & Geophysics'],
      ['Yusuf Garba', 'Defender', 'Zoology'], ['Tunde Ajibade', 'Midfielder', 'Statistics'],
    ]) },
    { id: 'basketball', name: 'Basketball', icon: 'basketball', scoring: 'points', visible: true, roster: roster([
      ['Adewale Obi', 'Point Guard', 'Statistics'], ['Nnamdi Eze', 'Center', 'Physics'],
      ['Taiwo Akin', 'Small Forward', 'Biochemistry'], ['Rotimi Babs', 'Power Forward', 'Mathematics'],
      ['Kunle Ade', 'Shooting Guard', 'Chemistry'],
    ]) },
    { id: 'athletics', name: 'Athletics', icon: 'athletics', scoring: 'placing', visible: true, roster: roster([
      ['Sola Adekunle', '100m Sprinter', 'Physics'], ['Blessing Nwachukwu', 'Long Jump', 'Botany'],
      ['Musa Ibrahim', '800m', 'Statistics'],
    ]) },
    { id: 'badminton', name: 'Badminton', icon: 'badminton', scoring: 'sets', visible: true, roster: roster([
      ['Chioma Obi', 'Singles', 'Biochemistry'], ['Tunde Fashola', 'Doubles', 'Mathematics'],
    ]) },
    { id: 'volleyball', name: 'Volleyball', icon: 'volleyball', scoring: 'sets', visible: true, roster: roster([
      ['Amara Okafor', 'Setter', 'Zoology'], ['Dayo Adeleke', 'Spiker', 'Chemistry'],
    ]) },
    { id: 'table-tennis', name: 'Table Tennis', icon: 'table-tennis', scoring: 'sets', visible: true, roster: roster([
      ['Emeka Dibia', 'Singles', 'Physics'], ['Ngozi Eze', 'Doubles', 'Microbiology'],
    ]) },
  ]

  const inter = (sportId, opponent, date, scoreA, scoreB, extra = {}) => ({
    id: mid(), sportId, competition: 'inter-faculty', status: scoreA === null ? 'upcoming' : 'played',
    opponent, date: day(date), time: extra.time || '15:00', venue: extra.venue || 'OAU Sports Complex',
    stage: extra.stage || '', scoreA: scoreA ?? '', scoreB: scoreB ?? '', placing: extra.placing ?? '',
  })
  const dept = (sportId, teamA, teamB, date, scoreA, scoreB, extra = {}) => ({
    id: mid(), sportId, competition: 'departmental', status: scoreA == null ? 'upcoming' : 'played',
    teamA, teamB, date: day(date), time: extra.time || '16:00', venue: extra.venue || 'Main Bowl',
    stage: extra.stage || 'Group stage', scoreA: scoreA ?? '', scoreB: scoreB ?? '', placing: '',
  })

  const matches = [
    // Inter-faculty — results
    inter('football', 'Faculty of Law', -14, 3, 1, { venue: 'Main Bowl' }),
    inter('football', 'Faculty of Education', -21, 2, 0, { venue: 'Main Bowl' }),
    inter('football', 'Faculty of Technology', -28, 1, 1, { venue: 'Main Bowl' }),
    inter('football', 'Faculty of Arts', -35, 0, 2, { venue: 'Main Bowl' }),
    inter('basketball', 'Faculty of Technology', -16, 68, 54),
    inter('basketball', 'Faculty of Social Sciences', -23, 45, 60),
    inter('athletics', 'Inter-Faculty 100m Final', -19, '', '', { placing: 1, venue: 'Athletics Track', time: '10:00' }),
    inter('athletics', 'Inter-Faculty Long Jump', -26, '', '', { placing: 2, venue: 'Athletics Track', time: '11:00' }),
    inter('badminton', 'Faculty of Technology', -12, 2, 1, { venue: 'Sports Hall' }),
    inter('volleyball', 'Faculty of Arts', -17, 3, 1, { venue: 'Indoor Court' }),
    inter('table-tennis', 'Faculty of Law', -15, 3, 0, { venue: 'Sports Hall' }),
    // Inter-faculty — fixtures
    inter('football', 'Faculty of Social Sciences', 9, null, null, { venue: 'Main Bowl' }),
    inter('football', 'Faculty of Administration', 16, null, null, { venue: 'Main Bowl', time: '14:00' }),
    inter('basketball', 'Faculty of Arts', 12, null, null, { time: '16:00' }),
    inter('athletics', 'OAU Athletics Meet', 26, null, null, { venue: 'Athletics Track', time: '09:00' }),
    inter('badminton', 'Faculty of Social Sciences', 14, null, null, { venue: 'Sports Hall', time: '14:00' }),
    inter('volleyball', 'Faculty of Technology', 19, null, null, { venue: 'Indoor Court', time: '17:00' }),
    inter('table-tennis', 'Faculty of Education', 6, null, null, { venue: 'Sports Hall', time: '13:00' }),
    // Departmental Games — results
    dept('football', 'Physics', 'Chemistry', -3, 2, 1),
    dept('football', 'Mathematics', 'Statistics', -4, 0, 0),
    dept('football', 'Zoology', 'Botany', -5, 1, 3),
    dept('football', 'Microbiology', 'Biochemistry', -6, 2, 2),
    dept('basketball', 'Mathematics', 'Statistics', -5, 54, 61, { venue: 'Sports Complex' }),
    dept('basketball', 'Physics', 'Geology & Geophysics', -7, 48, 40, { venue: 'Sports Complex' }),
    dept('volleyball', 'Zoology', 'Botany', -8, 3, 2, { venue: 'Indoor Court' }),
    dept('table-tennis', 'Chemistry', 'Biochemistry', -9, 3, 1, { venue: 'Sports Hall' }),
    // Departmental Games — fixtures
    dept('football', 'Geology & Geophysics', 'Physics', 4),
    dept('football', 'Chemistry', 'Mathematics', 5),
    dept('basketball', 'Statistics', 'Biochemistry', 7, null, null, { venue: 'Sports Complex' }),
  ]

  return {
    season: {
      intro: 'Representing the Faculty of Science on every field, court and track.',
      pointsForWin: 3,
      pointsForDraw: 1,
    },
    sports,
    matches,
  }
}

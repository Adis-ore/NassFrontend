// Sports data for the website (sports, matches, season settings).
// Edited in the admin under "Sports". Until the backend is connected this uses the same
// SAMPLE data the admin starts with (see src/lib/sports.js).
import { createSportsSeed } from '../lib/sports'

export const { sports: SPORTS, matches: MATCHES, season: SEASON } = createSportsSeed()

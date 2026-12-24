// Faculty (NASS OAU) leadership — shown on the Executives page.
// Edited in the admin under "Faculty Leadership". Until the backend is connected, keep this in
// sync by hand. NOTE: names, emails and bios here are SAMPLE DATA.
import { EXCO_ROLES, HOUSE_LEADERSHIP_ROLES, ROLE_DUTIES } from './departments'
import { withLeadershipPhotos, FACULTY_PHOTO_OFFSET } from '../lib/samplePhotos'

// Faculty versions of role descriptions where they differ from a department's
const FACULTY_DUTIES = {
  President: 'Leads NASS OAU, chairs the faculty executive council and represents science students before the faculty and the university.',
  'Vice President': 'Supports the President, coordinates the faculty executive council and acts as President when needed.',
  'Editor-in-Chief': 'Leads the NASS press team and publishes the faculty magazine, bulletins and news.',
  'Director of Sports': 'Organises the NASS games and leads the faculty teams in inter-faculty sports.',
  'Director of Socials': 'Plans faculty-wide social events such as NASS Week, the dinner and awards night.',
}

const EXCOS = [
  ['Akinola Olawale', 'Physics', '400L'],
  ['Chisom Ihejirika', 'Biochemistry', '400L'],
  ['Taiwo Ogundimu', 'Mathematics', '300L'],
  ['Yusuf Adewale', 'Geology & Geophysics', '400L'],
  ['Rotimi Babatunde', 'Statistics', '400L'],
  ['Ifeoluwa Adeleke', 'Microbiology', '300L'],
  ['Amaka Nwachukwu', 'Chemistry', '300L'],
  ['Sola Makinde', 'Physics', '300L'],
  ['Hauwa Dankolo', 'Microbiology', '300L'],
  ['Kunle Ajibade', 'Botany', '300L'],
  ['Grace Etim', 'Zoology', '200L'],
  ['Ebuka Okoye', 'Chemistry', '200L'],
]

const HOUSE = [
  ['Oluwadamilare Ayeni', 'Statistics'],
  ['Mariam Sule', 'Zoology'],
  ['Tobiloba Fakunle', 'Botany'],
  ['Chukwuemeka Obi', 'Mathematics'],
]

const toEmail = (name) => `${name.split(' ').join('.')}@example.com`.toLowerCase()

export const faculty = {
  slug: 'faculty',
  name: 'NASS OAU',
  ...withLeadershipPhotos({
    excos: EXCO_ROLES.map(({ role }, i) => {
      const [name, department, level] = EXCOS[i]
      const first = name.split(' ')[0]
      return {
        role,
        name,
        department,
        level,
        email: toEmail(name),
        phone: null,
        photo: null,
        bio: `${first} is a ${level} ${department} student serving NASSITES across all nine departments as ${role}.`,
        duties: FACULTY_DUTIES[role] || ROLE_DUTIES[role],
      }
    }),
    houseLeaders: HOUSE_LEADERSHIP_ROLES.map((role, i) => {
      const [name, department] = HOUSE[i]
      return { role, name, department, email: toEmail(name), photo: null }
    }),
}, FACULTY_PHOTO_OFFSET),
}

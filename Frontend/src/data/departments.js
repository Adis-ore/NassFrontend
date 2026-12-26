// Single source of truth for departments — used by the home preview, Departments page,
// department detail pages and the footer. Sorted A–Z on export.
//
// NOTE: exco / house names and emails are SAMPLE DATA for layout only. Replace them with the
// real departmental executives and honourables (or load them from the backend once it exists).
import { withLeadershipPhotos } from '../lib/samplePhotos'
import {
  RiRadarLine,
  RiFlaskLine,
  RiCodeLine,
  RiVirusLine,
  RiPlantLine,
  RiBugLine,
  RiBarChart2Line,
  RiMicroscopeLine,
  RiEarthLine,
} from 'react-icons/ri'

export { CURRENT_SESSION } from './siteSettings'

// Ranking order: this is exactly how excos are listed on a department page (President first).
export const EXCO_ROLES = [
  { role: 'President', level: '400L' },
  { role: 'Vice President', level: '400L' },
  { role: 'General Secretary', level: '300L' },
  { role: 'Public Relations Officer', level: '300L' },
  { role: 'Financial Secretary', level: '300L' },
  { role: 'Editor-in-Chief', level: '300L' },
  { role: 'Treasurer', level: '300L' },
  { role: 'Director of Sports', level: '200L' },
  { role: 'Director of Socials', level: '200L' },
  { role: 'Librarian', level: '300L' },
  { role: 'Assistant General Secretary', level: '200L' },
  { role: 'Assistant Librarian', level: '200L' },
]

// Departmental House (legislative arm)
export const HOUSE_LEADERSHIP_ROLES = ['Speaker', 'Deputy Speaker', 'Clerk of the House', 'Chief Whip']
export const HONOURABLES_PER_DEPARTMENT = 5

const FIRST = ['Adebayo', 'Chiamaka', 'Oluwaseun', 'Ifeoma', 'Babatunde', 'Zainab', 'Tolulope', 'Emeka', 'Funmilayo', 'Ibrahim', 'Temitope', 'Ngozi', 'Damilola', 'Uche', 'Kehinde', 'Aisha', 'Segun', 'Adaeze', 'Yusuf', 'Bisola', 'Chinedu', 'Folake', 'Musa']
const LAST = ['Adeyemi', 'Okonkwo', 'Balogun', 'Eze', 'Ogunleye', 'Bello', 'Afolabi', 'Nwosu', 'Olatunji', 'Abubakar', 'Oyelaran', 'Chukwu', 'Adewale', 'Okafor', 'Ajayi', 'Ibekwe', 'Fashola', 'Danjuma', 'Akande', 'Obi', 'Ogundipe', 'Nnamdi', 'Lawal']

// Deterministic placeholder people. 23 names per list (a prime) gives up to 23 distinct
// names per department (12 excos + 4 house leaders + 5 honourables). Emails use example.com on purpose.
function samplePerson(seed, k) {
  const first = FIRST[(seed * 7 + k * 3) % FIRST.length]
  const last = LAST[(seed * 5 + k * 7) % LAST.length]
  return { name: `${first} ${last}`, email: `${first}.${last}@example.com`.toLowerCase() }
}

// What each office does — shown in the exco profile
export const ROLE_DUTIES = {
  President: 'Leads the association, chairs executive meetings and represents the department before NASS and the faculty.',
  'Vice President': 'Supports the President, coordinates the executive council and acts as President when needed.',
  'General Secretary': 'Keeps the records of the association, takes minutes and handles official correspondence.',
  'Public Relations Officer': 'Manages announcements, social media and communication between the executives and students.',
  'Financial Secretary': 'Collects dues, keeps the financial records and prepares the financial report.',
  'Editor-in-Chief': "Leads the press team and publishes the department's magazine, bulletins and news.",
  Treasurer: "Keeps the association's funds safe and makes approved payments.",
  'Director of Sports': 'Organises sporting activities and leads the department team at the NASS games.',
  'Director of Socials': 'Plans social events such as the departmental week, dinner and get-togethers.',
  Librarian: 'Gathers past questions, notes and other study materials for students.',
  'Assistant General Secretary': 'Assists the General Secretary with records, minutes and correspondence.',
  'Assistant Librarian': 'Assists the Librarian in collecting and sharing study materials.',
}

const INTERESTS = ['research and mentoring', 'student welfare', 'tech and innovation', 'debate and public speaking', 'community outreach', 'sports and fitness']

// Sample bio — replace with each exco's real profile
function sampleBio(name, level, deptName, k) {
  const first = name.split(' ')[0]
  return `${first} is a ${level} ${deptName} student with a keen interest in ${INTERESTS[k % INTERESTS.length]}. ` +
    `${first} wants every NASSITE in the department to feel heard and to have what they need to succeed.`
}

function sampleLeadership(seed, deptName) {
  let k = 0
  const excos = EXCO_ROLES.map(({ role, level }) => {
    const person = samplePerson(seed, k++)
    return {
      role,
      level,
      ...person,
      photo: null, // e.g. '/images/excos/physics/president.jpg'
      phone: null, // e.g. '+234 800 000 0000'
      bio: sampleBio(person.name, level, deptName, seed + k),
      duties: ROLE_DUTIES[role],
    }
  })
  const houseLeaders = HOUSE_LEADERSHIP_ROLES.map((role) => ({ role, ...samplePerson(seed, k++) }))
  const honourables = Array.from({ length: HONOURABLES_PER_DEPARTMENT }, () => samplePerson(seed, k++))
  return withLeadershipPhotos({ excos, houseLeaders, honourables }, seed - 1)
}

const NASS_LOGO = '/images/nass-logo.png'

const DEPARTMENTS = [
  {
    slug: 'biochemistry',
    name: 'Biochemistry',
    symbol: 'Bch',
    icon: RiMicroscopeLine,
    category: 'Biological Sciences',
    short: 'Chemistry of living organisms and biological molecules',
    desc: 'Where chemistry meets biology, investigating molecular mechanisms that power all living systems.',
    about: [
      'Biochemistry explores the chemical processes inside living things: how cells turn food into energy, how genes are copied and switched on, and how proteins fold and do their work.',
      'Students combine laboratory practicals with theory in enzymology, metabolism, molecular biology and clinical biochemistry, preparing for careers in health, pharmaceuticals, agriculture and research.',
    ],
    focus: ['Enzymology', 'Metabolism', 'Molecular Biology', 'Clinical Biochemistry', 'Nutritional Biochemistry'],
    students: 275,
    color: 'from-olive/10 to-surface',
  },
  {
    slug: 'botany',
    name: 'Botany',
    symbol: 'Bot',
    icon: RiPlantLine,
    category: 'Biological Sciences',
    short: 'Plant science: morphology, physiology, ecology and conservation',
    desc: 'Plant science encompassing morphology, physiology, ecology, and botanical conservation.',
    about: [
      'Botany is the study of plant life, from the structure of a single cell to whole forest ecosystems. Plants feed the world, clean our air and supply many of our medicines.',
      'Students study plant anatomy, physiology, taxonomy, ecology and genetics, with field trips and herbarium work, opening paths into agriculture, environmental management, conservation and biotechnology.',
    ],
    focus: ['Plant Physiology', 'Taxonomy', 'Ecology', 'Plant Genetics', 'Ethnobotany'],
    students: 195,
    color: 'from-olive/15 to-surface',
  },
  {
    slug: 'chemistry',
    name: 'Chemistry',
    symbol: 'Che',
    icon: RiFlaskLine,
    category: 'Physical Sciences',
    short: 'The science of matter, its properties, structure and reactions',
    desc: 'The central science bridging physics and biology, studying matter, its properties, structure, and reactions.',
    about: [
      'Chemistry is the central science. It explains what substances are made of, how they behave and how they change. It connects physics to biology, medicine, engineering and industry.',
      'Students train in organic, inorganic, physical and analytical chemistry with extensive lab work, preparing for careers in petroleum, pharmaceuticals, manufacturing, environmental science and research.',
    ],
    focus: ['Organic Chemistry', 'Inorganic Chemistry', 'Physical Chemistry', 'Analytical Chemistry', 'Industrial Chemistry'],
    students: 290,
    color: 'from-olive/10 to-surface',
  },
  {
    slug: 'geology-geophysics',
    name: 'Geology & Geophysics',
    symbol: 'G&G',
    icon: RiEarthLine,
    category: 'Physical Sciences',
    short: "Earth's structure, rock formations, seismology and geomagnetism",
    desc: "Studying Earth's structure and physical properties, from rock formations and fossils to seismology and geomagnetism.",
    about: [
      "Geology and Geophysics study the Earth itself: the rocks beneath our feet, how mountains and basins form, and the physical forces that shape the planet's interior.",
      'Students learn mineralogy, petrology, structural geology and geophysical methods through lectures and field mapping, leading to careers in mining, oil and gas, groundwater, engineering geology and environmental work.',
    ],
    focus: ['Mineralogy & Petrology', 'Structural Geology', 'Seismology', 'Hydrogeology', 'Exploration Geophysics'],
    students: 415,
    color: 'from-olive/25 to-surface',
  },
  {
    slug: 'mathematics',
    name: 'Mathematics',
    symbol: 'Mat',
    icon: RiCodeLine,
    category: 'Physical Sciences',
    short: 'The abstract language underlying all scientific disciplines',
    desc: 'The abstract language of the universe, from pure theory to applied mathematics powering every science.',
    about: [
      'Mathematics is the language of science. It provides the tools every other discipline uses to model, measure and reason about the world.',
      'Students cover analysis, algebra, differential equations, numerical methods and mathematical modelling, building problem-solving skills valued in finance, data science, engineering, teaching and research.',
    ],
    focus: ['Real & Complex Analysis', 'Abstract Algebra', 'Differential Equations', 'Numerical Analysis', 'Mathematical Modelling'],
    students: 260,
    color: 'from-gold/20 to-surface',
  },
  {
    slug: 'microbiology',
    name: 'Microbiology',
    symbol: 'Mcb',
    icon: RiVirusLine,
    category: 'Biological Sciences',
    short: 'Microorganisms that shape our world, from pathogens to probiotics',
    desc: 'Studying microorganisms that shape our world, from pathogens to probiotics and bioremediation.',
    about: [
      'Microbiology studies the organisms too small to see: bacteria, viruses, fungi and more. They cause disease, but they also make our food, clean our environment and produce medicines.',
      'Students learn microbial physiology, immunology, medical, food and industrial microbiology through hands-on lab work, preparing for careers in healthcare, public health, food production and biotechnology.',
    ],
    focus: ['Medical Microbiology', 'Immunology', 'Food Microbiology', 'Industrial Microbiology', 'Environmental Microbiology'],
    students: 280,
    color: 'from-gold/15 to-surface',
  },
  {
    slug: 'physics',
    name: 'Physics',
    symbol: 'Phy',
    icon: RiRadarLine,
    category: 'Physical Sciences',
    short: 'Exploring the fundamental laws governing matter and energy',
    desc: 'Exploring fundamental laws governing matter, energy, space, and time through theoretical and experimental approaches.',
    about: [
      'Physics asks the most fundamental questions: what is matter made of, how do energy and forces behave, and how did the universe come to be?',
      'Students study mechanics, electromagnetism, quantum physics, thermodynamics and electronics with theory and experiments, leading to careers in energy, electronics, telecoms, data science, teaching and research.',
    ],
    focus: ['Quantum Mechanics', 'Electromagnetism', 'Solid State Physics', 'Electronics', 'Astrophysics'],
    students: 340,
    color: 'from-gold/20 to-surface',
  },
  {
    slug: 'statistics',
    name: 'Statistics',
    symbol: 'Sta',
    icon: RiBarChart2Line,
    category: 'Physical Sciences',
    short: 'The science of data: analysis, inference and decisions under uncertainty',
    desc: 'The science of data: collection, analysis, interpretation, and decision-making under uncertainty.',
    about: [
      'Statistics is the science of learning from data. It helps governments, businesses and scientists make sound decisions when the facts are uncertain.',
      'Students learn probability, statistical inference, sampling, regression and data analysis with software, preparing for careers in data science, finance, insurance, public health and research.',
    ],
    focus: ['Probability Theory', 'Statistical Inference', 'Sampling Methods', 'Regression Analysis', 'Data Science'],
    students: 245,
    color: 'from-gold/15 to-surface',
  },
  {
    slug: 'zoology',
    name: 'Zoology',
    symbol: 'Zoo',
    icon: RiBugLine,
    category: 'Biological Sciences',
    short: 'Animal biology: behaviour, physiology, ecology and conservation',
    desc: 'Animal biology, from invertebrates to mammals, behaviour, physiology, ecology, and conservation.',
    about: [
      'Zoology is the study of animal life, from tiny insects to large mammals, covering how animals are built, how they behave and how they interact with their environment.',
      'Students study animal physiology, entomology, parasitology, ecology and wildlife conservation through lectures, labs and field work, leading to careers in conservation, public health, fisheries and research.',
    ],
    focus: ['Animal Physiology', 'Entomology', 'Parasitology', 'Ecology', 'Wildlife Conservation'],
    students: 210,
    color: 'from-gold/20 to-surface',
  },
]

export const departments = DEPARTMENTS
  .slice()
  .sort((a, b) => a.name.localeCompare(b.name))
  .map((dept, i) => ({
    ...dept,
    num: String(i + 1).padStart(2, '0'),
    programme: `B.Sc. (Hons) ${dept.name}`,
    // Badge on cards and the department page: 'logo' or 'icon' (set per department in the admin).
    // Every department uses the NASS logo for now — swap in its own, e.g. '/images/departments/physics.png'.
    logo: NASS_LOGO,
    mark: 'logo',
    ...sampleLeadership(i + 1, dept.name),
  }))

export const CATEGORIES = [...new Set(departments.map((d) => d.category))].sort()

export function getDepartment(slug) {
  return departments.find((d) => d.slug === slug)
}

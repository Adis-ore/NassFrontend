// About page copy. Edit freely — this is DRAFT wording written for the site, not official NASS text.
// Check the mission, vision and badge descriptions with the executives before going live.

export const MOTTO = 'Science for Research and Integrated Development'

export const INTRO = [
  'The Nigerian Association of Science Students (NASS), OAU chapter, is the umbrella body for every science student at Obafemi Awolowo University, Ile-Ife. Every student in the Faculty of Science is a NASSITE.',
  'NASS speaks for science students, supports them through their studies and brings the faculty together, from the classroom and the laboratory to the sports field and the social calendar.',
]

export const MISSION =
  'To promote academic excellence, protect the welfare of science students and build a united community of NASSITES across every department of the Faculty of Science.'

export const VISION =
  'A faculty where every science student is supported to learn, research and lead, and graduates ready to shape Nigeria and the world through science.'

export const VALUES = [
  { title: 'Excellence', desc: 'We hold ourselves to high academic standards and celebrate those who reach them.' },
  { title: 'Integrity', desc: 'We lead honestly, account for our decisions and serve every NASSITE fairly.' },
  { title: 'Unity', desc: 'Nine departments, one association. We work across disciplines and look out for each other.' },
  { title: 'Service', desc: 'Our leaders are elected to serve students, the faculty and the wider community.' },
]

// What NASS does — each links to the part of the site that shows it
export const PILLARS = [
  { key: 'academics', title: 'Academics', desc: 'Past questions, lecture notes and study materials in the NASS App, plus quizzes, symposia and tutorials.', to: '/resources', cta: 'Study resources' },
  { key: 'events', title: 'Events & Socials', desc: 'NASS Week, the annual dinner and awards night, social nights and career fairs throughout the session.', to: '/events', cta: 'See events' },
  { key: 'sports', title: 'Sports', desc: 'The departmental games and faculty teams that represent science in inter-faculty competitions.', to: '/sports', cta: 'Results & fixtures' },
  { key: 'voice', title: 'Representation', desc: 'Elected executives and the Leadership of the House carry student concerns to the faculty and the university.', to: '/executives', cta: 'Meet the leaders' },
  { key: 'media', title: 'News & Media', desc: 'The NASS press team reports on faculty life, research wins and announcements on the blog.', to: '/blog', cta: 'Read the blog' },
  { key: 'alumni', title: 'Alumni Network', desc: 'Graduated NASSITES who mentor current students and open doors after graduation.', to: '/alumni', cta: 'Meet our alumni' },
]

// What's on the badge (see public/images/nass-logo.png)
export const BADGE_PARTS = [
  { title: 'The flask', desc: 'The laboratory sciences: chemistry, biochemistry and microbiology.' },
  { title: 'y = mx + c', desc: 'Mathematics and statistics, the language every science is written in.' },
  { title: 'The apparatus and DNA', desc: 'Physics, geology and the life sciences, from instruments to the code of life.' },
  { title: 'The island and the animal', desc: 'The natural world studied in botany and zoology.' },
]

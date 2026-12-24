// Background photo spots. Drop JPGs into public/images/bg/ with these names and they appear on the
// site; a missing photo simply falls back to the plain design. See public/images/bg/README.md.
const BG = '/images/bg'

export const HERO_BG = {
  home: `${BG}/home-hero.jpg`,
  about: `${BG}/about.jpg`,
  departments: `${BG}/departments.jpg`,
  events: `${BG}/events.jpg`,
  blog: `${BG}/blog.jpg`,
  executives: `${BG}/executives.jpg`,
  resources: `${BG}/resources.jpg`,
  sports: `${BG}/sports.jpg`,
  gallery: `${BG}/gallery.jpg`,
  alumni: `${BG}/alumni.jpg`,
  contact: `${BG}/contact.jpg`,
  newsletter: `${BG}/newsletter.jpg`,
  getInvolved: `${BG}/get-involved.jpg`,
}

// Each department page tries its own photo first, then the general departments photo
export const departmentBg = (slug) => [`${BG}/departments/${slug}.jpg`, HERO_BG.departments]

// Credits shown on the page for photos whose licence requires it (see public/images/bg/CREDITS.md)
export const HERO_CREDITS = {
  sports: { label: 'Soft Work Photography, CC BY-SA 4.0', href: 'https://commons.wikimedia.org/wiki/File:Agege_Football_Stadium.jpg' },
}

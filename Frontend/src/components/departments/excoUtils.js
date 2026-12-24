// Helpers shared by the exco cards and the exco profile modal

export function initials(name) {
  return name.split(' ').map((p) => p[0]).slice(0, 2).join('').toUpperCase()
}

// Matching layoutIds let framer-motion morph a card into the profile modal and back
export const cardLayoutId = (dept, role) => `exco-card-${dept.slug}-${role}`
export const avatarLayoutId = (dept, role) => `exco-avatar-${dept.slug}-${role}`

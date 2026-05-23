export const MEMBER_PALETTE = [
  ['#001A4F', '#1E3A8A'],
  ['#6366F1', '#818CF8'],
  ['#EC4899', '#F472B6'],
  ['#F59E0B', '#FBBF24']
]

export function gradientFor(index) {
  const [a, b] = MEMBER_PALETTE[index % MEMBER_PALETTE.length]
  return `linear-gradient(135deg, ${a} 0%, ${b} 100%)`
}

export function solidFor(index) {
  return MEMBER_PALETTE[index % MEMBER_PALETTE.length][0]
}

export function initials(name) {
  return name
    .split(/\s+/)
    .map(part => part[0])
    .filter(Boolean)
    .slice(0, 2)
    .join('')
    .toUpperCase()
}

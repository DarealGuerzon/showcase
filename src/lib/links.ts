export const LINKS = {
  github: 'https://github.com/DarealGuerzon',
  linkedin: 'https://linkedin.com/in/daryl-guerzon',
  email: 'mailto:guerzondaryl25@gmail.com?subject=Hello%20from%20your%20portfolio',
  emailAddress: 'guerzondaryl25@gmail.com',
  cv: '/Daryl_Guerzon_Resume.pdf',
} as const

// Prefilled subjects so emails from the site arrive sorted (filter on "[Role]" / "[Project]" in Gmail).
export const mailto = (subject: string) => `mailto:${LINKS.emailAddress}?subject=${encodeURIComponent(subject)}`

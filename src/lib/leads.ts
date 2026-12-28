// Shared by the lead form (labels, placeholders) and /api/lead (validation).
export const TOPICS = {
  quote: { label: 'Quote for a build', prompt: 'What are you building? Rough scope, timeline and budget help.' },
  consult: { label: 'Consultation call', prompt: 'What do you want to talk through? Suggest a few times (Philippine time).' },
  hiring: { label: 'Hiring for a role', prompt: 'Role, team and a link to the job post, if there is one.' },
  other: { label: 'Something else', prompt: 'What is on your mind?' },
} as const

export type Topic = keyof typeof TOPICS

export const LEAD_LIMITS = { name: 100, email: 200, company: 120, message: 3000, source: 200 } as const
export const MIN_MESSAGE = 10

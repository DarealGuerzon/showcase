export type Chapter = 'production' | 'client' | 'lab'

// value is rendered big; a leading integer (e.g. "9,400+") counts up on entry.
export interface Outcome {
  value: string
  label: string
}

export interface Project {
  id: string
  chapter: Chapter
  // Title and description may contain [[client]], rendered as a redaction bar.
  title: string
  typeLabel: string
  period?: string
  status?: string
  description: string
  decisions?: string[]
  stack: string[]
  outcomes: Outcome[]
  isPeak?: boolean
  credential?: string
  liveUrl?: string
  repoUrl?: string
  codePrivateNote?: string
}

export interface Service {
  id: string
  title: string
  engagement: string
  description: string
}

export interface SkillGroup {
  category: string
  skills: string[]
}

import { Bricolage_Grotesque, JetBrains_Mono } from 'next/font/google'

// Display and text: one grotesk whose optical sizes hold from 168px names to 15px body.
export const bricolage = Bricolage_Grotesque({
  subsets: ['latin'],
  variable: '--font-display',
  weight: 'variable',
})

// Release metadata only: tags, dates, versions, statuses. Never body copy.
export const jetbrains = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  weight: ['400', '600'],
})

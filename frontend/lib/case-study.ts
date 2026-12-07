import {stegaClean} from 'next-sanity'

import {formatMonthYear} from '@/lib/format'

/** "Live", "Archived", "Launching Mar 2027" or "In progress", for StatusBadge. */
export function caseStudyStatusLabel(
  status: string | null | undefined,
  launchDate: string | null | undefined,
): string {
  const clean = stegaClean(status)
  if (clean === 'live') return 'Live'
  if (clean === 'archived') return 'Archived'
  const launch = formatMonthYear(stegaClean(launchDate))
  return launch ? `Launching ${launch}` : 'In progress'
}

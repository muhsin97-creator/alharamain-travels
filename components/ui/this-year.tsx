'use client'

import { useSyncExternalStore } from 'react'

const never = () => () => {}

// The year on the visitor's own clock. Pages are built ahead of time, so a plain date would still say
// last year in January, and disagree with the browser on pages that run in it. BUILD_YEAR is fixed in
// next.config: working the starting year out here would give the visitor's year, not the page's.
export function ThisYear() {
  return <>{useSyncExternalStore(never, () => String(new Date().getFullYear()), () => process.env.BUILD_YEAR ?? '')}</>
}

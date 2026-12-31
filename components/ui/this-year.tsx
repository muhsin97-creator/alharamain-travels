'use client'

import { useSyncExternalStore } from 'react'

const never = () => () => {}

// The year on the visitor's own clock. Pages are built ahead of time, so a plain date would still say
// last year in January, and disagree with the browser on pages that run in it.
export function ThisYear({ built }: { built: number }) {
  return <>{useSyncExternalStore(never, () => new Date().getFullYear(), () => built)}</>
}

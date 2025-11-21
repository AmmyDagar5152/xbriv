'use client'

import { memo } from 'react'

interface Sactivity {
  status: 'Active' | 'Paused'
}

const Status = memo(function StatusBadge({ status }: Sactivity) {
  const isActive = status === 'Active'

  return (
    <span
      className={`inline-flex items-center text-white stats  bg-black p-2 rounded-2xl   px-3 py-1 text-xs font-medium ${
        isActive
          ? 'bg-success/20 text-success'
          : 'bg-warning/20 text-warning'
      }`}
      role="status"
      aria-label={`Campaign status: ${status}`}
    >
      {status}
    </span>
  )
})

export default Status

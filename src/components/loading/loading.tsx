import React from 'react'

export function Loader() {
  return (
    <div className="w-full h-[56px] rounded-[8px] px-4 flex items-center justify-center bg-white">
      <div className="flex items-center gap-2">
        <span className="transport-dot" />
        <span className="transport-dot" />
        <span className="transport-dot" />
      </div>
    </div>
  )
}

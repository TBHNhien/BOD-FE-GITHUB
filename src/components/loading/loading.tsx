import React from 'react'

export function Loader() {
  return (
    <div className="w-full h-[56px] border rounded-[8px] border-[#E5E5E5] px-4 flex items-center justify-center bg-white">
      <div className="flex items-center gap-2">
        <span className="transport-dot" />
        <span className="transport-dot" />
        <span className="transport-dot" />
      </div>
    </div>
  )
}

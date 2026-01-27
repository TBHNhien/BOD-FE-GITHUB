import React from 'react'

export function Loader() {
  return (
    <div className="absolute inset-0 flex items-center justify-center gap-2 bg-transparent">
      <div className="absolute z-40 h-[98%] w-full rounded-md bg-gray-f8/60"></div>
      <div className="table-loader absolute z-50"></div>
    </div>
  )
}

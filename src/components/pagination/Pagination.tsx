"use client"
import { ChevronRight } from 'lucide-react'
import React, { useEffect, useState } from 'react'

interface Props {
    totalPages: number,
    onChange?: (page: number) => void
}

const Pagination = (props: Props) => {
    const { totalPages, onChange } = props;
    const [currentPage, setCurrentPage] = useState(1)
    useEffect(() => {
        onChange?.(currentPage)
    }, [currentPage, onChange])
  return (
    <div className="flex items-center gap-4 my-8">
            {[...Array(totalPages)].map((_, i) => {
                const page = i + 1;
                return (
                    <button 
                        key={page}
                        onClick={() => setCurrentPage(page)}
                        className={`w-8 h-8 rounded-full text-xm flex items-center justify-center transition-colors duration-200 ${
                            currentPage === page ? "bg-gray-700 text-white" : "text-gray-700"
                        }`}
                    >
                        {page}
                    </button>
                )
            })}
            <button
                onClick={() => setCurrentPage((prev) => Math.min(prev + 1, 5))}
                className="w-8 h-8 rounded-full border bg-white shadow-paginate hover:bg-none border-gray-300 flex items-center justify-center text-gray-700 hover:bg-gray-100"
            >
                <ChevronRight size={16} className='hover:bg-none outline-none'/>
            </button>
    </div>
  )
}

export default Pagination

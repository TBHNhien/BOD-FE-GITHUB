'use client'

import { useEffect } from 'react'

export default function IOSInputZoom() {
    useEffect(() => {
        const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)

        if (!isIOS) 
            return

        const viewport = document.querySelector('meta[name="viewport"]')
        if (!viewport) 
            return

        const originalContent = viewport.getAttribute('content') || 'width=device-width, initial-scale=1'

        const onFocusIn = (e: Event) => {
            const target = e.target as HTMLElement | null
            if (!target) 
                return

            const tag = target.tagName
            const isFormField =
                tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT'

            if (!isFormField) 
                return

            viewport.setAttribute(
                'content',
                'width=device-width, initial-scale=1, maximum-scale=1'
            )
        }

        const onFocusOut = () => {
            viewport.setAttribute('content', originalContent)
        }

            document.addEventListener('focusin', onFocusIn)
            document.addEventListener('focusout', onFocusOut)

        return () => {
            document.removeEventListener('focusin', onFocusIn)
            document.removeEventListener('focusout', onFocusOut)
            viewport.setAttribute('content', originalContent)
        }
    }, [])

  return null
}
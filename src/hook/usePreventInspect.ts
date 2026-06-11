'use client'
import { useEffect } from 'react'
type UsePreventInspectOptions = {
  disabled?: boolean
  preventContextMenu?: boolean
  preventRightClick?: boolean
  preventDevtoolsShortcuts?: boolean
}
export const usePreventInspect = (options?: UsePreventInspectOptions) => {
    const {
        disabled = false,
        preventContextMenu = true,
        preventRightClick = true,
        preventDevtoolsShortcuts = true,
    } = options || {}

    useEffect(() => {
        if (disabled) 
            return

        const handleContextMenu = (event: MouseEvent) => {
            if (!preventContextMenu) 
                return
            event.preventDefault()
        }

        const handleMouseDown = (event: MouseEvent) => {
            if (!preventRightClick) 
                return

            if (event.button === 2) {
                event.preventDefault()
            }
        }

        const handleKeyDown = (event: KeyboardEvent) => {
            if (!preventDevtoolsShortcuts) 
                return

            const key = event.key.toLowerCase()
            const hasModifier = event.ctrlKey || event.metaKey

            if (event.key === 'F12') {
                event.preventDefault()
                return
            }

            if (hasModifier && event.shiftKey && ['i', 'j', 'c'].includes(key)) {
                event.preventDefault()
                return
            }

            if (hasModifier && key === 'u') {
                event.preventDefault()
            }
        }

        document.addEventListener('contextmenu', handleContextMenu)
        document.addEventListener('mousedown', handleMouseDown)
        window.addEventListener('keydown', handleKeyDown)

        return () => {
            document.removeEventListener('contextmenu', handleContextMenu)
            document.removeEventListener('mousedown', handleMouseDown)
            window.removeEventListener('keydown', handleKeyDown)
        }
    }, [disabled, preventContextMenu, preventRightClick, preventDevtoolsShortcuts])
}
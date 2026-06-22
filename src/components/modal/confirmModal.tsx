'use client'

import React, { type ReactNode } from 'react'
import { Dialog, DialogContent } from '@/components/ui/dialog'
import { Button, type ButtonProps } from '@/components/ui/button'

type ConfirmDialogProps = {
    open: boolean
    title?: string
    content: ReactNode
    okText?: string
    cancelText?: string
    onOk?: () => void | Promise<void>
    onClose?: () => void
    okButtonProps?: ButtonProps
    cancelButtonProps?: ButtonProps
}

export function ConfirmDialog({
    open,
    title = 'Đăng xuất tài khoản?',
    content,
    okText = 'Đồng ý',
    cancelText = 'Hủy',
    onOk,
    onClose,
    okButtonProps,
    cancelButtonProps,
}: ConfirmDialogProps) {
    return (
        <Dialog open={open} onOpenChange={(v) => !v && onClose?.()}>
            <DialogContent className="w-[calc(100vw-32px)] max-w-[512px] min-h-[156px] rounded-2xl border-0 px-4 py-4 sm:px-6 sm:py-5 shadow-lg [&>button:last-child]:hidden">
                <div className="space-y-4">
                    <h2 className="text-left text-lg font-semibold text-[#0A0A0A]">
                        {title}
                    </h2>

                    <p className="text-left text-sm text-[#4B5563]">
                        {content}
                    </p>

                    <div className="mt-4 flex justify-end gap-3">
                        <Button
                            type="button"
                            variant={cancelButtonProps?.variant ?? 'outline'}
                            onClick={(e) => {
                                e.stopPropagation()    
                                onClose?.()
                            }}
                            {...cancelButtonProps}
                        >
                            {cancelText}
                        </Button>

                        <Button
                            type="button"
                            variant={okButtonProps?.variant ?? 'default'}
                            onClick={onOk}
                            {...okButtonProps}
                        >
                            {okText}
                        </Button>
                    </div>
                </div>
            </DialogContent>
        </Dialog>
    )
}
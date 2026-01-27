'use client'

import { useTranslations } from 'next-intl'

import { Button } from '@/components/ui/button' // Thêm component Button nếu cần
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'

interface AlertModalProps {
  isOpen: boolean
  onClose: () => void
  onConfirm: () => void
  loading: boolean
  type: 'delete' | 'validate'
}

export const AlertModal: React.FC<AlertModalProps> = ({
  isOpen,
  onClose,
  onConfirm,
  loading,
  type,
}) => {
  const t = useTranslations('Common')

  const title =
    type === 'delete' ? t('deleteConfirmation') : t('validateConfirmation')
  const description =
    type === 'delete'
      ? t('deleteDescriptionConfirmation')
      : t('validateDescriptionConfirmation')

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle className="mt-8 pb-4">{title}</DialogTitle>
        </DialogHeader>{' '}
        <DialogDescription className="text-sm text-gray-500">
          {description}
        </DialogDescription>
        <div className="mt-6 flex justify-end space-x-4">
          <Button variant="ghost" onClick={onClose} disabled={loading}>
            Cancel
          </Button>
          <Button variant={'default'} onClick={onConfirm} disabled={loading}>
            {loading ? 'Processing...' : 'Confirm'}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}

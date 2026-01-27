import { Button } from '@/components/ui/button'
import { Icons } from '@/components/icons'

export default function DownloadIconButton(props: any) {
  return (
    <Button size="icon" variant="secondary" className="rounded-full" {...props}>
      <Icons.download />
    </Button>
  )
}

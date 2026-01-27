import { Button } from '@/components/ui/button'
import { Icons } from '@/components/icons'

export default function AddButtonIcon(props: any) {
  
  return (
    <Button
      {...props}
      size="icon"
      className="rounded-full"
    >
      <Icons.add />
    </Button>
  )
}

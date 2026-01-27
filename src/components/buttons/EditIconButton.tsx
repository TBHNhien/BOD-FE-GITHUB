import { Button } from '@/components/ui/button'
import { Icons } from '@/components/icons'

export default function EditIconButton(props: any) {
  return (
    <Button size="icon" variant="secondary" className="rounded-full" {...props} disabled={props.disabled}>
      <Icons.edit />
    </Button>
  )
}

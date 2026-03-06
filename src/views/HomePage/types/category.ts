export interface Category {
  name: string
  description: string
  code: string
  image: string | null
  priority: number
  id: number
  no: number
  creatorId: number
  editorId: number | null
  createdAt: string
  editedAt: string
  creator: any
  editor: any
}
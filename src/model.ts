export interface INoteInfo {
  _id: string
  notebookID: string
  title: string
  taskNumber: number
  finishTaskNumber: number
  inTrash: boolean
  isMark?: boolean
  isPinned?: boolean
  createDate: number
  updateDate: number
  trashData?: number
  tags?: string[]
  imageUrls?: string[]
  uncategorized?: boolean
  content?: string
}

export interface INoteBookInfo {
  _id: string
  name: string
  createData: number
  isDefault: boolean
  sortNumber?: number
  parentID?: string // notebook can be nest, parentID is parent notebook's _id
  isFold?: boolean
  local: boolean
  isDailyNoteFolder: boolean // if this notebook is a daily note folder
}

export  interface INoteInfoMeta extends Omit<INoteInfo, 'content'> {
  local: boolean
}

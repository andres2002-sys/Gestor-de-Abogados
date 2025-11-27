export type CaseState = 'Nuevo' | 'En progreso' | 'Pendiente' | 'Completado' | 'Archivado'

export interface CaseItem {
  id?: string
  title: string
  clientId: string
  lawyerId?: string
  assistants?: string[]
  state: CaseState
  createdAt?: string
  updatedAt?: string
  documents?: Array<{ id: string; name: string; url?: string }>
  tasks?: Array<{ id: string; title: string; done: boolean }>
}

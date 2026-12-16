export const WORK_ORDER_STATUSES = [
  'new',
  'scheduled',
  'in_progress',
  'done',
  'cancelled',
] as const

export type WorkOrderStatus = (typeof WORK_ORDER_STATUSES)[number]

export const WORK_ORDER_PRIORITIES = ['low', 'normal', 'high'] as const

export type WorkOrderPriority = (typeof WORK_ORDER_PRIORITIES)[number]

export type Customer = {
  id: string
  name: string
  city: string
}

export type Technician = {
  id: string
  name: string
}

export type LineItem = {
  description: string
  quantity: number
  unitPrice: number
}

export type WorkOrder = {
  id: string
  code: string
  title: string
  customerId: string
  assigneeId: string | null
  status: WorkOrderStatus
  priority: WorkOrderPriority
  createdAt: string
  dueDate: string
  estimatedHours: number
  items: LineItem[]
}

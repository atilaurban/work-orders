import type { WorkOrder } from './types'

export async function fetchWorkOrders(): Promise<WorkOrder[]> {
  const response = await fetch('/api/work-orders')
  if (!response.ok) {
    throw new Error(`Failed to load work orders (${response.status})`)
  }
  return response.json()
}

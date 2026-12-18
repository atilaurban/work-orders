import { useQuery } from '@tanstack/react-query'
import { fetchWorkOrders } from '../../api/workOrders'

export function useWorkOrders() {
  return useQuery({
    queryKey: ['work-orders'],
    queryFn: fetchWorkOrders,
  })
}

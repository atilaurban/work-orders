import { useWorkOrders } from './useWorkOrders'
import { WorkOrderTable } from './WorkOrderTable'

export function WorkOrderListPage() {
  const { data, isPending, isError, error } = useWorkOrders()

  if (isPending) return <p className="p-6">Loading…</p>
  if (isError) return <p className="p-6 text-red-600">{error.message}</p>

  return (
    <main className="p-6">
      <h1 className="text-2xl font-bold">Work Orders</h1>
      <WorkOrderTable orders={data} />
    </main>
  )
}

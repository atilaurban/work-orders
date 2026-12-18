import { useWorkOrders } from './features/work-orders/useWorkOrders'
import { WorkOrderTable } from './features/work-orders/WorkOrderTable'

function App() {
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

export default App

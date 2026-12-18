import { useWorkOrders } from './features/work-orders/useWorkOrders'

function App() {
  const { data, isPending, isError, error } = useWorkOrders()

  if (isPending) return <p className="p-6">Loading…</p>
  if (isError) return <p className="p-6 text-red-600">{error.message}</p>

  return (
    <main className="p-6">
      <h1 className="text-2xl font-bold">Work Orders</h1>
      <ul>
        {data.map((order) => (
          <li key={order.id}>
            {order.code} – {order.title}
          </li>
        ))}
      </ul>
    </main>
  )
}

export default App

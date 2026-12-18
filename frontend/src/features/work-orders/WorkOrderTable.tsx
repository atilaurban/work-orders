import type { WorkOrder } from '../../api/types'
import { StatusBadge } from './StatusBadge'

type Props = {
  orders: WorkOrder[]
}

export function WorkOrderTable({ orders }: Props) {
  return (
    <table className="w-full text-left text-sm">
      <thead>
        <tr className="border-b">
          <th className="py-2">Code</th>
          <th className="py-2">Title</th>
          <th className="py-2">Status</th>
          <th className="py-2">Priority</th>
          <th className="py-2">Due date</th>
        </tr>
      </thead>
      <tbody>
        {orders.map((order) => (
          <tr key={order.id} className="border-b">
            <td className="py-2">{order.code}</td>
            <td className="py-2">{order.title}</td>
            <td className="py-2">
              <StatusBadge status={order.status} />
            </td>
            <td className="py-2">{order.priority}</td>
            <td className="py-2">
              {new Date(order.dueDate).toLocaleDateString('en-GB')}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}

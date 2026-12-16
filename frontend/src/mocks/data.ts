import { faker } from '@faker-js/faker'
import type { Customer, Technician, WorkOrder } from '../api/types'
import { WORK_ORDER_STATUSES, WORK_ORDER_PRIORITIES } from '../api/types'

faker.seed(42)

export const customers: Customer[] = Array.from({ length: 15 }, () => ({
  id: faker.string.uuid(),
  name: faker.company.name(),
  city: faker.location.city(),
}))

export const technicians: Technician[] = Array.from({ length: 6 }, () => ({
  id: faker.string.uuid(),
  name: faker.person.fullName(),
}))

export const workOrders: WorkOrder[] = Array.from({ length: 200 }, (_, i) => {
  const createdAt = faker.date.past({ years: 1 })

  return {
    id: faker.string.uuid(),
    code: `WO-2026-${String(i + 1).padStart(4, '0')}`,
    title: faker.helpers.arrayElement([
      'Boiler repair',
      'Electrical inspection',
      'Window replacement',
      'Roof leak fix',
      'HVAC maintenance',
    ]),
    customerId: faker.helpers.arrayElement(customers).id,
    assigneeId:
      faker.helpers.maybe(() => faker.helpers.arrayElement(technicians).id, {
        probability: 0.8,
      }) ?? null,
    status: faker.helpers.arrayElement(WORK_ORDER_STATUSES),
    priority: faker.helpers.arrayElement(WORK_ORDER_PRIORITIES),
    createdAt: createdAt.toISOString(),
    dueDate: faker.date.soon({ days: 30, refDate: createdAt }).toISOString(),
    estimatedHours: faker.number.int({ min: 1, max: 16 }),
    items: Array.from({ length: faker.number.int({ min: 1, max: 4 }) }, () => ({
      description: faker.commerce.productName(),
      quantity: faker.number.int({ min: 1, max: 10 }),
      unitPrice: faker.number.int({ min: 1000, max: 50000 }),
    })),
  }
})

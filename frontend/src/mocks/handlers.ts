import { http, HttpResponse, delay } from 'msw'
import { workOrders } from './data'

export const handlers = [
  http.get('/api/work-orders', async () => {
    await delay()
    return HttpResponse.json(workOrders)
  }),
]

import { Route, Routes } from 'react-router'
import { WorkOrderListPage } from './features/work-orders/WorkOrderListPage'

function App() {
  return (
    <Routes>
      <Route path="/" element={<WorkOrderListPage />} />
    </Routes>
  )
}

export default App

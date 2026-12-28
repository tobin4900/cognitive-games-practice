import { BrowserRouter } from 'react-router-dom'
import AppRoutes from './AppRoutes.jsx'

export default function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <AppRoutes />
    </BrowserRouter>
  )
}

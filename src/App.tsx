import { Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'
import HomePage from './pages/HomePage'
import RamaisPage from './pages/RamaisPage'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="ramais" element={<RamaisPage />} />
      </Route>
    </Routes>
  )
}

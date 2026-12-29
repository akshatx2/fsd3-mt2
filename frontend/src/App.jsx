
import { BrowserRouter, Routes, Route } from 'react-router-dom'

import Navbar from './components/Navbar'
import Dashboard from './pages/Dashboard'
import ReportItem from './pages/ReportItem'
import BrowseItems from './pages/BrowseItems'
import ItemDetails from './pages/ItemDetails'

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <main className="container">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/report" element={<ReportItem />} />
          <Route path="/browse" element={<BrowseItems />} />
          <Route path="/items/:id" element={<ItemDetails />} />
        </Routes>
      </main>

      <footer>
        <p>
          Campus Lost & Found Portal | Name: Akshat Gupta | Roll Number: 2500320100138
        </p>
      </footer>
    </BrowserRouter>
  )
}

export default App

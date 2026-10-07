import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from './components/Home'
import Counter from './components/Counter'
import Stopwatch from './components/Stopwatch'
import './App.css'

const App = () => {
  return (
    <div>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/counter" element={<Counter />} />
          <Route path="/stopwatch" element={<Stopwatch />} />
          <Route path="*" element={<h1>Error: Page not found</h1>} />
        </Routes>
      </BrowserRouter>
    </div>
  )
}

export default App
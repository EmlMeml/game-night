import {BrowserRouter, Routes, Route } from 'react-router-dom'
import SetUp from './pages/SetUp'
import Game from './pages/Game'
import './App.css'

function App() {
  
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/game-night/" element={<SetUp />} />
          <Route path="/game-night/game" element={<Game />} />
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App

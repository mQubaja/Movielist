import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import MovieCard from './components/MovieCard'
import './css/App.css'
import Home from './pages/Home'
import { Route, Routes } from 'react-router-dom'
import Liked from './pages/Liked'
import NavBar from './components/NavBar'
import { MovieProvider } from './contexts/MovieContext'
function App() {

  return (
    
   <div>
   <NavBar />
      <main className='main-content'>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/Liked" element={<Liked />} />
        </Routes>
      </main>
    </div>

  );

}
export default App 

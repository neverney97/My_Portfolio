import React from 'react'
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom'
import NavBar from './components/NavBar'
import Home from './components/Home'

const App = () => {
  return (
    <div className='bg-gray-900 text-gray-100 antialised'>
      <Router>
        <Routes>
          <Route path='navbar' element={<NavBar />} />
          <Route path='/' element={<Home />} />
        </Routes>
      </Router>
    </div>
  )
}

export default App
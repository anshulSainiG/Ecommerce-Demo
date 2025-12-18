import React from 'react'
import { BrowserRouter as Router,Routes,Route } from 'react-router-dom'
import Home from './pages/Home'
import Success from './pages/Success'
import Error from './pages/Error'
import { useSelector } from 'react-redux'
import { useAppSelector } from './redux/hooks'
import ProtectedRouted from './components/ProtectedRouted'

const App = () => {
 
  return (
  <Router>
    <Routes>
      <Route path="/" element={<Home/>}/>
      <Route path="/success" element={<ProtectedRouted element={<Success/>}/>}/>
      <Route path='/error' element={<Error/>}/>
    </Routes>
  </Router>
  )
}

export default App

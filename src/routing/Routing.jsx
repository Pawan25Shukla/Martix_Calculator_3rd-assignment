import React from 'react'
import { Route, Routes, BrowserRouter as Router } from 'react-router-dom'
import Martix from '../components/Martix'

const Routing = () => {
  return (
    <Router>
        <Routes>
            <Route path='/' element={<Martix/>}></Route>
        </Routes>
    </Router>
  )
}

export default Routing
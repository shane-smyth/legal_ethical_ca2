import { useState } from 'react'
import { BrowserRouter, Routes, Route, Link } from "react-router-dom"
import { Nav } from "./components/Nav"
import { HomePage } from "./components/HomePage"

function App() {
  return (
    <>
      <BrowserRouter>

      {/* <Nav /> */}
      <Nav />

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<h1>About Page</h1>} />
      </Routes>
      </BrowserRouter>
    </>
  )
}

export default App

import React from 'react'
import NavBar from './components/NavBar'
import Header from './components/Header'
import FeaturedJobs from './components/FeaturedJobs'

function App() {
  return (
    <div className='min-h-screen' >
      <NavBar />
      <Header />
      <FeaturedJobs />
    </div>
  )
}

export default App
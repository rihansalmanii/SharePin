import React from 'react'
import SendPage from './pages/SendPage'
import Navbar from './components/Navbar'

const App = () => {
  return (
    <div className='bg-[#edeaff]'>
      <Navbar />
      <SendPage />
    </div>
  )
}

export default App
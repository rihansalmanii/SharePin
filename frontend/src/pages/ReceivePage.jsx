import React from 'react'
import { useLocation } from 'react-router-dom'
import ReceivedFilesCard from '../components/receivepage/ReceivedFilesCard'

const ReceivePage = () => {

    const receiveResponse = useLocation()

  return (
    <div className='h-full w-full p-6'>
       <ReceivedFilesCard data={receiveResponse.state}/>
    </div>
  )
}

export default ReceivePage

import React, { useState } from 'react'
import { useLoaderData, useLocation, useParams } from 'react-router-dom'
import ConnectionDetailCard from '../components/connectionpage/ConnectionDetailCard'

const ConnectionPage = () => {

  const code = useParams()
  const uploadResponse = useLocation()
  const data = uploadResponse?.state.uploadResponse.data
  console.log("connectionPage: ", data)

  return (
    <div className='h-full w-full mt-8'>
      <ConnectionDetailCard code={code} connectionExpiresAt={data.connectionExpiresAt}/>
    </div>
  )
}

export default ConnectionPage
import React from 'react'
import UploadFile from '../components/sendpage/UploadFile'
import CodeReceive from '../components/sendpage/CodeReceive'



const HomePage = () => {
  return (
    <div className='h-fit w-full p-10 flex flex-col gap-8'>
        <UploadFile />
        <div className='w-full bg-[#d1c8ff] h-px'></div>
        <CodeReceive />
    </div>
  )
}

export default HomePage
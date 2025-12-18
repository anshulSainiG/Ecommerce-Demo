import React, { useEffect, useState } from 'react'
import { PropagateLoader } from 'react-spinners'

const Success = () => {
  const[loading,setloading]=useState<boolean>(true)

  useEffect(()=>{
   setTimeout(()=>{
     setloading(false)
  },3000)
  },[])
  return (
    <div className='flex flex-col items-center justify-center h-screen'>
      {
        loading ? (<PropagateLoader color='#36d7b7' />):  (<div>
      <h1 className='text-3xl font-semibold mb-4 text-center'>Order Successfull!</h1>
      <p>Your order has been succesfully placed...</p>
      </div>
        )
    
      }  
    
    </div>
  )
}

export default Success

import React from 'react'
import BarLoader  from 'react-spinners/BarLoader'

function Spinner({loading}) {
    const overide = {
        display:'block',
    }  
    return (
    <>
    <div className='w-full absolute z-20 justify-center top-0 items-center flex self-center'>
   <BarLoader className='self-center w-full' width={'100%'} color='#000000' 
  loading={loading} 
   cssOverride={overide} />

    </div>

    </>
  )
}

export default Spinner
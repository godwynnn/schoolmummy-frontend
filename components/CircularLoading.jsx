import { CircularProgress } from '@mui/material'
import React from 'react'

function CircularLoading({className}) {
  return (
    <div className={`flex justify-center ${className}`}>

      <CircularProgress />
    </div>
    
  )
}

export default CircularLoading
import { CircularProgress } from '@mui/material'

function CircularLoading({className}) {
  return (
    <div className={`flex justify-center ${className}`}>

      <CircularProgress className='' />
    </div>
    
  )
}

export default CircularLoading
import React, { useEffect, useState } from 'react'
import CustomSelect from '../../components/CustomSelect'
import { useGameContext } from '../../contexts/game/GameContex';
import { VolumeUp } from '@mui/icons-material';

function GameSettings() {
    const [musicOptions, setMusicOptions] = useState([])
  const { game, setGame } = useGameContext();
 
    const musicObjects = []
    for (let i = 1; i < 11; i++) {
        musicObjects.push({title:'Music '+i,value:i})
    }
    useEffect(()=>{
        setMusicOptions(()=>({options:musicObjects}))
    },[])
  return (
    <div className='bg-amber-900 rounded-3xl p-5 shadow-xl'>
        <p className='text-xl text-white'>Settings</p>
        <div className='max-w-md p-2'>
            <div>
                <p className='flex items-center gap-1 text-gray-200 border-b border-b-amber-400'><VolumeUp htmlColor='white' fontSize='small'/> <span>Audio</span> </p>
                <div className='pl-5 mt-2'>

                <div className='bg-gray-100 p-5 rounded-md'>

                <CustomSelect options={musicOptions}  onChange={(value)=>{
                    setGame((current)=>({...current,audio:value}))
                }} placeholder={'Select Music'} title={'Select Music'} label={'Music'} />
                </div>
                </div>
            </div>
        </div>
    </div>
  )
}

export default GameSettings
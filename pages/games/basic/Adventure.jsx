import React, { useState } from 'react'
import AdditionAdventure from '../../../components/games/AdditionAdventure'
import SubtractionAdventure from '../../../components/games/SubtractionAdventure'
import MultiplicationAdventure from '../../../components/games/MultiplicationAdventure'
import Button from '../../../components/Button'
import AdditionGame from '../../../components/games/basic/AdditionGame'

function Adventure() {
    const [game, setGame] = useState('addition')
  return (
   <div className="text-center mt-4">
      <div className="mb-4 space-x-2">
        <Button onClick={() => setGame("addition")} text={'Addition +'} className={'bg-green-500 hover:bg-green-600'} />
        <Button onClick={() => setGame("subtraction")} text={'Subtraction -'}  className={'bg-red-500 hover:bg-red-600'} />
        <Button onClick={() => setGame("multiplication")} text={'Multiplication *'}  className={'bg-brown-500 hover:bg-brown-600'}  />
      </div>
      {game === "addition" && <AdditionGame />}
      {game === "subtraction" && <SubtractionAdventure />}
      {game === "multiplication" && <MultiplicationAdventure />}
    </div>
  )
}

export default Adventure
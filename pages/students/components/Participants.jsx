import { Avatar } from 'flowbite-react'
import React from 'react'

function Participants() {
  return (
    <div>
          <h2 className="text-lg font-semibold mb-2">Participants</h2>
            <ul className="space-y-2">
              <li className="flex items-center gap-2"><Avatar img="https://i.pravatar.cc/100?img=1" size="sm" /> Alice</li>
              <li className="flex items-center gap-2"><Avatar img="https://i.pravatar.cc/100?img=3" size="sm" /> Bob</li>
              <li className="flex items-center gap-2"><Avatar img="https://i.pravatar.cc/100?img=5" size="sm" /> Teacher</li>
              <li className="flex items-center gap-2"><Avatar img="https://i.pravatar.cc/100?img=8" size="sm" /> You</li>
            </ul>
    </div>
  )
}

export default Participants
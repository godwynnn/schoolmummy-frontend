import React from 'react'
import ChildrenCard from './components/ChildrenCard'
import { useState, useEffect, useRef } from 'react'
import { submitRequest } from '../../utils/submitRequest'

function ChildrenList() {

  const [children, setChildren] = useState([])

  useEffect(() => {
    submitRequest({
      url: '/parent/children',
      method: 'GET',
      onSuccess: (res) => {
        setChildren(res.data)
      }
    })
  }, [])


  return (
    <>
      <div class="p-10 max-w-7xl mx-auto w-full flex flex-col gap-10">
        <div class="flex flex-col gap-1">
          <h2 class="text-2xl font-extrabold text-teal-500 tracking-tight">Your Kids</h2>
          <p class="text-slate-500 text-sm">Monitor progress and manage educational goals for your Kids.</p>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">


          <ChildrenCard children={children} />

        </div>
      </div>
    </>
  )
}

export default ChildrenList
import React from 'react'
import ChildrenCard from './ChildrenCard'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

function ChildrenTab({children}) {
  return (
    <>
    <section className="flex flex-col gap-6">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <h3 className="text-lg font-bold text-teal-500">Your Children</h3>
              <Link to={'/parent/children'} className="text-primary text-xs hover:text-teal-400 text-teal-500 font-bold flex items-center gap-1 hover:underline">
                VIEW ALL PROFILES <span className="material-symbols-outlined text-sm"><ArrowRight /></span>
              </Link>
            </div>
            {!children?.length ?
              <p className='text-gray-400 text-center text-3xl'>No Data Found</p>
              :
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">


                <ChildrenCard children={children.slice(0, 6)} />



              </div>
            }
          </section>
    </>
  )
}

export default ChildrenTab
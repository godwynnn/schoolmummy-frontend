import React from 'react'
import { ArrowRight, LucideBadge } from 'lucide-react'
import { Icon } from 'lucide-react'
import { submitRequest } from '../../utils/submitRequest'
import { useState, useEffect, useRef } from 'react'
import { useModalContext } from '../../contexts/ModalContext'
import ChildReport from './components/ChildReport'
import ChildrenCard from './components/ChildrenCard'
import { Link } from 'react-router-dom'
import { UserPlus } from 'lucide-react'
import AddChild from './components/AddChild'
import { Search } from 'lucide-react'
import CircularLoading from '../../components/CircularLoading'


export default function ParentDashboard() {

  const [children, setChildren] = useState([])
  const { setModalStatus } = useModalContext()
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    setLoading(true)
    submitRequest({
      url: '/parent/children',
      method: 'GET',
      onSuccess: (res) => {
        setChildren(res?.data)
        setLoading(false)

      }
    })
  }, [])


  return (

    <>
      {!loading ?

        <div className="p-10 max-w-7xl mx-auto w-full flex flex-col gap-10">
          <div className="flex flex-col gap-6">
            <div className='flex  flex-col lg:flex-row  justify-between '>
              <div className="flex flex-col gap-1">
                <h2 className="text-2xl font-extrabold text-teal-500 tracking-tight">Parent Overview</h2>
                <p className="text-slate-500 text-sm">Monitor progress and manage educational goals for your Kids.</p>
              </div>


              <div className='grid grid-cols-2 space-x-5'>

                <Link to={`/parent/schools/find`} className="  py-2.5 flex items-center justify-center gap-2 rounded-lg  px-6 border-2 border-teal-500 bg-white text-teal-500 text-sm font-bold hover:bg-teal-500 hover:text-white transition-all">
                  <span className="material-symbols-outlined text-sm"><Search /></span>
                  Find School
                </Link>

                <button
                  onClick={() => setModalStatus(() => ({
                    isOpen: true,
                    content: <AddChild setChildren={setChildren} setModalStatus={setModalStatus} />,
                    title: `Add Child`,
                  }))}
                  className="bg-teal-700 cursor-pointer text-white  justify-center py-2.5 rounded-lg font-semibold text-sm flex items-center hover:bg-primary-hover transition-colors shadow-sm shadow-teal-100">
                  <span className="material-symbols-outlined text-sm "><UserPlus /></span>
                  Add Kid
                </button>
              </div>



            </div>
            <div className="bg-teal-50 border border-teal-500 rounded-xl p-5 flex flex-col md:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="size-10 bg-primary rounded-lg flex items-center justify-center text-teal-600 shadow-sm">
                  <span className="material-symbols-outlined"><LucideBadge /></span>
                </div>
                <div>
                  <h3 className="text-sm font-bold text-gray-950">Standard Plan Active</h3>
                  <p className="text-slate-600 text-xs">3 Children covered • 1 slot remaining. Upgrade for unlimited access.</p>
                </div>
              </div>
              <button className="bg-primary hover:bg-primary-hover text-teal-700 text-xs font-bold px-5 py-2 rounded-lg transition-colors shadow-sm uppercase tracking-wide">
                Upgrade Plan
              </button>
            </div>
          </div>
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
          <section className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="p-5 rounded-xl border border-teal-300 bg-white">
              <p className="text-[10px] text-slate-400 uppercase font-extrabold tracking-widest">Active Lessons</p>
              <div className="flex items-baseline gap-2 mt-1">
                <p className="text-3xl font-black text-teal-500">12</p>
                <span className="text-xs font-bold text-teal-300">+2</span>
              </div>
            </div>
            <div className="p-5 rounded-xl border border-teal-300 bg-white">
              <p className="text-[10px] text-slate-400 uppercase font-extrabold tracking-widest">Hours Learned</p>
              <div className="flex items-baseline gap-2 mt-1">
                <p className="text-3xl font-black text-teal-500">48.5</p>
                <span className="text-xs font-bold text-teal-300">total</span>
              </div>
            </div>
            <div className="p-5 rounded-xl border-2 border-teal-500 bg-primary-light">
              <p className="text-[10px] text-primary uppercase font-extrabold tracking-widest">Reports Ready</p>
              <div className="flex items-baseline gap-2 mt-1">
                <p className="text-3xl font-black text-teal-500 text-primary">03</p>
                <span className="material-symbols-outlined text-teal-300 text-sm">priority_high</span>
              </div>
            </div>
            <div className="p-5 rounded-xl border border-teal-300 bg-white">
              <p className="text-[10px] text-teal-300 uppercase font-extrabold tracking-widest">Next Session</p>
              <p className="text-xl font-black text-teal-500 mt-2">TODAY, 2:00 PM</p>
            </div>
          </section>
        </div>
        :


        <CircularLoading />

      }
    </>

  )
}

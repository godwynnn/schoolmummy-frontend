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
import { UserPlus2Icon } from 'lucide-react'
import AddChild from './components/AddChild'
import { Search } from 'lucide-react'
import CircularLoading from '../../components/CircularLoading'
import CustomVerticalTab from '../../components/CustomVerticalTab'
import { UserPlus2 } from 'lucide-react'
import { GraduationCap } from 'lucide-react'
import { TrendingUp } from 'lucide-react'
import { ChevronRight } from 'lucide-react'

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


        
            <div className="layout-content-container flex flex-col max-w-[1120px] flex-1">
              {/* <!-- Welcome Section --> */}
              <div className="flex flex-wrap justify-between gap-3 p-4 mb-4">
                <div className="flex min-w-72 flex-col gap-2">
                  <h1 className="text-teal-700 text-4xl font-black leading-tight tracking-[-0.033em]">Welcome back, ""</h1>
                  <p className="text-[#50958a] text-lg font-normal leading-normal">Quick actions to manage your children's learning journey</p>
                </div>
              </div>
              {/* <!-- Tri-Color Quick Action Component --> */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 p-4">
                {/* <!-- Add Child Card --> */}
                <div className="quick-action-card group cursor-pointer bg-teal-100  p-8 rounded-xl flex flex-col items-center text-center gap-6 shadow-[0px_4px_12px_rgba(0,0,0,0.04)] border border-teal-50">
                  <div className="w-16 h-16 rounded-full bg-white dark:bg-icon-teal flex items-center justify-center text-icon-teal dark:text-white shadow-sm">
                    <span className="material-symbols-outlined text-4xl text-teal-500"><UserPlus2Icon/></span>
                  </div>
                  <div className="flex flex-col gap-1">
                    <h3 className="text-teal-700 text-xl font-bold">Add Child</h3>
                    <p className="text-teal-500 text-sm font-medium">Register a new student</p>
                  </div>
                  <div className="mt-2 text-gray-400 group-hover:text-icon-teal transition-colors">
                    <span className="material-symbols-outlined"><ChevronRight/></span>
                  </div>
                </div>
                {/* <!-- Find Tutor Card --> */}
                <div className="quick-action-card group cursor-pointer bg-teal-100 p-8 rounded-xl flex flex-col items-center text-center gap-6 shadow-[0px_4px_12px_rgba(0,0,0,0.04)] border border-teal-50 ">
                  <div className="w-16 h-16 rounded-full bg-white dark:bg-icon-blue flex items-center justify-center text-icon-blue dark:text-white shadow-sm">
                    <span className="material-symbols-outlined text-4xl text-teal-500" ><GraduationCap/></span>
                  </div>
                  <div className="flex flex-col gap-1">
                    <h3 className="text-teal-700 text-xl font-bold">Find Tutor</h3>
                    <p className="text-teal-500 text-sm font-medium">Browse verified educators</p>
                  </div>
                  <div className="mt-2 text-icon-blue/40 dark:text-blue-400 group-hover:text-icon-blue transition-colors">
                    <span className="material-symbols-outlined text-gray-400"><ChevronRight/></span>
                  </div>
                </div>
                {/* <!-- View Reports Card --> */}
                <div className="quick-action-card group cursor-pointer bg-teal-100 p-8 rounded-xl flex flex-col items-center text-center gap-6 shadow-[0px_4px_12px_rgba(0,0,0,0.04)] border border-teal-50">
                  <div className="w-16 h-16 rounded-full bg-white dark:bg-icon-sage flex items-center justify-center text-icon-sage dark:text-white shadow-sm">
                    <span className="material-symbols-outlined text-4xl text-teal-500" ><TrendingUp/></span>
                  </div>
                  <div className="flex flex-col gap-1">
                    <h3 className="text-teal-700 text-xl font-bold">View Reports</h3>
                    <p className="text-teal-500 text-sm font-medium">Track academic progress</p>
                  </div>
                  <div className="mt-2 text-icon-sage/40 dark:text-green-400 group-hover:text-icon-sage transition-colors">
                    <span className="material-symbols-outlined text-gray-400"><ChevronRight/></span>
                  </div>
                </div>
              </div>
              {/* <!-- Recent Activity Section --> */}
              <h2 className="text-teal-500 text-[22px] font-bold leading-tight tracking-[-0.015em] px-4 pb-3 pt-10">Recent Activity</h2>
              <div className="flex flex-col bg-white dark:bg-white/5 rounded-xl overflow-hidden shadow-sm border border-black/5 dark:border-white/5">
                {/* <!-- List Item 1 --> */}
                <div className="flex items-center gap-4 px-6 min-h-[80px] py-3 justify-between border-b border-black/5 dark:border-white/5 hover:bg-background-light dark:hover:bg-white/5 transition-colors">
                  <div className="flex items-center gap-4">
                    <div className="bg-center bg-no-repeat aspect-square bg-cover rounded-full h-12 w-12 border-2 border-primary/10" data-alt="Profile photo of Alex, a math tutor" ></div>
                    <div className="flex flex-col justify-center">
                      <p className="text-teal-500 text-base font-semibold leading-normal line-clamp-1">Math Session with Alex</p>
                      <p className="text-[#50958a] text-sm font-normal leading-normal">Completed 2 hours ago</p>
                    </div>
                  </div>
                  <div className="shrink-0">
                    <p className="text-teal-500 text-base font-bold leading-normal">$50.00</p>
                  </div>
                </div>
                {/* <!-- List Item 2 --> */}
                <div className="flex items-center gap-4 px-6 min-h-[80px] py-3 justify-between border-b border-black/5 dark:border-white/5 hover:bg-background-light dark:hover:bg-white/5 transition-colors">
                  <div className="flex items-center gap-4">
                    <div className="bg-center bg-no-repeat aspect-square bg-cover rounded-full h-12 w-12 border-2 border-primary/10" data-alt="Profile photo of Sofia, an English student" ></div>
                    <div className="flex flex-col justify-center">
                      <p className="text-teal-500 text-base font-semibold leading-normal line-clamp-1">English Homework Uploaded</p>
                      <p className="text-[#50958a] text-sm font-normal leading-normal">By Sofia • Yesterday</p>
                    </div>
                  </div>
                  <div className="shrink-0">
                    <span className="bg-teal-100 text-teal-500 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">Pending Review</span>
                  </div>
                </div>
                {/* <!-- List Item 3 --> */}
                <div className="flex items-center gap-4 px-6 min-h-[80px] py-3 justify-between hover:bg-background-light dark:hover:bg-white/5 transition-colors">
                  <div className="flex items-center gap-4">
                    <div className="bg-center bg-no-repeat aspect-square bg-cover rounded-full h-12 w-12 border-2 border-primary/10" data-alt="Science icon for recent session" ></div>
                    <div className="flex flex-col justify-center">
                      <p className="text-teal-500 text-base font-semibold leading-normal line-clamp-1">Science Quiz Score: 95%</p>
                      <p className="text-[#50958a] text-sm font-normal leading-normal">Bio-diversity Chapter • 2 days ago</p>
                    </div>
                  </div>
                  <div className="shrink-0">
                    <p className="text-teal-500 text-base font-bold leading-normal">Great Job!</p>
                  </div>
                </div>
              </div>
            </div>




          {/* <section className="flex flex-col gap-6">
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
          </section> */}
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

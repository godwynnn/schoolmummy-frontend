import React from 'react'
import { ArrowRight, LucideBadge } from 'lucide-react'
import { Icon } from 'lucide-react'
import { submitRequest } from '../../utils/submitRequest'
import { useState,useEffect,useRef } from 'react'
import { useModalContext } from '../../contexts/ModalContext'
import ChildReport from './components/ChildReport'

export default function ParentDashboard() {
  
  const[children,setChildren]=useState([])
  const {setModalStatus} = useModalContext()

  useEffect(()=>{
    submitRequest({
      url:'/parent/children',
      method:'GET',
      onSuccess:(res)=>{
        setChildren(res.data)
      }
    })
  },[])


  return (
    <div class="p-10 max-w-7xl mx-auto w-full flex flex-col gap-10">
      <div class="flex flex-col gap-6">
        <div class="flex flex-col gap-1">
          <h2 class="text-2xl font-extrabold text-teal-500 tracking-tight">Parent Overview</h2>
          <p class="text-slate-500 text-sm">Monitor progress and manage educational goals for your Kids.</p>
        </div>
        <div class="bg-teal-50 border border-teal-500 rounded-xl p-5 flex flex-col md:flex-row items-center justify-between gap-4">
          <div class="flex items-center gap-4">
            <div class="size-10 bg-primary rounded-lg flex items-center justify-center text-teal-600 shadow-sm">
              <span class="material-symbols-outlined"><LucideBadge/></span>
            </div>
            <div>
              <h3 class="text-sm font-bold text-gray-950">Standard Plan Active</h3>
              <p class="text-slate-600 text-xs">3 Children covered • 1 slot remaining. Upgrade for unlimited access.</p>
            </div>
          </div>
          <button class="bg-primary hover:bg-primary-hover text-teal-700 text-xs font-bold px-5 py-2 rounded-lg transition-colors shadow-sm uppercase tracking-wide">
            Upgrade Plan
          </button>
        </div>
      </div>
      <section class="flex flex-col gap-6">
        <div class="flex items-center justify-between border-b border-slate-100 pb-4">
          <h3 class="text-lg font-bold text-teal-500">Your Children</h3>
          <button class="text-primary text-xs text-teal-500 font-bold flex items-center gap-1 hover:underline">
            VIEW ALL PROFILES <span class="material-symbols-outlined text-sm"><ArrowRight/></span>
          </button>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

          {children.map((val)=>{
            return(<div class="bg-white border border-slate-200 rounded-xl overflow-hidden hover:border-primary transition-all group">
            <div class="p-6 flex flex-col items-center text-center">
              <div class="relative mb-4">
                <div class="size-20 rounded-full bg-cover bg-center border-4 border-white shadow-md group-hover:scale-105 transition-transform"></div>
                <span class="absolute bottom-0 right-0 size-4 bg-green-500 border-2 border-white rounded-full"></span>
              </div>
              <h4 class="text-base font-bold text-teal-500">{val?.child?.first_name} {val?.child?.last_name}</h4>
              <p class="text-xs font-medium text-slate-500 mt-0.5">{`${val?.admission_status?.school?.name || 'no school yet'}`} • Grade 10</p>
              <div class="flex w-full gap-2 mt-6">
                <button  class="flex-1 px-3 py-2 text-[11px] font-bold text-slate-600 border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors uppercase">Profile</button>
                <button
                onClick={()=>setModalStatus(()=>({
                  isOpen: true,
                  content: <ChildReport report={val}/>,
                  title: `${val?.child?.first_name} ${val?.child?.last_name} Report`,
                }))}
                class="flex-1 px-3 py-2 text-[11px] font-bold bg-teal-500 text-white rounded-lg hover:bg-primary-hover transition-colors uppercase">Report</button>
              </div>
            </div>
          </div>)
          })}
          
          
        </div>
      </section>
      <section class="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div class="p-5 rounded-xl border border-teal-300 bg-white">
          <p class="text-[10px] text-slate-400 uppercase font-extrabold tracking-widest">Active Lessons</p>
          <div class="flex items-baseline gap-2 mt-1">
            <p class="text-3xl font-black text-teal-500">12</p>
            <span class="text-xs font-bold text-teal-300">+2</span>
          </div>
        </div>
        <div class="p-5 rounded-xl border border-teal-300 bg-white">
          <p class="text-[10px] text-slate-400 uppercase font-extrabold tracking-widest">Hours Learned</p>
          <div class="flex items-baseline gap-2 mt-1">
            <p class="text-3xl font-black text-teal-500">48.5</p>
            <span class="text-xs font-bold text-teal-300">total</span>
          </div>
        </div>
        <div class="p-5 rounded-xl border-2 border-teal-500 bg-primary-light">
          <p class="text-[10px] text-primary uppercase font-extrabold tracking-widest">Reports Ready</p>
          <div class="flex items-baseline gap-2 mt-1">
            <p class="text-3xl font-black text-teal-500 text-primary">03</p>
            <span class="material-symbols-outlined text-teal-300 text-sm">priority_high</span>
          </div>
        </div>
        <div class="p-5 rounded-xl border border-teal-300 bg-white">
          <p class="text-[10px] text-teal-300 uppercase font-extrabold tracking-widest">Next Session</p>
          <p class="text-xl font-black text-teal-500 mt-2">TODAY, 2:00 PM</p>
        </div>
      </section>
    </div>
  )
}

import React from 'react'
import { Bookmark, ChevronDown, Heart, Info, MapPin, Star, Video } from 'lucide-react'
import Button from '../../../components/Button'
import { useNavigate } from 'react-router-dom'

function TeacherCard({tutor,idx}) {
    const navigate=useNavigate()
    
  return (
    <>
    
                    <div key={tutor?.id} className="group flex flex-col bg-white border border-slate-100 rounded-2xl overflow-hidden hover:shadow-xl hover:shadow-slate-200/50 hover:border-primary/20 transition-all duration-300">
                        <div className="relative h-60 w-full bg-cover bg-center" >
                            {/* <div className="absolute top-4 right-4 bg-white/95 backdrop-blur px-2.5 py-1.5 rounded-lg flex items-center gap-1 shadow-sm border border-slate-100">
                                <span className="material-symbols-outlined text-primary fill-1 text-[18px]"><Star/></span>
                                <span className="text-sm font-bold text-slate-900">4.9</span>
                                <span className="text-[11px] text-slate-500 font-medium">(128)</span>
                            </div> */}
                        </div>
                        <div className="p-6 flex flex-col flex-1">
                            <div className="mb-5">
                                <h3 className="text-xl font-bold leading-tight text-slate-900 group-hover:text-primary transition-colors">{tutor?.user?.first_name} {tutor?.user?.last_name}</h3>
                                <p className="text-primary text-sm font-bold mt-1">Mathematics Specialist</p>
                                <p className="text-slate-500 text-sm mt-3 line-clamp-2 leading-relaxed">PhD in Education with 10+ years experience in helping students master complex calculus.</p>
                            </div>
                            <div className="mt-auto space-y-5">
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-3 text-xs font-semibold text-slate-400">
                                        <span className="flex items-center gap-1"><span className="material-symbols-outlined text-[16px]"><Video/></span>Online</span>
                                        <span className="flex items-center gap-1"><span className="material-symbols-outlined text-[16px]"><MapPin/></span>In-person</span>
                                    </div>
                                    <span className="text-xl font-black text-slate-900">${tutor?.hourly_rate}<span className="text-xs font-normal text-slate-400">/hr</span></span>
                                </div>
                                <div className="flex gap-2">
                                    <Button
                                    onClick={()=>navigate(`/tutors/${tutor?.id}`)}
                                    text={'Preview'}
                                    className="flex-1 bg-teal-600 border border-teal-600 cursor-pointer  text-white font-bold py-3 rounded-xl text-sm transition-all flex items-center justify-center gap-1 shadow-sm shadow-primary/20"
                                    />
                                    
                                    {/* <button className="p-3 bg-slate-50 text-slate-400 hover:text-primary hover:bg-primary/5 rounded-xl transition-colors border border-slate-100">
                                        <span className="material-symbols-outlined text-[24px]"><Heart/></span>
                                    </button> */}
                                </div>
                            </div>
                        </div>
                    </div>
                    
               
    </>
  )
}

export default TeacherCard
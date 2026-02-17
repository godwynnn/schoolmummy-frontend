import { Bookmark, ChevronDown, Heart, Info, MapPin, Star, Video } from 'lucide-react'
import React, { useEffect, useState } from 'react'
import TeacherCard from './components/TeacherCard'
import { submitRequest } from '../../utils/submitRequest'
import CircularLoading from '../../components/CircularLoading'

function AllTeachers() {

    const [tutors, setTutors] = useState([])


    useEffect(() => {
        submitRequest({
            url: '/teacher/find',
            method: 'GET',
            onSuccess: (res) => {
                setTutors(res?.data)
            }
        })
    }, [])


    return (
        <>
            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <div className="flex flex-wrap justify-between items-end gap-4 mb-8">
                    <div className="flex flex-col gap-2">
                        <h2 className="text-3xl font-black tracking-tight text-slate-500">Discover Expert Tutors</h2>
                        <p className="text-slate-500 text-lg">Personalized learning paths for your children, managed by you.</p>
                    </div>
                    <button className="flex items-center gap-2 px-5 py-2.5 bg-slate-50 border border-slate-200 rounded-lg font-bold text-sm hover:bg-white hover:border-primary transition-all shadow-sm">
                        <span className="material-symbols-outlined text-primary text-[20px]"><Bookmark /></span>
                        <span>View Saved Tutors</span>
                    </button>
                </div>
                <div className="flex flex-col lg:flex-row gap-6 mb-10">
                    <div className="flex-1 flex flex-wrap gap-4 items-center">
                        {/* <div className="flex items-center gap-6 px-4 py-3 bg-slate-50/50 border border-slate-100 rounded-xl">
                            <div className="flex items-center gap-2">
                                <input checked="" className="w-4 h-4 text-primary focus:ring-primary border-slate-300 rounded" type="checkbox" />
                                <label className="text-sm font-medium text-slate-700">Math</label>
                            </div>
                            <div className="flex items-center gap-2">
                                <input className="w-4 h-4 text-primary focus:ring-primary border-slate-300 rounded" type="checkbox" />
                                <label className="text-sm font-medium text-slate-700">English</label>
                            </div>
                            <div className="flex items-center gap-2">
                                <input className="w-4 h-4 text-primary focus:ring-primary border-slate-300 rounded" type="checkbox" />
                                <label className="text-sm font-medium text-slate-700">Primary</label>
                            </div>
                            <div className="flex items-center gap-2">
                                <input checked="" className="w-4 h-4 text-primary focus:ring-primary border-slate-300 rounded" type="checkbox" />
                                <label className="text-sm font-medium text-slate-700">Online</label>
                            </div>
                        </div> */}


                        <div className="flex gap-2">
                            <button className="flex items-center gap-2 rounded-lg bg-white px-4 py-2 border border-slate-200 hover:border-primary transition-colors text-sm font-medium">
                                <span>Availability</span>
                                <span className="material-symbols-outlined text-[18px]"><ChevronDown /></span>
                            </button>
                            <button className="flex items-center gap-2 rounded-lg bg-white px-4 py-2 border border-slate-200 hover:border-primary transition-colors text-sm font-medium">
                                <span>Level</span>
                                <span className="material-symbols-outlined text-[18px]"><ChevronDown /></span>
                            </button>
                        </div>
                    </div>
                    <div className="flex items-center gap-2 text-slate-400 text-sm bg-slate-50 px-3 py-1.5 rounded-full self-start lg:self-center">
                        <span>Showing 124 results</span>
                        <span className="material-symbols-outlined text-[18px]"><Info /></span>
                    </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                    {tutors?.map((tutor,idx) => {
                        return <TeacherCard tutor={tutor} idx={idx}/>
                    })}

                </div>



            </main>
        </>
    )
}

export default AllTeachers
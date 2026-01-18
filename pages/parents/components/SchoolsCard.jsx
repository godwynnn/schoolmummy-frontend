import React from 'react'
import { School2 } from 'lucide-react'
import { MapPin } from 'lucide-react'
import { Link } from 'react-router-dom'



function SchoolsCard({schools}) {
  return (
    <>
    {schools.map((school,idx)=>(
                            <div className="p-6" key={school?.id}>
                            <div className="flex items-start justify-between mb-4">
                                <div className="bg-primary/5 p-3 rounded-lg">
                                    <span className="material-symbols-outlined text-primary text-3xl"><School2/></span>
                                </div>
                                <span className="px-3 py-1 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 text-[10px] font-bold rounded-full uppercase tracking-widest">Open Enrollment</span>
                            </div>
                            <h3 className="text-xl font-bold mb-1 text-teal-500 dark:text-white">{school?.name.toUpperCase()}</h3>
                            <div className="flex items-center gap-1 text-gray-500 dark:text-gray-400 text-sm mb-4">
                                <span className="material-symbols-outlined text-sm"><MapPin/></span>
                                <span>{school?.location}</span>
                            </div>
                            <p className="text-gray-600 dark:gray-teal-400 text-sm leading-relaxed mb-6 line-clamp-2">
                                A technology-focused preparatory school specializing in computational thinking, creative arts, and advanced robotics.
                            </p>
                            <div className="flex items-center gap-2 mb-6">
                                <span className="px-2 py-1 bg-gray-100 dark:bg-gray-800 rounded text-[10px] font-semibold text-teal-600 dark:text-teal-300">IB CURRICULUM</span>
                                {/* <span className="px-2 py-1 bg-gray-100 dark:bg-gray-800 rounded text-[10px] font-semibold text-teal-600 dark:text-teal-300">GRADES 6-12</span> */}
                            </div>
                            <div className="grid grid-cols-1 gap-3">
                                <Link to={`/parent/schools/school/${school?.id}`} className="py-2.5 text-center rounded-lg border-2 border-teal-500 bg-teal-500 text-white text-sm font-bold hover:bg-white hover:text-teal-500 transition-colors">View Details</Link>
                                {/* <button className="py-2.5 rounded-lg bg-white border-2 border-teal-500 text-teal-500 text-sm font-bold hover:brightness-110 shadow-md shadow-primary/20 transition-all">Enroll</button> */}
                            </div>
                        </div>)
                        )}
    
    </>
  )
}

export default SchoolsCard
import React from 'react'
import { SendHorizonal } from 'lucide-react'
import { Search } from 'lucide-react'
import { Info } from 'lucide-react'
import { GraduationCap } from 'lucide-react'
import { DoorOpen } from 'lucide-react'

function Profile() {
    return (
        <>
            <main className="flex-grow py-8 px-6">
                <div className="max-w-[1100px] mx-auto">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                        <div className="lg:col-span-4 space-y-6">
                            <div className="bg-white dark:bg-[#252a36] rounded-xl p-8 border border-gray-100 dark:border-gray-800 shadow-sm flex flex-col items-center text-center">
                                <div className="relative mb-4">
                                    <div className="size-32 rounded-full bg-cover bg-center border-4 border-primary/10" data-alt="Profile photo of the student Chinecherem" ></div>
                                    <div className="absolute bottom-0 right-1 bg-primary text-white p-1.5 rounded-full border-2 border-white dark:border-[#252a36]">
                                        <span className="material-symbols-outlined text-[16px] block">verified</span>
                                    </div>
                                </div>
                                <h1 className="text-2xl font-bold mb-1 text-teal-500">Chinecherem</h1>
                                <div className="px-3 py-1 bg-teal-100 text-teal-500 text-xs font-bold rounded-full mb-4 uppercase tracking-wider">
                                    Student Profile
                                </div>
                                <div className="w-full space-y-3 pt-4 border-t border-gray-100 dark:border-gray-800">
                                    <div className="flex justify-between items-center">
                                        <span className="text-sm text-teal-300 dark:text-gray-400">Current Grade</span>
                                        <span className="text-sm font-semibold text-teal-500">Grade 5</span>
                                    </div>
                                    <div className="flex justify-between items-center">
                                        <span className="text-sm text-teal-300 dark:text-gray-400">Student ID</span>
                                        <span className="text-sm font-semibold text-teal-500">#AG-2024-88</span>
                                    </div>
                                </div>
                            </div>
                            <div className="bg-white dark:bg-[#252a36] rounded-xl p-6 border border-gray-100 dark:border-gray-800 shadow-sm">
                                <h3 className="text-sm font-bold uppercase tracking-wider text-gray-400 mb-4">Institutional Details</h3>
                                <div className="space-y-4">
                                    <div className="flex items-start gap-3">
                                        <div className="bg-gray-50 dark:bg-gray-800 p-2 rounded-lg text-teal-500">
                                            <span className="material-symbols-outlined "><GraduationCap/></span>
                                        </div>
                                        <div>
                                            <p className="text-xs  text-teal-300">Current School</p>
                                            <p className="text-sm font-bold text-teal-500">Algoridm Academy</p>
                                        </div>
                                    </div>
                                    <div className="flex items-start gap-3">
                                        <div className="bg-gray-50 dark:bg-gray-800 p-2 rounded-lg text-teal-500">
                                            <span className="material-symbols-outlined"><DoorOpen/></span>
                                        </div>
                                        <div>
                                            <p className="text-xs text-teal-300">Classroom</p>
                                            <p className="text-sm font-bold text-teal-500">G5 - Emerald Wing</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="lg:col-span-8 space-y-8">
                            <div className="bg-white dark:bg-[#252a36] rounded-xl p-8 border border-gray-100 dark:border-gray-800 shadow-sm">
                                <div className="mb-8">
                                    <h2 className="text-2xl font-bold text-teal-500 dark:text-white mb-2">School Admission</h2>
                                    <p className="text-gray-500 dark:text-gray-400">Search and request enrollment for new educational institutions.</p>
                                </div>
                                <div className="space-y-6">
                                    <div className="relative group">
                                        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                            <span className="material-symbols-outlined text-gray-400 group-focus-within:text-primary transition-colors"><Search/></span>
                                        </div>
                                        <input className="block w-full pl-11 pr-4 py-4 bg-gray-50 dark:bg-gray-800/50 border border-gray-100 dark:border-gray-700 rounded-xl focus:ring-2 focus:ring-primary focus:border-primary transition-all text-sm placeholder:text-gray-400" placeholder="Search for schools by name, location, or curriculum..." type="text" />
                                    </div>
                                    <div className="flex flex-wrap gap-3">
                                        <span className="px-3 py-1.5 bg-gray-100 dark:bg-gray-800 text-xs font-medium rounded-lg text-gray-600 dark:text-gray-300">Trending: STEM Focused</span>
                                        <span className="px-3 py-1.5 bg-gray-100 dark:bg-gray-800 text-xs font-medium rounded-lg text-gray-600 dark:text-gray-300">Nearby</span>
                                        <span className="px-3 py-1.5 bg-gray-100 dark:bg-gray-800 text-xs font-medium rounded-lg text-gray-600 dark:text-gray-300">Boarding Schools</span>
                                    </div>
                                    <div className="pt-6 border-t border-teal-500 dark:border-gray-800 flex justify-end">
                                        <button className="hover:bg-white hover:text-teal-500 border-2 border-teal-500 bg-teal-500 text-white px-8 py-3.5 rounded-xl font-bold text-sm transition-all shadow-lg shadow-primary/20 flex items-center gap-2">
                                            <span className="material-symbols-outlined text-[20px]"><SendHorizonal/></span>
                                            Request Admission
                                        </button>
                                    </div>
                                </div>
                            </div>
                            <div className="bg-white dark:bg-white rounded-xl p-6 border border-teal-500 flex gap-4 items-start">
                                <span className="material-symbols-outlined text-primary"><Info/></span>
                                <div>
                                    <h4 className="font-bold text-sm text-primary mb-1">How it works</h4>
                                    <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                                        Use the search bar to find partner institutions. Once you've found the desired school, click 'Request Admission' to share your child's basic profile and academic history with their registrar department.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </>
    )
}

export default Profile
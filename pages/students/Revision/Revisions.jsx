import { Calendar, Filter, Plus, Search, SortDesc } from 'lucide-react'
import React from 'react'

function Revisions() {
    return (
        <>
            <main className="flex flex-1 justify-center py-8">
                <div className="layout-content-container flex flex-col max-w-[1200px] flex-1 px-6 md:px-10">
                    {/* <!-- Header Section --> */}
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
                        <div>
                            <h1 className="text-[#0d1b1a] dark:text-white text-4xl font-black leading-tight tracking-[-0.033em]">My Revisions</h1>
                            <p className="text-gray-500 dark:text-gray-400 mt-1">Track and manage your learning progress</p>
                        </div>
                        <button className="flex items-center justify-center gap-2 rounded-lg h-12 px-6 bg-primary text-[#0d1b1a] text-base font-bold transition-all hover:brightness-105 active:scale-95 shadow-sm">
                            <span className="material-symbols-outlined"><Plus/></span>
                            <span>Create New Revision</span>
                        </button>
                    </div>
                    {/* <!-- Search and Filters Bar --> */}
                    <div className="flex flex-col md:flex-row gap-4 mb-8">
                        <div className="flex-1">
                            <label className="flex flex-col min-w-40 h-12 w-full">
                                <div className="flex w-full flex-1 items-stretch rounded-lg h-full bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 focus-within:border-primary shadow-sm transition-colors">
                                    <div className="text-gray-400 flex items-center justify-center pl-4">
                                        <span className="material-symbols-outlined"><Search/></span>
                                    </div>
                                    <input className="flex w-full min-w-0 flex-1 border-none bg-transparent focus:outline-0 focus:ring-0 text-[#0d1b1a] dark:text-white placeholder:text-gray-400 px-4 text-base font-normal" placeholder="Search revision topics..." />
                                </div>
                            </label>
                        </div>
                        <div className="flex gap-2">
                            <button className="flex items-center justify-center gap-2 px-4 h-12 rounded-lg bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
                                <span className="material-symbols-outlined"><Filter/></span>
                                <span>Filter</span>
                            </button>
                            <button className="flex items-center justify-center gap-2 px-4 h-12 rounded-lg bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
                                <span className="material-symbols-outlined"><SortDesc/></span>
                                <span>Sort</span>
                            </button>
                        </div>
                    </div>
                    {/* <!-- Revision Grid --> */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {/* <!-- Card 1: Mathematics --> */}
                        <div className="flex flex-col rounded-xl bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 overflow-hidden shadow-sm hover:shadow-md transition-shadow group">
                            <div className="relative w-full aspect-video bg-cover bg-center overflow-hidden" data-alt="Mathematical equations on a chalkboard background" >
                                <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-colors"></div>
                                <div className="absolute top-3 right-3 bg-white/90 dark:bg-black/60 backdrop-blur px-2 py-1 rounded text-xs font-bold text-[#0d1b1a] dark:text-white">Active</div>
                            </div>
                            <div className="p-5 flex flex-col gap-4">
                                <div>
                                    <h3 className="text-[#0d1b1a] dark:text-white text-lg font-bold">Mathematics</h3>
                                    <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">Algebra &amp; Calculus fundamentals</p>
                                </div>
                                {/* <div className="space-y-2">
                                    <div className="flex justify-between items-center text-sm">
                                        <span className="text-gray-500 dark:text-gray-400">Progress</span>
                                        <span className="font-bold text-primary">75%</span>
                                    </div>
                                    <div className="w-full bg-gray-100 dark:bg-gray-700 rounded-full h-2">
                                        <div className="bg-primary h-2 rounded-full" ></div>
                                    </div>
                                </div> */}
                                <div className="flex flex-col gap-1">
                                    <div className="flex items-center gap-2 text-xs text-gray-400 uppercase tracking-wider font-semibold">
                                        <span className="material-symbols-outlined text-[14px]"><Calendar/></span>
                                        Last revised: Oct 24, 2023
                                    </div>
                                </div>
                                <button className="w-full h-10 flex items-center justify-center rounded-lg bg-primary/10 hover:bg-primary text-[#0d1b1a] text-sm font-bold transition-all mt-2">
                                    Continue Revision
                                </button>
                            </div>
                        </div>
                        {/* <!-- Card 2: Biology --> */}
                        <div className="flex flex-col rounded-xl bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 overflow-hidden shadow-sm hover:shadow-md transition-shadow group">
                            <div className="relative w-full aspect-video bg-cover bg-center overflow-hidden" data-alt="Microscope and biological cells visual" >
                                <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-colors"></div>
                            </div>
                            <div className="p-5 flex flex-col gap-4">
                                <div>
                                    <h3 className="text-[#0d1b1a] dark:text-white text-lg font-bold">Biology</h3>
                                    <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">Cellular respiration and genetics</p>
                                </div>
                                {/* <div className="space-y-2">
                                    <div className="flex justify-between items-center text-sm">
                                        <span className="text-gray-500 dark:text-gray-400">Progress</span>
                                        <span className="font-bold text-primary">30%</span>
                                    </div>
                                    <div className="w-full bg-gray-100 dark:bg-gray-700 rounded-full h-2">
                                        <div className="bg-primary h-2 rounded-full" ></div>
                                    </div>
                                </div> */}
                                <div className="flex flex-col gap-1">
                                    <div className="flex items-center gap-2 text-xs text-gray-400 uppercase tracking-wider font-semibold">
                                        <span className="material-symbols-outlined text-[14px]"><Calendar/></span>
                                        Last revised: Oct 22, 2023
                                    </div>
                                </div>
                                <button className="w-full h-10 flex items-center justify-center rounded-lg bg-primary/10 hover:bg-primary text-[#0d1b1a] text-sm font-bold transition-all mt-2">
                                    Continue Revision
                                </button>
                            </div>
                        </div>
                       
                    </div>
                    {/* <!-- Bottom CTA (Featured) --> */}
                    <div className="mt-12 p-4 @container">
                        <div className="flex flex-col items-stretch justify-start rounded-xl @xl:flex-row @xl:items-start shadow-md bg-white border border-gray-300 overflow-hidden">
                            <div className="w-full @xl:w-1/3 bg-center bg-no-repeat aspect-video bg-cover" data-alt="Student studying with a laptop and notebook"></div>
                            <div className="flex w-full grow flex-col items-stretch justify-center gap-3 p-6">
                                <div className="flex items-center gap-2">
                                    <span className="bg-primary/20 text-[#0d1b1a] dark:text-primary text-[10px] font-bold uppercase tracking-widest px-2 py-1 rounded">Resume Recommended</span>
                                </div>
                                <p className="text-[#0d1b1a] dark:text-white text-2xl font-bold leading-tight tracking-[-0.015em]">Continue: Mathematics Exam Prep</p>
                                <p className="text-gray-500 dark:text-gray-400 text-base">You're almost there! Complete your remaining 25% to be exam ready for next week.</p>
                                <div className="flex items-center gap-4 mt-2">
                                    {/* <div className="flex-1">
                                        <div className="w-full bg-gray-100 dark:bg-gray-700 rounded-full h-3">
                                            <div className="bg-primary h-3 rounded-full" ></div>
                                        </div>
                                    </div> */}
                                    <button className="flex min-w-[120px] cursor-pointer items-center justify-center rounded-lg h-12 px-6 bg-primary text-[#0d1b1a] text-sm font-bold transition-transform active:scale-95 shadow-lg">
                                        <span className="truncate">Resume Now</span>
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </>
    )
}

export default Revisions
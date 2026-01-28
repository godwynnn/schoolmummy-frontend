import React from 'react'
import { Globe, InfoIcon, SendHorizonal } from 'lucide-react'
import { Search } from 'lucide-react'
import { Info } from 'lucide-react'
import { GraduationCap } from 'lucide-react'
import { DoorOpen } from 'lucide-react'
import { submitRequest } from '../../../utils/submitRequest'
import { useState, useEffect, useRef } from 'react'
import Input from '../../../components/Input'
import CustomSelect from '../../../components/CustomSelect'
import { Edit } from 'lucide-react'
import { Download } from 'lucide-react'
import { Eye } from 'lucide-react'
import { NotepadText,CheckCircle2, XCircleIcon } from 'lucide-react'
import { Link } from 'react-router-dom'
import Button from '../../../components/Button'


function StudentRequestProfile({ data, RejectRequest, ApproveRequest }) {
    console.log(data)
    return (
        <>
            <main className="flex-grow py-8 px-6">
                <div className="max-w-[1100px] mx-auto">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                        <div className="lg:col-span-6 space-y-6">
                            <div className="bg-white dark:bg-[#252a36] rounded-xl p-8 border border-gray-100 dark:border-gray-800 shadow-sm flex flex-col items-center text-center">
                                <div className="relative mb-4">
                                    <div className="size-32 rounded-full bg-cover bg-center border-4 border-primary/10" data-alt="Profile photo of the student Chinecherem" ></div>
                                    <div className="absolute bottom-0 right-1 bg-primary text-white p-1.5 rounded-full border-2 border-white dark:border-[#252a36]">
                                        <span className="material-symbols-outlined text-[16px] block">verified</span>
                                    </div>
                                </div>
                                <h1 className="text-2xl font-bold mb-1 text-teal-500">{data?.child?.first_name} {data?.child?.last_name}</h1>
                                <div className="px-3 py-1 bg-teal-100 text-teal-500 text-xs font-bold rounded-full mb-4 uppercase tracking-wider">
                                    Student Profile
                                </div>
                                <div className="w-full space-y-3 pt-4 border-t border-gray-100 dark:border-gray-800">
                                    <div className="flex justify-between items-center">
                                        <span className="text-sm text-teal-300 dark:text-gray-400">Current Grade</span>
                                        <span className="text-sm font-semibold text-teal-500">{data?.school_class?.name || 'Not Assigned'}</span>
                                    </div>
                                    <div className="flex justify-between items-center">
                                        <span className="text-sm text-teal-300 dark:text-gray-400">Student ID</span>
                                        <span className="text-sm font-semibold text-teal-500">{data?.child?.public_id}</span>
                                    </div>
                                </div>
                            </div>
                            <div className="bg-white dark:bg-[#252a36] rounded-xl p-6 border border-gray-100 dark:border-gray-800 shadow-sm">
                                <h3 className="text-sm font-bold uppercase tracking-wider text-gray-400 mb-4">Institutional Details</h3>
                                <div className="space-y-4">
                                    <div className="flex items-start gap-3">
                                        <div className="bg-gray-50 dark:bg-gray-800 p-2 rounded-lg text-teal-500">
                                            <span className="material-symbols-outlined "><GraduationCap /></span>
                                        </div>
                                        <div>
                                            <p className="text-xs  text-teal-300">Current School</p>
                                            <p className="text-sm font-bold text-teal-500">{data?.school?.name || 'Not Assigned'}</p>
                                        </div>
                                    </div>
                                    <div className="flex items-start gap-3">
                                        <div className="bg-gray-50 dark:bg-gray-800 p-2 rounded-lg text-teal-500">
                                            <span className="material-symbols-outlined"><DoorOpen /></span>
                                        </div>
                                        <div>
                                            <p className="text-xs text-teal-300">Classroom</p>
                                            <p className="text-sm font-bold text-teal-500">{data?.school_class?.name  || 'Not Assigned'}</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="lg:col-span-6 space-y-8">
                            <div className="bg-white dark:bg-[#252a36] rounded-xl p-8 border border-gray-100 dark:border-gray-800 shadow-sm">
                                <div className="mb-8">
                                    {/* <h2 className="text-2xl font-bold text-teal-500 dark:text-white mb-2">Quick Action</h2> */}
                                    {/* <p className="text-gray-500 dark:text-gray-400">Search and request enrollment for new educational institutions.</p> */}
                                </div>



                                <div className="flex max-sm:flex-col max-sm:h-28 gap-3 w-full lg:w-auto">
                                    <button disabled={data?.status === 'approved'} onClick={(e) => ApproveRequest(e, data?.id)} className="flex-1 cursor-pointer bg-teal-500 text-white disabled:bg-gray-400 disabled:text-white py-2.5 rounded-lg text-sm font-bold shadow-sm hover:opacity-90 transition-all flex items-center justify-center gap-2">
                                        <span className="material-symbols-outlined text-lg"><CheckCircle2 /></span>
                                        Approve
                                    </button>
                                    <button disabled={data?.status === 'rejected'} onClick={(e) => RejectRequest(e, data?.id)} className="flex-1 cursor-pointer  dark:bg-gray-700  dark:text-gray-200 border border-gray-200 disabled:bg-gray-400 disabled:text-white dark:border-gray-600 py-2.5 rounded-lg text-sm font-bold bg-red-200 text-red-600 hover:border-red-100 transition-all flex items-center justify-center gap-2">
                                        <span className="material-symbols-outlined text-lg"><XCircleIcon /></span>
                                        Reject
                                    </button>
                                </div>

                                {/* <!-- Session Results List --> */}
                                <section className="bg-white mt-4 dark:bg-background-dark p-6 rounded-xl shadow-sm border border-[#e7f3f3] dark:border-[#223a3a]">
                                    <h2 className="text-xl text-teal-500 font-bold mb-6 flex gap-2"><InfoIcon/> Information</h2>
                                    <div className="space-y-3 text-teal-500">
                                        {/* <!-- Result Row 1 --> */}
                                        <div className="group flex max-sm:flex-col items-center  justify-between p-4 rounded-lg bg-background-light dark:bg-[#1a2e2e] hover:ring-1 hover:ring-primary transition-all">
                                            <div className="flex  items-center gap-4">
                                                <div className="size-10 rounded bg-white dark:bg-background-dark flex items-center justify-center text-primary shadow-sm">
                                                    <span className="material-symbols-outlined"><Globe /></span>
                                                </div>
                                                <div>
                                                    <p className="font-bold text-sm">Country</p>
                                                    <p className="text-xs text-[#4c9a9a]">{data?.child?.address?.country}</p>
                                                </div>
                                            </div>
                                            
                                        </div>
                                        {/* <!-- Result Row 2 --> */}
                                        <div className="group flex max-sm:flex-col items-center justify-between p-4 rounded-lg bg-background-light dark:bg-[#1a2e2e] hover:ring-1 hover:ring-primary transition-all">
                                            <div className="flex  items-center gap-4">
                                                <div className="size-10 rounded bg-white dark:bg-background-dark flex items-center justify-center text-primary shadow-sm">
                                                    <span className="material-symbols-outlined"><Globe /></span>
                                                </div>
                                                <div>
                                                    <p className="font-bold text-sm">State</p>
                                                    <p className="text-xs text-[#4c9a9a]">{data?.child?.address?.state}</p>
                                                </div>
                                            </div>



                                            {/* <div className="flex gap-2">
                                                <button className="p-2 text-[#4c9a9a] hover:text-primary transition-colors">
                                                    <span className="material-symbols-outlined"><Eye /></span>
                                                </button>
                                                <button className="p-2 text-[#4c9a9a] hover:text-primary transition-colors">
                                                    <span className="material-symbols-outlined"><Download /></span>
                                                </button>
                                            </div> */}

                                           


                                            
                                        </div>

                                         <div className="group flex max-sm:flex-col items-center  justify-between p-4 rounded-lg bg-background-light dark:bg-[#1a2e2e] hover:ring-1 hover:ring-primary transition-all">
                                            <div className="flex  items-center gap-4">
                                                <div className="size-10 rounded bg-white dark:bg-background-dark flex items-center justify-center text-primary shadow-sm">
                                                    <span className="material-symbols-outlined"><Globe /></span>
                                                </div>
                                                <div>
                                                    <p className="font-bold text-sm">City</p>
                                                    <p className="text-xs text-[#4c9a9a]">{data?.child?.address?.city}</p>
                                                </div>
                                            </div>
                                            
                                        </div>

                                        



                                    </div>
                                </section>

                            </div>



                            {/* <div className="bg-white dark:bg-white rounded-xl p-6 border border-teal-500 flex gap-4 items-start">
                                <span className="material-symbols-outlined text-primary"><Info /></span>
                                <div>
                                    <h4 className="font-bold text-sm text-primary mb-1">How it works</h4>
                                    <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                                        Use the search bar to find partner institutions. Once you've found the desired school, click 'Request Admission' to share your child's basic profile and academic history with their registrar department.
                                    </p>
                                </div>
                            </div> */}


                        </div>
                    </div>
                </div>
            </main>
        </>
    )
}

export default StudentRequestProfile
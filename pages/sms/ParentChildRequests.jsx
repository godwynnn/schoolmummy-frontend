import { ChevronDown, Download, SortDescIcon, CheckCircle2, XCircleIcon, ChevronRight, ChevronLeft } from 'lucide-react'
import React, { useState, useEffect } from 'react'
import StudentAdmissionCard from './components/StudentAdmissionCard'
import { submitRequest } from '../../utils/submitRequest'
import { useParams } from 'react-router-dom'
import toastMessage from '../../utils/toast'
import CircularLoading from '../../components/CircularLoading'
import { Eye } from 'lucide-react'
import CustomSelect from '../../components/CustomSelect'
import CustomDropdown from '../../components/CustomDropdown'
import MenuItem from '@mui/material/MenuItem';
import FormControl from '@mui/material/FormControl';
import Select from '@mui/material/Select';
import ParentChildAccessRequestCard from './components/ParentChildAccessRequestCard'

function ParentChildRequests({school}) {
    const [requests, setRequests] = useState(null) 
    const [Loading, setLoading] = useState(true)
    const [status, SetStatus] = useState('all')
    const [filterClass, SetFilterClass] = useState('all')
    const { sid } = useParams()


    useEffect(() => {
            setLoading(true)
            submitRequest({
                url: `/parent/all/request/access/${sid}`,
                method: 'GET',
                params: { 'status': status, 'class': filterClass },
                onSuccess: (res) => {
                    setRequests(res?.data)
                    setLoading(false)
                },
                onError: () => {
                    toastMessage('error', 'An error occured')
                }
    
            })
        }, [status,filterClass])
        // console.log(requests)


        const TotalPending = requests?.filter((student) => {
        return student?.status === 'pending'
    })


    const TotalApproved = requests?.filter((student) => {
        return student?.status === 'approved'
    })


    const TotalRejected = requests?.filter((student) => {
        return student?.status === 'rejected'
    })


    return (
        <>
            {!Loading ?
                <main className="flex-1 max-w-[1200px] mx-auto w-full px-4 md:px-10 py-8">
                    {/* <!-- Page Heading --> */}
                    <div className="flex flex-wrap justify-between items-end gap-4 mb-8">
                        <div className="flex flex-col gap-2">
                            <p className="text-teal-700 dark:text-white text-4xl font-black leading-tight tracking-tight">Parents Requests</p>
                            {/* <p className="text-[#618989] dark:text-gray-400 text-base font-normal">Review and process student applications for the 2024 academic year.</p> */}
                        </div>
                        {/* <button className="flex min-w-[84px] cursor-pointer items-center justify-center rounded-lg h-10 px-5 bg-teal-500 text-white text-sm font-bold tracking-wide shadow-sm hover:opacity-90 transition-all">
                            <span className="material-symbols-outlined mr-2 text-lg"><Download /></span>
                            <span className="truncate">Export CSV</span>
                        </button> */}
                    </div>
                    {/* <!-- Stats Bar --> */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
                        <div className="flex flex-col gap-2 rounded-xl p-6 border border-[#dbe6e6] dark:border-gray-700 bg-white dark:bg-gray-800/50">
                            <p className="text-[#618989] dark:text-gray-400 text-sm font-medium uppercase tracking-wider">Pending</p>
                            <p className="text-[#111818] dark:text-white text-3xl font-extrabold">{TotalPending?.length}</p>
                        </div>
                        <div className="flex flex-col gap-2 rounded-xl p-6 border border-[#dbe6e6] dark:border-gray-700 bg-white dark:bg-gray-800/50">
                            <p className="text-[#618989] dark:text-gray-400 text-sm font-medium uppercase tracking-wider">Approved</p>
                            <p className="text-primary text-3xl font-extrabold">{TotalApproved?.length}</p>
                        </div>
                        <div className="flex flex-col gap-2 rounded-xl p-6 border border-primary/30 bg-primary/5 dark:bg-primary/10">
                            <p className="text-[#111818] dark:text-white text-sm font-medium uppercase tracking-wider">Declined</p>
                            <p className="text-[#111818] dark:text-white text-3xl font-extrabold">{TotalRejected?.length}</p>
                        </div>
                    </div>
                    {/* <!-- Toolbar & Filters --> */}
                    <div className="flex flex-col md:flex-row justify-between items-center gap-4 mb-6 bg-[#f0f4f4]/50 dark:bg-gray-800/30 p-4 rounded-xl">
                        <div className="flex gap-3 overflow-x-hidden w-full md:w-[50%]   max-sm:flex-col max-sm:w-full pb-2 md:pb-0">
                            {/* <button className="flex h-9 shrink-0 items-center justify-center gap-x-2 rounded-lg bg-white dark:bg-gray-800 px-4 shadow-sm border border-gray-100 dark:border-gray-700">
                            <p className="text-sm font-semibold">All Grades</p>
                            <span className="material-symbols-outlined text-lg"><ChevronDown/></span>
                        </button> */}




                            <button className="flex w-auto md:w-[50%] sm:w-[50%] h-12 shrink-0 items-center justify-center gap-x-2 rounded-lg bg-white dark:bg-gray-800 px-4 shadow-sm border border-gray-100 dark:border-gray-700">
                                {/* <p className="text-sm font-semibold">Status</p>
                            <span className="material-symbols-outlined text-lg"><ChevronDown/></span> */}
                                <CustomDropdown
                                    options={[
                                        { 'title': 'All', 'value': 'all' },
                                        { 'title': 'Pending', 'value': 'pending' },
                                        { 'title': 'Approved', 'value': 'approved' },
                                        { 'title': 'Rejected', 'value': 'rejected' },

                                    ]}

                                    onChange={(e) => SetStatus(e.target.value)}
                                    label={'Status'}
                                    value={status}
                                />
                            </button>



                            <button className="flex h-12 w-auto  md:w-[50%] sm:w-[50%] shrink-0 items-center justify-center gap-x-2 rounded-lg bg-white dark:bg-gray-800 px-4 shadow-sm border border-gray-100 dark:border-gray-700">
                                <CustomDropdown


                                    onChange={(e) => SetFilterClass(e.target.value)}
                                    label={'Grade'}
                                    options={[
                                        { 'title': 'All', 'value': 'all' },
                                        ...school?.classes.map((val) => ({ 'title': val?.name, 'value': val?.name }))

                                    ]}
                                    value={filterClass}
                                   
                                />
                                {/* <span className="material-symbols-outlined text-lg"><SortDescIcon /></span> */}
                            </button>
                        </div>

                        {/* <button className="flex w-full md:w-auto items-center justify-center rounded-lg h-10 bg-teal-500 text-white gap-2 text-sm font-bold px-6 shadow-md hover:shadow-lg transition-all">
                            <span className="material-symbols-outlined text-lg"><CheckCircle2 /></span>
                            <span className="truncate">Batch Approve Selection</span>
                        </button> */}
                    </div>


                    {/* <!-- Bento Grid of Requests --> */}
                    <ParentChildAccessRequestCard requests={requests} setRequests={setRequests} />




                    {/* <!-- Pagination --> */}
                    {/* <div className="flex items-center justify-center gap-2 py-10">
                        <button className="flex items-center justify-center h-10 w-10 rounded-lg border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800">
                            <span className="material-symbols-outlined"><ChevronLeft /></span>
                        </button>
                        <button className="h-10 w-10 rounded-lg bg-primary text-white font-bold">1</button>
                        <button className="h-10 w-10 rounded-lg border border-transparent hover:bg-gray-50 dark:hover:bg-gray-800 font-bold">2</button>
                        <button className="h-10 w-10 rounded-lg border border-transparent hover:bg-gray-50 dark:hover:bg-gray-800 font-bold">3</button>
                        <span className="px-2 text-gray-400">...</span>
                        <button className="h-10 w-10 rounded-lg border border-transparent hover:bg-gray-50 dark:hover:bg-gray-800 font-bold">12</button>
                        <button className="flex items-center justify-center h-10 w-10 rounded-lg border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800">
                            <span className="material-symbols-outlined"><ChevronRight /></span>
                        </button>
                    </div> */}
                </main>

                :
                <CircularLoading />

            }

        </>
    )
}

export default ParentChildRequests
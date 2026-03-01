import { Plus } from 'lucide-react'
import React, { useEffect, useState } from 'react'
import { submitRequest } from '../../../utils/submitRequest'
import { formatDateTime } from '../../../utils/DateTimeFormat'
import { Link, useNavigate } from 'react-router-dom'

function Contracts() {
    const [status, setStatus] = useState('all')
    const [contracts, setContracts] = useState(null)
    const navigate = useNavigate()

    useEffect(() => {
        submitRequest({
            url: '/parent/contracts',
            method: 'GET',
            params: { 'status': status },
            onSuccess: (res) => {
                console.log(res)
                setContracts(res?.data)
            }
        })
    }, [])



    const TotalPending = contracts?.filter((contract) => {
        
        return contract?.status === "pending";
    });

    const TotalApproved = contracts?.filter((contract) => {
        return contract?.status === "approved";
    });

    const TotalRejected = contracts?.filter((contract) => {
        return contract?.status === "rejected";
    });

    const TotalCompleted = contracts?.filter((contract) => {
        return contract?.status === "completed";
    });
    return (
        <>
            <main className="flex-1 px-4 lg:px-10 py-8 max-w-[1440px] mx-auto w-full">
                {/* <!-- Page Heading --> */}
                <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
                    <div className="flex flex-col gap-1">

                        <h1 className="text-[#111818] dark:text-white text-4xl font-black leading-tight tracking-tight">Contracts</h1>
                    </div>
                    <div className="flex gap-3">

                        <button className="flex items-center justify-center rounded-lg h-11 px-5 bg-gray-400 text-white text-sm font-bold shadow-sm hover:shadow-md transition-all">
                            <span className="material-symbols-outlined mr-2"><Plus /></span> Create New
                        </button>
                    </div>
                </div>
                {/* <!-- Stats Bar --> */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
                    
                    <div className="bg-white dark:bg-[#1a2e2e] p-5 rounded-xl border border-[#dbe6e6] dark:border-[#2a3f3f] shadow-sm">
                        <p className="text-primary text-xs font-bold uppercase tracking-wider">Pending</p>
                        <p className="text-3xl font-black mt-1">{TotalPending?.length || 0}</p>
                    </div>
                    <div className="bg-white dark:bg-[#1a2e2e] p-5 rounded-xl border border-[#dbe6e6] dark:border-[#2a3f3f] shadow-sm">
                        <p className="text-[#618989] text-xs font-bold uppercase tracking-wider">Approved</p>
                        <p className="text-3xl font-black mt-1">{TotalApproved?.length || 0}</p>
                    </div>
                    <div className="bg-white dark:bg-[#1a2e2e] p-5 rounded-xl border border-[#dbe6e6] dark:border-[#2a3f3f] shadow-sm">
                        <p className="text-blue-500 text-xs font-bold uppercase tracking-wider">Rejected</p>
                        <p className="text-3xl font-black mt-1">{TotalRejected?.length || 0}</p>
                    </div>
                    <div className="bg-white dark:bg-[#1a2e2e] p-5 rounded-xl border border-[#dbe6e6] dark:border-[#2a3f3f] shadow-sm">
                        <p className="text-green-500 text-xs font-bold uppercase tracking-wider">Completed</p>
                        <p className="text-3xl font-black mt-1">{TotalCompleted?.length || 0}</p>
                    </div>
                </div>
                {/* <!-- Chips & Filtering --> */}
                <div className="flex flex-wrap items-center justify-between gap-4 mb-6 bg-white dark:bg-[#1a2e2e] p-3 rounded-xl border border-[#dbe6e6] dark:border-[#2a3f3f]">
                    {/* <div className="flex gap-2 p-1 overflow-x-auto no-scrollbar">
                        <button className="flex h-9 shrink-0 items-center justify-center gap-x-2 rounded-lg bg-gray-500 text-white px-4 text-sm font-bold">
                            All Requests
                        </button>
                        <button className="flex h-9 shrink-0 items-center justify-center gap-x-2 rounded-lg bg-[#f0f4f4] dark:bg-[#112121] text-[#111818] dark:text-gray-300 px-4 text-sm font-medium hover:bg-primary/10 transition-colors">
                            Pending <span className="bg-primary/20 text-primary px-1.5 rounded text-[10px] font-bold">42</span>
                        </button>

                    </div> */}
                    {/* <div className="flex gap-2">
                        <button className="flex h-9 items-center justify-center gap-2 rounded-lg bg-[#f0f4f4] dark:bg-[#112121] text-[#111818] dark:text-gray-300 px-4 text-sm font-medium border border-[#dbe6e6] dark:border-[#2a3f3f]">
                            <span className="material-symbols-outlined text-lg">filter_list</span> Filter
                        </button>
                        <button className="flex h-9 items-center justify-center gap-2 rounded-lg bg-[#f0f4f4] dark:bg-[#112121] text-[#111818] dark:text-gray-300 px-4 text-sm font-medium border border-[#dbe6e6] dark:border-[#2a3f3f]">
                            <span className="material-symbols-outlined text-lg">sort</span> Sort
                        </button>
                    </div> */}
                </div>
                {/* <!-- Table Section --> */}
                <div className="bg-white dark:bg-[#1a2e2e] rounded-xl border border-[#dbe6e6] dark:border-[#2a3f3f] shadow-lg overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left table-zebra">
                            <thead>
                                <tr className="bg-[#f0f4f4] dark:bg-[#112121] border-b border-[#dbe6e6] dark:border-[#2a3f3f]">
                                    <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-[#618989]">Child Name</th>
                                    {/* <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-[#618989]">Grade</th> */}
                                    <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-[#618989]">Tutor Name</th>
                                    <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-[#618989]">Start Date</th>
                                    <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-[#618989] text-center">Duration</th>
                                    <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-[#618989]">Status</th>

                                </tr>
                            </thead>
                            <tbody className="divide-y divide-[#dbe6e6] dark:divide-[#2a3f3f]">
                                {/* <!-- Row 1 --> */}
                                {contracts?.map((contract) => {
                                    return (

                                        <tr className="hover:bg-primary/5 transition-colors cursor-pointer" onClick={() => navigate(`/parentconsole/contract/${contract?.id}`)}>

                                            <td className="px-6 py-4">
                                                <div className="flex items-center gap-3">
                                                    {/* <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold">AJ</div> */}
                                                    <div className="font-bold text-[#111818] dark:text-white">{contract?.child?.first_name}  {contract?.child?.last_name}</div>
                                                </div>
                                            </td>
                                            {/* <td className="px-6 py-4 text-sm font-medium text-[#111818] dark:text-gray-300">Grade 4</td> */}
                                            <td className="px-6 py-4">
                                                <div className="text-sm font-semibold text-[#111818] dark:text-gray-300">{contract?.teacher?.first_name} {contract?.teacher?.last_name}</div>
                                                <div className="text-xs text-[#618989]">{contract?.teacher?.email}</div>
                                            </td>
                                            <td className="px-6 py-4 text-sm text-[#618989] font-medium">{formatDateTime(contract?.requested_start_date)}</td>
                                            <td className="px-6 py-4 text-sm text-[#618989] font-medium text-center">{contract?.duration}</td>
                                            <td className="px-6 py-4">
                                                <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-bold   ">
                                                    {contract?.status}
                                                </span>
                                            </td>
                                            {/* <td className="px-6 py-4">
                                        <div className="flex items-center justify-center gap-2">
                                            <button className="bg-primary text-white text-xs font-bold py-2 px-4 rounded-lg hover:bg-primary/90 transition-all shadow-sm">Approve</button>
                                            <button className="border border-red-200 text-red-500 text-xs font-bold py-2 px-4 rounded-lg hover:bg-red-50 transition-all">Reject</button>
                                            <button className="p-1 text-[#618989] hover:text-[#111818] transition-colors">
                                                <span className="material-symbols-outlined">more_vert</span>
                                            </button>
                                        </div>
                                    </td> */}
                                        </tr>

                                    )
                                })}


                            </tbody>
                        </table>
                    </div>

                </div>
            </main>
        </>
    )
}

export default Contracts
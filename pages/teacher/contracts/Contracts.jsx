import { ChevronLeft, ChevronRight, Download, Globe, Lightbulb, MoreHorizontal, MoreVertical, Search } from 'lucide-react'
import React, { useEffect, useState } from 'react'
import { Dropdown, DropdownItem, Button } from "flowbite-react";
import { submitRequest } from '../../../utils/submitRequest';
import { formatDateTime } from '../../../utils/DateTimeFormat';
import ContractCard from './components/ContractCard';
import toastMessage from '../../../utils/toast';



const status = [
    {
        title: 'Accept',
        value: 'accepted'
    },
    {
        title: 'Reject',
        value: 'rejected'
    },
    {
        title: 'Complete',
        value: 'completed'
    },
    {
        title: 'Cancel',
        value: 'Cancelled'
    },
]

function Contracts() {
    const [contracts, setContracts] = useState()
    const [contractStatus, setContractStatus] = useState('all')
    const [statusLoading,setStatusLoading]=useState(false)

    useEffect(() => {
        submitRequest({
            url: '/teacher/service',
            params: { 'status': contractStatus },
            method: 'GET',
            onSuccess: (res) => {
                setContracts(res?.data)
            }
        })

    }, [])



    const handleStatusUpdate = (val, contractId) => {
        setStatusLoading(true)
        submitRequest({
            url: `/teacher/service/status/${contractId}`,
            method: 'PUT',
            data: {"service_status": val},
            onSuccess: (res) => {
                setContracts((prev) =>
                    prev.map((contract) => (contract?.id === contractId ? res?.data : contract)),
                );
                toastMessage('success','status Updated')
                setStatusLoading(false)
                
            },
            onError:()=>{
                toastMessage('error',res?.message)
                setStatusLoading(false)
            }
        })

    }





    return (
        <>
            <main className="flex-1 px-8 py-8">
                <div className="mx-auto max-w-7xl">
                    {/* <!-- Header & Stats --> */}
                    <div className="mb-8 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
                        <div>
                            <h1 className="text-2xl font-black tracking-tight text-neutral-600">Booking Requests &amp; Contracts</h1>
                            <p className="mt-1 text-neutral-500">Efficiently manage your student engagements and pending session requests.</p>
                        </div>
                        <div className="flex gap-3">
                            {/* <div className="flex flex-col rounded-lg border border-neutral-200 bg-white px-5 py-3 shadow-sm min-w-[140px]">
                                <span className="text-xs font-semibold uppercase tracking-wider text-neutral-400">Total Active</span>
                                <div className="mt-1 flex items-baseline gap-2">
                                    <span className="text-2xl font-bold text-neutral-800">12</span>
                                    <span className="text-xs font-medium text-primary">+2%</span>
                                </div>
                            </div> */}
                            <div className="flex flex-col rounded-lg border border-neutral-200 bg-white px-5 py-3 shadow-sm min-w-[140px]">
                                <span className="text-xs font-semibold uppercase tracking-wider text-neutral-400">Pending</span>
                                <div className="mt-1 flex items-baseline gap-2">
                                    <span className="text-2xl font-bold text-neutral-800">05</span>
                                    {/* <span className="text-xs font-medium text-primary">+15%</span> */}
                                </div>
                            </div>

                        </div>
                    </div>
                    {/* <!-- Filters --> */}
                    <div className="mb-6 flex flex-wrap items-center gap-4 border-b border-neutral-100 pb-4">
                        {/* <div className="flex items-center gap-1 rounded-lg bg-neutral-100 p-1">
                            <button className="rounded-md bg-white px-4 py-1.5 text-xs font-bold shadow-sm text-neutral-800">All Bookings</button>
                            <button className="px-4 py-1.5 text-xs font-bold text-neutral-500 hover:text-neutral-800">Requests</button>
                            <button className="px-4 py-1.5 text-xs font-bold text-neutral-500 hover:text-neutral-800">Active Contracts</button>
                        </div> */}
                        {/* <div className="h-8 w-px bg-neutral-200 mx-2"></div> */}
                        
                        <div className="flex flex-1 items-center gap-4">
                            {/* <div className="relative flex-1 max-w-sm">
                                <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400 text-lg"><Search /></span>
                                <input className="w-full rounded-lg border border-neutral-200 bg-white pl-10 text-sm focus:border-primary focus:ring-1 focus:ring-primary" placeholder="Search student name or subject..." type="text" />
                            </div> */}
                            {/* <select className="rounded-lg border border-neutral-200 bg-white text-sm focus:border-primary focus:ring-1 focus:ring-primary py-2 px-3 pr-8">
                                <option>All Subjects</option>
                                <option>Mathematics</option>
                                <option>Physics</option>
                                <option>Chemistry</option>
                            </select> */}
                            <select className="rounded-lg border border-neutral-200 bg-white text-sm focus:border-primary focus:ring-1 focus:ring-primary py-2 px-3 pr-8">
                                <option>Status: All</option>
                                <option>Pending</option>
                                <option>Active</option>
                                <option>Completed</option>
                            </select>
                        </div>
                    </div>
                    {/* <!-- High-Density Table Container --> */}
                    <div className="overflow-x-auto overflow-y-visible rounded-xl border border-neutral-200 bg-white shadow-sm">
                        <table className="w-full text-left text-sm high-density-table border-collapse">
                            <thead>
                                <tr className="bg-neutral-50 border-b border-neutral-200">
                                    <th className="px-6 py-3 font-semibold text-neutral-500 uppercase tracking-wider text-[11px]">Student Name</th>
                                    {/* <th className="px-4 py-3 font-semibold text-neutral-500 uppercase tracking-wider text-[11px]">Subject</th> */}
                                    <th className="px-4 py-3 font-semibold text-neutral-500 uppercase tracking-wider text-[11px]">Request Date</th>
                                    {/* <th className="px-4 py-3 font-semibold text-neutral-500 uppercase tracking-wider text-[11px]">Session Type</th> */}
                                    <th className="px-4 py-3 font-semibold text-neutral-500 uppercase tracking-wider text-[11px]">Hourly Rate</th>
                                    <th className="px-4 py-3 font-semibold text-neutral-500 uppercase tracking-wider text-[11px]">Status</th>
                                    <th className="px-6 py-3 font-semibold text-neutral-500 uppercase tracking-wider text-[11px] text-right">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-neutral-100">
                                {/* <!-- Row 1: Pending --> */}
                                {contracts?.map((contract) => {
                                    const filteredStatus =
                                        contract?.status === 'pending' || contract?.status === 'rejected'
                                            ? status.filter(s => ['Accept', 'Reject'].includes(s.title))
                                            : status.filter(s => ['Cancel', 'Complete'].includes(s.title));
                                    return (
                                        <tr className="hover:bg-neutral-50/50 transition-colors group">
                                            <td className="px-6">
                                                <div className="flex items-center gap-3">
                                                    <div className="h-8 w-8 rounded-full bg-neutral-200 flex items-center justify-center font-bold text-xs text-neutral-500">AT</div>
                                                    <span className="font-medium text-neutral-800">{contract?.child?.first_name} {contract?.child?.last_name}</span>
                                                </div>
                                            </td>
                                            {/* <td className="px-4 text-neutral-600">Advanced Mathematics</td> */}
                                            <td className="px-4 text-neutral-500">{formatDateTime(contract?.date_time_created)}</td>
                                            {/* <td className="px-4">
                                        <div className="flex items-center gap-1.5 text-neutral-600">
                                            <span className="material-symbols-outlined text-[18px]"><Globe/></span>
                                            <span>Online</span>
                                        </div>
                                    </td> */}
                                            <td className="px-4 font-medium text-neutral-800">N{contract?.proposed_rate}/hr</td>
                                            <td className="px-4">
                                                <span className="status-badge-pending px-2.5 py-0.5 rounded-full text-[11px] font-bold uppercase">{contract?.status}</span>
                                            </td>
                                            <td className="px-0 relative">
                                                <div className="flex justify-end-safe relative">

                                                    <ContractCard
                                                        handleStatusUpdate={handleStatusUpdate}
                                                        filteredStatus={filteredStatus}
                                                        contract={contract}
                                                        statusLoading={statusLoading}
                                                        />

                                                </div>
                                            </td>
                                        </tr>
                                    )
                                })}





                            </tbody>
                        </table>
                        {/* <!-- Pagination --> */}
                        <div className="flex items-center justify-between border-t border-neutral-100 bg-white px-6 py-4">
                            <span className="text-xs font-medium text-neutral-500">Showing 1-5 of 17 records</span>

                        </div>
                    </div>
                    {/* <!-- Action Dropdown Illustration (Visible for UI design demonstration) --> */}
                    <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-3">

                        {/* <!-- Helpful Tip --> */}
                        <div className="lg:col-span-3 rounded-xl border border-primary/20 bg-primary/5 p-6 flex flex-col justify-center">
                            <div className="flex items-start gap-4">
                                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-slate-500 text-slate-200">
                                    <span className="material-symbols-outlined"><Lightbulb /></span>
                                </div>
                                <div>
                                    <h4 className="text-base font-bold text-neutral-800">Tutor Efficiency Pro-Tip</h4>
                                    <p className="mt-1 text-sm text-neutral-600 leading-relaxed">
                                        Keep your response time under 2 hours to increase your visibility in search results. You can now accept requests directly from the table action menu to save time during your busy tutoring blocks.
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

export default Contracts
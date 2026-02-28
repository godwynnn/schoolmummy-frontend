import { Banknote, ChevronDown, Eye, LucideFileBadge2, Send } from 'lucide-react'
import React, { useEffect, useState } from 'react'
import Button from '../../../components/Button'
import { useModalContext } from '../../../contexts/ModalContext';
// import Management from './components/Management';
import { submitRequest } from '../../../utils/submitRequest';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { formatDateTime } from '../../../utils/DateTimeFormat';
import toastMessage from '../../../utils/toast';
import CircularLoading from '../../../components/CircularLoading';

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


function ContractDetail() {
    const { setModalStatus } = useModalContext();
    const [contract, setContract] = useState()
    const [serviceFee, setServiceFee] = useState()
    const [statusLoading, setStatusLoading] = useState(false)
    const { pacid } = useParams()
    const navigate=useNavigate()

    useEffect(() => {
        submitRequest({
            url: `/parent/contract/${pacid}`,
            method: 'GET',
            onSuccess: (res) => {
                // console.log(res)
                setContract(res?.data)
                setServiceFee(res?.service_fee)
            }
        })
    }, [])


    const filteredStatus =
        contract?.status === 'pending' || contract?.status === 'rejected'
            ? status.filter(s => ['Accept', 'Reject'].includes(s.title))
            : status.filter(s => ['Cancel', 'Complete'].includes(s.title));



    const ApproveInvoiceRequest = (id) => {
        submitRequest({
            url: `/teacher/pay/request/approve/${id}`,
            method: 'POST',
            onSuccess: (res) => {
                // console.log(res)
            },
            onError: (res) => {
                // console.log(res)
            }
        })
    }


    const RejectInvoiceRequest = (id) => {
        submitRequest({
            url: `/teacher/pay/request/reject/${id}`,
            method: 'POST',
            onSuccess: (res) => {
                // console.log(res)
            },
            onError: (res) => {
                // console.log(res)
            }
        })
    }


    return (
        <>
            <main className="flex-1 max-w-[1200px] mx-auto w-full px-6 py-8">
                {/* <!-- Page Title & Status --> */}
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
                    <div className="space-y-1">
                        <h1 className="text-2xl font-extrabold tracking-tight text-charcoal">Contract Management</h1>
                        <p className="text-secondary-gray text-base">Overview of your active tutoring agreement with Alex Johnson.</p>
                    </div>
                    <div className="flex flex-col gap-2 min-w-[200px]">
                        <label className="text-xs font-bold uppercase tracking-wider text-secondary-gray">Contract Status</label>
                        <div className="relative group">


                            <div className="appearance-none w-full bg-white border border-slate-200 rounded-lg px-4 py-2.5 pr-10 text-sm font-semibold focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all cursor-pointer">



                                <p


                                >
                                    {contract?.status}
                                </p>

                            </div>




                            <span className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-secondary-gray"><ChevronDown /></span>
                        </div>
                    </div>
                </div>
                <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                    {/* <!-- Main Contract Content --> */}
                    <div className="lg:col-span-3 space-y-8 max-sm:order-2">
                        {/* <!-- Contract Overview Card --> */}
                        <section className="bg-white rounded-xl border border-slate-100 shadow-sm overflow-hidden">
                            <div className="p-1 bg-primary/5 border-b border-slate-100 px-6 py-4 flex items-center gap-3">
                                <span className="material-symbols-outlined text-primary"><LucideFileBadge2 /></span>
                                <h3 className="font-bold text-charcoal">Contract Details</h3>
                            </div>
                            <div className="p-6">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-y-6 gap-x-12">
                                    <div className="space-y-1">
                                        <p className="text-xs font-semibold text-secondary-gray uppercase tracking-wide">Student Name</p>
                                        <p className="text-md font-bold text-charcoal">{contract?.child?.first_name} {contract?.child?.last_name}</p>
                                    </div>
                                    <div className="space-y-1">
                                        <p className="text-xs font-semibold text-secondary-gray uppercase tracking-wide">Subject</p>
                                        <p className="text-md font-bold text-charcoal">{contract?.subject}</p>
                                    </div>
                                    <div className="space-y-1">
                                        <p className="text-xs font-semibold text-secondary-gray uppercase tracking-wide">Hourly Rate</p>
                                        <p className="text-md font-bold text-charcoal">N{contract?.proposed_rate} <span className="text-sm font-normal text-secondary-gray">/ hour</span></p>
                                    </div>
                                    <div className="space-y-1">
                                        <p className="text-xs font-semibold text-secondary-gray uppercase tracking-wide">Start Date</p>
                                        <p className="text-md font-bold text-charcoal">{formatDateTime(contract?.requested_start_date)}</p>
                                    </div>
                                    <div className="space-y-1">
                                        <p className="text-xs font-semibold text-secondary-gray uppercase tracking-wide">Total Hours Logged</p>
                                        <p className="text-md font-bold text-charcoal">32.5 <span className="text-sm font-normal text-secondary-gray">hrs</span></p>
                                    </div>
                                    <div className="space-y-1">
                                        <p className="text-xs font-semibold text-secondary-gray uppercase tracking-wide">Total Earned to Date</p>
                                        <p className="text-md font-bold text-primary">$1,787.50</p>
                                    </div>
                                </div>
                            </div>
                        </section>
                        {/* <!-- Activity / Timeline (High Density Table) --> */}
                        <section className="bg-white rounded-xl border border-slate-100 shadow-sm overflow-hidden">
                            <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
                                <h3 className="font-bold text-charcoal">Recent Sessions</h3>
                                <button className="text-primary text-sm font-semibold hover:underline">View All</button>
                            </div>
                            <div className="overflow-x-auto">
                                <table className="w-full text-left border-collapse">
                                    <thead className="bg-slate-50">
                                        <tr>
                                            <th className="px-6 py-3 text-[11px] font-bold uppercase tracking-wider text-secondary-gray border-b border-slate-100">Date</th>
                                            <th className="px-6 py-3 text-[11px] font-bold uppercase tracking-wider text-secondary-gray border-b border-slate-100">Duration (Request)</th>
                                            <th className="px-6 py-3 text-[11px] font-bold uppercase tracking-wider text-secondary-gray border-b border-slate-100">Duration (Total)</th>
                                            <th className="px-6 py-3 text-[11px] font-bold uppercase tracking-wider text-secondary-gray border-b border-slate-100">Status</th>
                                            <th className="px-6 py-3 text-[11px] font-bold uppercase tracking-wider text-secondary-gray border-b border-slate-100">Amount</th>
                                            
                                            <th className="px-6 py-3 text-[11px] font-bold uppercase tracking-wider text-secondary-gray border-b border-slate-100 text-right">Action</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-slate-50">
                                        {contract?.invoices?.map((invoice) => {

                                            return (
                                                
                                                    <tr onClick={()=>navigate(`/parentconsole/teacher-invoice/${invoice?.id}`)} key={invoice?.id} className="hover:bg-slate-50/50 transition-colors">
                                                        <td className="px-6 py-3 text-sm font-medium text-charcoal">{formatDateTime(invoice?.date_time_created)}</td>
                                                        <td className="px-6 py-3 text-sm text-secondary-gray">
                                                            {invoice?.duration} hrs
                                                        </td>
                                                        <td className="px-6 py-3 text-sm font-semibold text-charcoal">{invoice?.contract?.duration}</td>
                                                        <td className="px-6 py-3">
                                                            <span className="inline-flex items-center px-2 py-0.5 rounded text-[11px] font-bold bg-green-100 text-green-700 uppercase">{invoice?.status}</span>
                                                        </td>
                                                        <td className="px-6 py-3 text-sm font-semibold text-charcoal">${invoice?.amount_requested}</td>
                                                        
                                                        <td className="px-2 py-3  space-x-2 md:grid sm:grid grid-cols-2 gap-2 ">
                                                            <Button
                                                                text={'View'}
                                                                Icon={Eye}
                                                                // onClick={()=>ApproveInvoiceRequest(invoice?.id)}

                                                                className="text-white text-sm p-2 col-span-2 rounded-md bg-teal-500 hover:text-primary transition-colors"
                                                            />
                                                            {/* <Button
                                                        text={'Cancel'}
                                                         onClick={()=>RejectInvoiceRequest(invoice?.id)}
                                                        className="text-white text-sm p-2  col-span-1 rounded-md bg-red-600 hover:text-primary transition-colors"
                                                    /> */}

                                                        </td>
                                                    </tr>

                                                )
                                        })}


                                    </tbody>
                                </table>
                            </div>
                        </section>
                    </div>
                    {/* <!-- Payment Sidebar --> */}


                </div>
            </main>
        </>
    )
}

export default ContractDetail
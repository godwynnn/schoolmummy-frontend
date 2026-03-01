import { CalendarCheck2, CheckCircle, ChevronRight, X } from 'lucide-react'
import React, { useEffect, useState } from 'react'
import { submitRequest } from '../../utils/submitRequest'
import { useParams } from 'react-router-dom'
import CircularLoading from '../../components/CircularLoading'

function TeacherContractInvoice() {
    const [invoice, setInvoice] = useState()
    const { tiid } = useParams()
    const [Loading, setLoading] = useState(true)
    const [statusLoading, setStatusLoading] = useState(false)


    useEffect(() => {
        setLoading(true)
        submitRequest({
            url: `/teacher/invoice/${tiid}`,
            method: 'GET',
            onSuccess: (res) => {
                console.log(res)
                setInvoice(res?.data)
                setLoading(false)
            },
            onError: (res) => {
                console.log(res)
                setLoading(true)
            }
        })

    }, [])




    const ApproveInvoiceRequest = (id) => {
        setStatusLoading(true)
        submitRequest({
            url: `/teacher/pay/request/approve/${id}`,
            method: 'POST',
            onSuccess: (res) => {
                // console.log(res)
                setInvoice(res?.data)
                setStatusLoading(false)
            },
            onError: (res) => {
                // console.log(res)
                setStatusLoading(false)
            }
        })
    }


    const RejectInvoiceRequest = (id) => {
        setStatusLoading(true)
        submitRequest({
            url: `/teacher/pay/request/reject/${id}`,
            method: 'POST',
            onSuccess: (res) => {
                // console.log(res)
                setInvoice(res?.data)
                setStatusLoading(false)
            },
            onError: (res) => {
                // console.log(res)
                setStatusLoading(false)
            }
        })
    }



    return (
        <>
            {!Loading ?

                <main className="flex-1 flex justify-center py-8 px-4">
                    <div className="max-w-4xl w-full flex flex-col gap-6">
                        {/* <!-- Page Title & Status --> */}
                        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 px-2">
                            <div>
                                <nav className="flex items-center gap-2 text-xs text-slate-gray mb-2 uppercase tracking-wider font-semibold">
                                    <span>Payments</span>
                                    <span className="material-symbols-outlined text-sm"><ChevronRight /></span>
                                    <span className="text-primary">Review Request</span>
                                </nav>
                                <h1 className="text-charcoal text-3xl font-bold leading-tight">Payment Request Review</h1>
                                <p className="text-slate-gray text-sm mt-1">Review the details below to approve or reject the tutor's submitted invoice.</p>
                            </div>
                            <div className="flex items-center gap-2 bg-yellow-50 text-yellow-700 px-3 py-1.5 rounded-lg border border-yellow-100 self-start md:self-auto">
                                <span className="material-symbols-outlined text-lg"><CalendarCheck2 /></span>
                                <span className="text-sm font-medium">{invoice?.status}</span>
                            </div>
                        </div>
                        {/* <!-- Main Card --> */}
                        <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
                            {/* <!-- Profiles Section --> */}
                            <div className="p-6 md:p-8 border-b border-slate-100 bg-slate-50/30">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                    {/* <!-- Tutor Info --> */}
                                    <div className="flex gap-4">
                                        {/* <div className="h-16 w-16 rounded-lg bg-white border border-slate-200 overflow-hidden shrink-0 shadow-sm">
                                        <img alt="Alex Johnson" className="object-cover w-full h-full" data-alt="Portrait of tutor Alex Johnson" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAhznbC3YK8QdC8r5AW8792zmKchKcHZS9BPrk6e74SiR63KZu077pxP2qza7mXYS3AYYvFPAOTkOXOGVgWjZO2-BjipH0zydeIb8dv1ngOnY7ugGG4I4BDKGhWHaOEx1_cSLWfk6WYmMjApds27plc_3NCleo1dyHWUKMxUmYuhYxc4dk20f8v9lUdHX9xtMA5RN_Ce7uc5nljhMwTqM5QidytAA0xg5P1dSgmWhEFjdFfBiD3kMdc4cVES4XUaqIq0CvfQyk7M64" />
                                    </div> */}
                                        <div className="flex flex-col justify-center">
                                            <span className="text-[10px] uppercase tracking-widest font-bold text-primary mb-0.5">Tutor</span>
                                            <p className="text-charcoal text-lg font-bold leading-tight  capitalize">{invoice?.contract?.teacher?.first_name} {invoice?.contract?.teacher?.last_name}</p>
                                            {/* <p className="text-slate-gray text-sm font-medium">Advanced Mathematics</p> */}
                                        </div>
                                    </div>
                                    {/* <!-- Student Info --> */}
                                    <div className="flex gap-4 md:border-l md:pl-8 border-slate-200">
                                        {/* <div className="h-16 w-16 rounded-lg bg-white border border-slate-200 overflow-hidden shrink-0 shadow-sm">
                                        <img alt="Sarah Williams" className="object-cover w-full h-full" data-alt="Portrait of student Sarah Williams" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDa4Nbha5ybUBv1hvTkm6sddU6-Wg6YDQJ0kKo0nxHXYW2Sp0EAeqGjdmrReUryooEXoI8OpatcyLxRm7dkrYOekuxVV04UMGtAebBkdo3nw1uQO7TlEteyPQrl3WImADnKHL2d7fI4XlTR77P6Tp3G5pD90txD5gCMDs61ZDHnpfDJW4cVx-4EuuIvqqKPZUsulE4I38MZ_PzQ7wrTCQ2qJa-ZowumDhHKdoqPHu-JWFht_aAK_-3QXc-_0XObYxeMINvgTl9RSbo" />
                                    </div> */}
                                        <div className="flex flex-col justify-center">
                                            <span className="text-[10px] uppercase tracking-widest font-bold text-slate-gray mb-0.5">Student</span>
                                            <p className="text-charcoal text-lg font-bold leading-tight capitalize">{invoice?.contract?.child?.first_name} {invoice?.contract?.child?.last_name}</p>
                                            {/* <p className="text-slate-gray text-sm font-medium">Year 12 Undergraduate Prep</p> */}
                                        </div>
                                    </div>
                                </div>
                            </div>
                            {/* <!-- Invoice Details Table --> */}
                            <div className="p-0">
                                <div className="bg-slate-50 px-6 py-3 border-b border-slate-200 flex justify-between items-center">
                                    <h3 className="text-charcoal text-sm font-semibold uppercase tracking-wider">Billing Breakdown</h3>
                                    <span className="text-xs text-slate-gray">Invoice ID: {invoice?.id}</span>
                                </div>
                                <div className="overflow-x-auto">
                                    <table className="w-full text-left border-collapse">
                                        <thead>
                                            <tr className="border-b border-slate-100">
                                                <th className="px-6 py-4 text-xs font-bold text-slate-gray ">Description</th>
                                                <th className="px-6 py-4 text-xs font-bold text-slate-gray  text-center">Contract Hours</th>
                                                <th className="px-6 py-4 text-xs font-bold text-slate-gray  text-right">Hours</th>
                                                <th className="px-6 py-4 text-xs font-bold text-slate-gray  text-right">Rate/hr</th>
                                                <th className="px-6 py-4 text-xs font-bold text-slate-gray  text-right">Amount</th>
                                            </tr>
                                        </thead>
                                        <tbody className="text-sm">
                                            <tr className="table-row-alt border-b border-slate-100 hover:bg-slate-50/50 transition-colors">
                                                <td className="px-6 py-4 font-medium capitalize">{invoice?.description}</td>
                                                <td className="px-6 py-4 text-slate-gray text-center">{invoice?.contract?.duration}</td>
                                                <td className="px-6 py-4 text-right">{invoice?.duration}</td>
                                                <td className="px-6 py-4 text-right">N{invoice?.contract?.proposed_rate}</td>
                                                <td className="px-6 py-4 text-right font-medium">N{invoice?.amount_requested}</td>
                                            </tr>

                                        </tbody>
                                        <tfoot>
                                            {/* <tr className="bg-slate-50/50">
                                            <td className="px-6 py-4" colspan="3"></td>
                                            <td className="px-6 py-4 text-right text-slate-gray font-medium">Subtotal</td>
                                            <td className="px-6 py-4 text-right font-medium">$600.00</td>
                                        </tr> */}
                                            <tr>
                                                <td className="px-6 py-4" colspan="3"></td>
                                                <td className="px-6 py-4 text-right text-charcoal font-bold text-lg">Total Due</td>
                                                <td className="px-6 py-4 text-right text-primary font-bold text-xl">N{invoice?.amount_requested}</td>
                                            </tr>
                                        </tfoot>
                                    </table>
                                </div>
                            </div>
                            {/* <!-- Reviewer Comments Section --> */}

                        </div>
                        {/* <!-- Actions --> */}
                        <div className="flex flex-col-reverse md:flex-row items-center justify-end gap-3 mb-10">
                            <>
                            {!statusLoading? 

                                    (!['pending', 'cancelled'].includes(invoice?.status) ?

                                        <p className='text-2xl font-semibold'>Cleared</p>

                                        :
                                        <>

                                            <button onClick={() => RejectInvoiceRequest(invoice?.id)} className="w-full md:w-auto px-6 py-2.5 rounded-lg border border-red-600 text-red-600 font-semibold text-sm hover:bg-red-600/10 transition-colors flex items-center justify-center gap-2">
                                                <span className="material-symbols-outlined text-lg"><X /></span>
                                                Reject Request
                                            </button>
                                            <button onClick={() => ApproveInvoiceRequest(invoice?.id)} className="w-full md:w-auto px-8 py-2.5 rounded-lg bg-teal-400 text-white font-bold text-sm hover:bg-primary/90 shadow-sm shadow-primary/20 transition-all flex items-center justify-center gap-2">
                                                <span className="material-symbols-outlined text-lg"><CheckCircle /></span>
                                                Approve Payment
                                            </button>

                                        </>


)
                            :

                            <CircularLoading/>
                            
                            }

                                

                            </>

                        </div>
                    </div>
                </main>
                :

                <CircularLoading />

            }


        </>
    )
}

export default TeacherContractInvoice
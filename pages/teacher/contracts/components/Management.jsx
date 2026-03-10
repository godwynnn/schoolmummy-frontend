import { Banknote, ChevronDown, LucideFileBadge2 } from 'lucide-react'
import React, { useEffect, useState } from 'react'
import Input from '../../../../components/Input'
import Button from '../../../../components/Button'
import { submitRequest } from '../../../../utils/submitRequest'

function Management({contract,serviceFee}) {
    const [contractPaymentData,setContractPaymentData]=useState({
        'duration':1,
        'balance':contract?.amount,
        'receive':0,
        'requested':0
        
    })

    const commission=(serviceFee * (contractPaymentData?.duration * contract?.proposed_rate))/100
    const receive=(contractPaymentData?.duration * contract?.proposed_rate)-commission



    const handleDurationChange=(val)=>{
        setContractPaymentData((prev)=>({...prev,duration:val}))
        
    }
    useEffect(()=>{
        setContractPaymentData((prev)=>({...prev,receive:receive,
            requested:contractPaymentData?.duration * contract?.proposed_rate}))
    },[receive])




    const handleSubmit=(e)=>{
        e.preventDefault()
        submitRequest({
            url:`/teacher/pay/request/${contract?.id}`,
            method:'POST',
            data:contractPaymentData,
            onSuccess:(res)=>{
                console.log(res)
            },
            onError:(res)=>{
                console.log(res)
            }
        })
    }

    return (
        <>
            <main className="flex-1 max-w-[1200px] mx-auto w-full px-6 py-8">
                {/* <!-- Page Title & Status --> */}
              
                <div className="grid grid-cols-1 lg:grid-cols-1 gap-8">
                    {/* <!-- Main Contract Content --> */}
                   


                    {/* <!-- Payment Sidebar --> */}
                    <form onSubmit={(e)=>handleSubmit(e)} className="lg:col-span-1">
                        <section className="bg-white rounded-xl border border-slate-100 shadow-sm sticky top-24">
                            <div className="p-6 border-b border-slate-100">
                                <p className="font-bold text-charcoal text-sm flex items-center gap-2">
                                    <span className="material-symbols-outlined text-primary"><Banknote/></span>
                                    Payment Request
                                </p>
                                <p className="text-xs text-secondary-gray mt-1">Submit hours for approval and payment.</p>
                            </div>
                            <div className="p-6 space-y-6">
                                <div className="space-y-4">
                                    {/* <div className="space-y-2">
                                        <label className="text-xs font-bold text-secondary-gray uppercase tracking-wider">Start Date</label>
                                        <input className="w-full border border-slate-200 rounded-lg px-4 py-2.5 text-sm focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none" type="date" value="2023-10-20" />
                                    </div> */}
                                    {/* <div className="space-y-2">
                                        <label className="text-xs font-bold text-secondary-gray uppercase tracking-wider">End Date</label>
                                        <input className="w-full border border-slate-200 rounded-lg px-4 py-2.5 text-sm focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none" type="date" value="2023-10-27" />
                                    </div> */}
                                    <div className="space-y-2">
                                        <label className="text-xs font-bold text-secondary-gray uppercase tracking-wider">Hours Logged</label>
                                        <div className="relative">
                                            {/* <input step="0.5" type="number" /> */}
                                            <Input
                                            type={'number'}
                                            value={Number(contractPaymentData?.duration)}
                                            onChange={(e)=>{
                                                const value = Math.max(1, Number(e));
                                                handleDurationChange(value)
                                            }} 

                                            />
                                            <span className="absolute right-4 top-1/2 -translate-y-1/2 text-sm text-secondary-gray">hrs</span>
                                        </div>
                                    </div>
                                </div>
                                <div className="bg-slate-50 rounded-lg p-4 space-y-2">
                                    <div className="flex justify-between items-center text-sm">
                                        <span className="text-secondary-gray">Rate per hour</span>
                                        <span className="font-medium">N{contract?.proposed_rate}</span>
                                    </div>
                                    <div className="flex justify-between items-center text-sm">
                                        <span className="text-secondary-gray">Commission (%)</span>
                                        <span className="font-medium">{serviceFee}</span>
                                    </div>
                                    <div className="flex justify-between items-center text-sm">
                                        <span className="text-secondary-gray">amount</span>
                                        <span className="font-medium">N{contractPaymentData?.duration * contract?.proposed_rate}</span>
                                    </div>
                                    <div className="flex justify-between items-center pt-2 border-t border-slate-200">
                                        <span className="font-semibold text-charcoal lg:text-xs">You'll receive</span>
                                        <span className="lg:text-xs font-bold text-primary">N{receive}</span>
                                    </div>
                                </div>
                                <div className="space-y-3 pt-2">
                                    <Button
                                    className="w-full text-xs bg-teal-600 hover:bg-teal-600/90 text-white font-bold py-3 px-4 rounded-lg shadow-sm transition-all transform active:scale-[0.98]"
                                    text={'Submit Payment Request'}
                                    type='submit'
                                    />
                                    
                                    {/* <button className="w-full bg-white border border-slate-200 text-secondary-gray hover:text-charcoal hover:bg-slate-50 font-semibold py-2.5 px-4 rounded-lg text-sm transition-all">
                                        Save as Draft
                                    </button> */}
                                </div>
                                <p className="text-[11px] text-center text-secondary-gray leading-relaxed px-2">
                                    By submitting, you confirm these hours were completed with the student. Requests are usually processed within 48 hours.
                                </p>
                            </div>
                        </section>
                    </form >
                </div>
            </main>
        </>
    )
}

export default Management
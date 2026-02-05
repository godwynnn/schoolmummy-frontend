import { Banknote, Save } from 'lucide-react'
import React from 'react'


function SetupPaymentDetails() {
    return (
        <>
            <main class="flex-1 p-10 ">
                <div className=" inset-0 z-50 flex items-center justify-center   px-4">
                    {/* <!-- Modal Container --> */}
                    <div className="w-full max-w-[520px] bg-white dark:bg-background-dark rounded-xl shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-300">
                        {/* <!-- Modal Header --> */}
                        <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 px-8 py-6">
                            <div>
                                <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">Please provide your financial information to receive payments.</p>
                            </div>

                        </div>
                        {/* <!-- Modal Body (Form Fields) --> */}
                        <div className="p-8 space-y-5">
                            {/* <!-- Hourly Rate --> */}
                            <div className="flex flex-col gap-2">
                                <label className="text-[#0d1b1a] dark:text-white text-sm font-semibold">Hourly Rate (in local currency)</label>
                                <div className="relative">
                                    <input className="w-full h-12 outline-none px-4 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-[#0d1b1a] dark:text-white   focus:border-transparent transition-all placeholder:text-slate-400" placeholder="e.g. 50.00" type="text" />
                                    <div className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400">
                                        <span className="material-symbols-outlined text-xl"><Banknote/></span>
                                    </div>
                                </div>
                            </div>
                            {/* <!-- Bank Name --> */}
                            <div className="flex flex-col gap-2">
                                <label className="text-[#0d1b1a] dark:text-white text-sm font-semibold">Bank Name</label>
                                <input className="w-full h-12 outline-none px-4 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-[#0d1b1a] dark:text-white   focus:border-transparent transition-all placeholder:text-slate-400" placeholder="e.g. Global Savings Bank" type="text" />
                            </div>
                            {/* <!-- Account Holder Name --> */}
                            <div className="flex flex-col gap-2">
                                <label className="text-[#0d1b1a] dark:text-white text-sm font-semibold">Account Holder Name</label>
                                <input className="w-full h-12 outline-none px-4 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-[#0d1b1a] dark:text-white   focus:border-transparent transition-all placeholder:text-slate-400" placeholder="Full name as it appears on account" type="text" />
                            </div>
                            {/* <!-- Account Number --> */}
                            <div className="flex flex-col gap-2">
                                <label className="text-[#0d1b1a] dark:text-white text-sm font-semibold">Account Number</label>
                                <input className="w-full h-12 outline-none px-4 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-[#0d1b1a] dark:text-white   focus:border-transparent transition-all placeholder:text-slate-400" placeholder="Enter account number" type="text" />
                            </div>
                        </div>
                        {/* <!-- Modal Footer --> */}
                        <div className="px-8 pb-8 pt-2 flex flex-col gap-3">
                            <button className="w-full h-14 cursor-pointer bg-teal-500 text-white font-bold text-base rounded-lg hover:brightness-105 active:scale-[0.98] transition-all flex items-center justify-center gap-2">
                                <span className="material-symbols-outlined"><Save/></span>
                                Save Changes
                            </button>
                            <button className="w-full cursor-pointer h-10 text-slate-500 dark:text-slate-400 font-medium text-sm hover:text-slate-800 dark:hover:text-white transition-colors">
                                Cancel and return
                            </button>
                        </div>
                    </div>
                </div>
            </main>
        </>
    )
}

export default SetupPaymentDetails
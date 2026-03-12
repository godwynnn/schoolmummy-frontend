import { Banknote, Save } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { submitRequest } from "../../../../utils/submitRequest";
import toastMessage from "../../../../utils/toast";
import CircularLoading from "../../../../components/CircularLoading";

function SetupPaymentDetails({ serviceFee, setProfessionalProfile, professionalProfile }) {
    const [EarningsData, setEarningsData] = useState({
        'hourly_rate': professionalProfile?.hourly_rate,
        'received': null
    })
    const [Loading, setLoading] = useState(false)

    const commission = (serviceFee * EarningsData?.hourly_rate) / 100
    const receive = EarningsData?.hourly_rate - commission



    const HandleSubmit = (e) => {
        e.preventDefault()
        // console.log(EarningsData)
        setLoading(true)
        submitRequest({
            url: '/teacher/earnings',
            method: 'POST',
            data: EarningsData,
            onSuccess: (res) => {
                setProfessionalProfile(() => res?.data);
                setLoading(false)
                toastMessage('success', 'Updated')

            },
            onError: (res) => {
                toastMessage('error', res?.message)
                setLoading(false)
            }
        })
    }

    useEffect(() => {
        setEarningsData((prev) => ({ ...prev, 'received': receive }))
    }, [receive])

    return (
        <>
            <main class="flex-1 p-2 max-sm:p-0 ">
                <div className=" inset-0 z-50 flex items-center justify-center   px-4 max-sm:px-0">
                    {/* <!-- Modal Container --> */}
                    <form onSubmit={HandleSubmit} className="w-full max-w-[520px] bg-white dark:bg-background-dark rounded-xl  overflow-hidden animate-in fade-in zoom-in duration-300">
                        {/* <!-- Modal Header --> */}
                        <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 px-8 py-6">
                            <div>
                                <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">Please note that your new hourly rate will only apply to new contracts..</p>
                            </div>

                        </div>
                        {/* <!-- Modal Body (Form Fields) --> */}
                        <div className="p-8 space-y-5">
                            {/* <!-- Hourly Rate --> */}
                            <div className="flex flex-col gap-2">
                                <label className="text-[#0d1b1a] dark:text-white text-sm font-semibold">Hourly Rate (in local currency)</label>
                                <div className="relative pl-8">
                                    <div className="absolute left-0 top-1/2 -translate-y-1/2 text-slate-400">
                                        <span className="material-symbols-outlined text-xl"><Banknote /></span>
                                    </div>
                                    <input
                                        onChange={(e) => {
                                            // console.log(val)
                                            const value = Math.max(1, Number(e.target.value));

                                            setEarningsData((prev) => ({ ...prev, 'hourly_rate': value }))

                                        }}
                                        value={EarningsData?.hourly_rate}
                                        // onChange={(e)=>console.log(e.target.value)}
                                        className="w-full h-12 outline-none px-4 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-[#0d1b1a] dark:text-white   focus:border-transparent transition-all placeholder:text-slate-400" placeholder="e.g. 50.00" type="number" />

                                </div>
                            </div>
                            {/* <!-- Service Fee --> */}
                            <div className="flex flex-col gap-2">
                                <label className="text-[#0d1b1a] dark:text-white text-sm font-semibold">Service Fee(%)</label>
                                <input value={serviceFee} disabled className="w-full h-12 outline-none px-4 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-[#0d1b1a] dark:text-white   focus:border-transparent transition-all placeholder:text-slate-400" placeholder="Service Fee" type="text" />
                            </div>

                            {/* <!--  Amount You'll Receive --> */}
                            <div className="flex flex-col gap-2">
                                <label className="text-[#0d1b1a] dark:text-white text-sm font-semibold">Amount You'll Receive</label>
                                <input disabled value={receive}

                                    className="w-full h-12 outline-none px-4 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-[#0d1b1a] dark:text-white   focus:border-transparent transition-all placeholder:text-slate-400" placeholder="You'll receive" type="number" />
                            </div>

                        </div>
                        {/* <!-- Modal Footer --> */}

                        <div className="px-8 pb-8 pt-2 flex flex-col gap-3">
                            {!Loading ?
                                <button type="submit" className="w-full h-14 cursor-pointer bg-teal-500 text-white font-bold text-base rounded-lg hover:brightness-105 active:scale-[0.98] transition-all flex items-center justify-center gap-2">
                                    <span className="material-symbols-outlined"><Save /></span>
                                    Save Changes
                                </button>
                                :
                                <CircularLoading />
                            }

                            {/* <button className="w-full cursor-pointer h-10 text-slate-500 dark:text-slate-400 font-medium text-sm hover:text-slate-800 dark:hover:text-white transition-colors">
                                Cancel and return
                            </button> */}
                        </div>
                    </form>
                </div>

            </main>
        </>
    );
}

export default SetupPaymentDetails;

import { ArrowRight, Banknote, Info, Landmark, Plus, Trash, X } from 'lucide-react'
import React, { useEffect, useState } from 'react'
import { submitRequest } from '../../../../utils/submitRequest'

function Withdraw() {
    const [Banks, setBanks] = useState()
    const [selectedBank, setSelectedBank] = useState()
    const [selected, setSelected] = useState(false)
    const [paymentData,setPaymentData]=useState({
        'amount':null,
        'bank':selectedBank,
        'narration':'payment'
    })

    useEffect(() => {
        submitRequest({
            url: '/pay/fw/account-details',
            method: 'GET',
            onSuccess: (res) => {
                if (res?.status === 'success') {
                    setBanks([res?.data])
                }
            },
            onError: () => {
                console.log(res)
            }

        })
    }, [])

    const handleSubmit=(e)=>{
        submitRequest({
            url:'/pay/fw/initiate-payout',
            method:'POST',
            data:paymentData,
            onSuccess:(res)=>{
                console.log(res)
            }
        })

    }

    return (
        <>

            <main className="flex-1 px-4 mx-auto lg:px-20 py-8">
                <div className="mx-auto max-w-[960px]">



                    {!selected ?
                        <>
                            {/* <!-- Page Header & Action --> */}
                            <div className="mb-8 flex flex-col md:flex-row md:items-end justify-between gap-6">
                                <div>
                                    <h1 className="text-xl font-black tracking-tight text-slate-900 dark:text-white lg:text-2xl">Saved Bank Accounts</h1>
                                    <p className="mt-2 text-slate-500 dark:text-slate-400">Manage your linked accounts for seamless teacher payment processing.</p>
                                </div>
                                <button className="flex items-center justify-center gap-2 rounded-lg text-sm bg-teal-500 px-2 py-3 text-white font-bold hover:bg-primary/90 transition-all shadow-sm">
                                    <span className="material-symbols-outlined"><Plus /></span>
                                    <span>Add New Account</span>
                                </button>
                            </div>
                            {/* <!-- Account List --> */}
                            <div className="space-y-4">
                                {/* <!-- Account Card 1 --> */}
                                {Banks?.map((bank) => {

                                    return (
                                        <div key={bank?.id} className="group flex cursor-pointer items-center justify-between gap-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/50 p-6 shadow-sm hover:border-primary/50 transition-colors">

                                            <div 
                                            onClick={() => { setPaymentData((prev)=>({...prev,'bank':bank})); 
                                                setSelected(true) }}
                                             className="flex items-center gap-5">
                                                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary">
                                                    <span className="material-symbols-outlined text-3xl"><Landmark /></span>
                                                </div>
                                                <div className="flex flex-col">
                                                    <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100 leading-none">{bank?.bank_name}</h3>
                                                    <div className="mt-1 flex flex-wrap gap-x-6 gap-y-1">
                                                        <p className="text-sm text-slate-500 dark:text-slate-400">
                                                            <span className="font-medium text-slate-400">Holder:</span> {bank?.account_name}
                                                        </p>
                                                        <p className="text-sm text-slate-500 dark:text-slate-400">
                                                            <span className="font-medium text-slate-400">Account:</span> {bank?.account_number}
                                                        </p>
                                                    </div>
                                                </div>
                                            </div>


                                            <button className="flex h-10 w-10 items-center justify-center rounded-lg text-slate-400 hover:bg-red-50 hover:text-red-500 dark:hover:bg-red-950/30 transition-all" title="Delete account">
                                                <span className="material-symbols-outlined"><Trash /></span>
                                            </button>
                                        </div>)

                                })}


                            </div>



                            {/* <!-- Empty State Suggestion (Commented out but logic included in styling) --> */}
                            {/* <!-- */}
                            <div className="mt-12 flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-slate-200 dark:border-slate-800 py-16 text-center">
                                <div className="mb-4 rounded-full bg-slate-100 dark:bg-slate-800 p-4">
                                    <span className="material-symbols-outlined text-4xl text-slate-400"><Banknote /></span>
                                </div>
                                <h3 className="text-lg font-bold">No accounts found</h3>
                                <p className="text-slate-500">Add a bank account to start receiving payments.</p>
                            </div>
                            {/* --> */}
                            {/* <!-- Footer Info --> */}
                            <div className="mt-12 rounded-xl bg-primary/5 dark:bg-primary/10 p-6">
                                <div className="flex gap-4">
                                    <span className="material-symbols-outlined text-primary"><Info /></span>
                                    <div>
                                        <h4 className="font-bold text-primary">Security Note</h4>
                                        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                                            Your bank information is encrypted and stored securely. We only use these details to facilitate direct payments to your preferred accounts.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </>
                        :
                        <>
                            <div className="bg-white dark:bg-slate-900 p-6 rounded-xl  shadow-sm">
                                <h3 className="text-lg font-semibold mb-4">Withdrawal Amount</h3>
                                <div className="relative">
                                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-2xl font-bold text-slate-400">₦</span>
                                    <input 
                                    
                                    onChange={(e)=>{setPaymentData((prev)=>({...prev,'amount':Number(e.target.value)}))}}
                                    value={paymentData.amount}
                                    className="w-full h-16 pl-12 pr-4 rounded-xl border-2 border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50 text-2xl font-bold focus:border-primary focus:ring-0 transition-all placeholder:text-slate-300 dark:placeholder:text-slate-600" placeholder="0.00" type="number" />
                                </div>
                                <div className="flex justify-between mt-3 px-1">
                                    <p className="text-xs text-slate-400 uppercase tracking-wider font-semibold">Min: ₦1,000.00</p>
                                    <p className="text-xs text-slate-400 uppercase tracking-wider font-semibold">Max: ₦500,000.00</p>
                                </div>
                            </div>


                            <div className='grid grid-cols-2 gap-2 mt-2'>
                                <button onClick={() => {setPaymentData(null);setSelected(false)}} class="w-full border border-red-500 hover:bg-red-100 text-red-500 font-bold py-4 rounded-xl shadow-lg shadow-primary/20 transition-all flex items-center justify-center gap-2 group">
                                    <span>Cancel</span>
                                    <span class="material-symbols-outlined transition-transform group-hover:translate-x-1"><X /></span>
                                </button>


                                <button onClick={()=>handleSubmit()} class="w-full bg-teal-600 hover:bg-primary/90 text-white font-bold py-4 rounded-xl shadow-lg shadow-primary/20 transition-all flex items-center justify-center gap-2 group">

                                    <span>Withdraw Funds</span>
                                    <span class="material-symbols-outlined transition-transform group-hover:translate-x-1"><ArrowRight /></span>

                                </button>
                            </div>


                            <div class="mt-6 flex items-start gap-3 p-4 bg-primary/5 rounded-lg border border-primary/10">
                                <span class="material-symbols-outlined text-primary text-sm mt-0.5"><Info/></span>
                                <p class="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                                    Funds will typically be available in your bank account within 24 hours. Large amounts may require additional verification.
                                </p>
                            </div>

                        </>

                    }




                </div>
            </main>
        </>
    )
}

export default Withdraw
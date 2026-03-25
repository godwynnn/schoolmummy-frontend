import { ArrowRight, Banknote, Info, Landmark, Plus, Trash, X } from 'lucide-react'
import React, { useEffect, useState } from 'react'
import { submitRequest } from '../../../../utils/submitRequest'
import PaymentEntry from './PaymentEntry'
import CircularLoading from '../../../../components/CircularLoading'
import { useNavigate } from 'react-router-dom'
import { useModalContext } from '../../../../contexts/ModalContext'


function Withdraw() {
    const [Banks, setBanks] = useState()
    const [selectedBank, setSelectedBank] = useState()
    const { setModalStatus } = useModalContext();
    const [selected, setSelected] = useState(false)
    const [paymentData, setPaymentData] = useState({
        'amount': 0.00,
        'bank': selectedBank,
        'narration': ''
    })
    const [Loading, setLoading] = useState(true)
    const navigate=useNavigate()

    useEffect(() => {
        setLoading(true)
        submitRequest({
            url: '/pay/fw/account-details',
            method: 'GET',
            onSuccess: (res) => {
                if (res?.status === 'success') {
                    setBanks([res?.data])
                    setLoading(false)
                }
            },
            onError: (res) => {
                console.log(res)
                
                setLoading(false)
            }

        })
    }, [])



    return (
        <>

            {!Loading ?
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
                                    {/* <button className="flex items-center justify-center gap-2 rounded-lg text-sm bg-teal-500 px-2 py-3 text-white font-bold hover:bg-primary/90 transition-all shadow-sm">
                                        <span className="material-symbols-outlined"><Plus /></span>
                                        <span>Add New Account</span>
                                    </button> */}
                                </div>
                                {/* <!-- Account List --> */}

                                {Banks?.length > 0 ?
                                    <div className="space-y-4">
                                        {/* <!-- Account Card 1 --> */}
                                        {Banks?.map((bank) => {

                                            return (
                                                <div key={bank?.id} className="group flex cursor-pointer items-center justify-between gap-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/50 p-6 shadow-sm hover:border-primary/50 transition-colors">

                                                    <div
                                                        onClick={() => {
                                                            setPaymentData((prev) => ({ ...prev, 'bank': bank }));
                                                            setSelected(true)
                                                        }}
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


                                    :

                                    // {/* <!-- Empty State Suggestion (Commented out but logic included in styling) --> */}
                                    // {/* <!-- */}
                                    <div onClick={()=>{navigate('/account?tab=payment')
                                        setTimeout(()=>{
                                            setModalStatus({isOpen:false})
                                        },500)

                                    }} className="mt-12 cursor-pointer flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-slate-200 dark:border-slate-800 py-16 text-center">
                                        <div className="mb-4 rounded-full bg-slate-100 dark:bg-slate-800 p-4">
                                            <span className="material-symbols-outlined text-4xl text-slate-400"><Banknote /></span>
                                        </div>
                                        <h3 className="text-lg font-bold">No accounts found</h3>
                                        <p className="text-slate-500">Add a bank account to start receiving payments.</p>
                                    </div>
                                    // {/* --> */}


                                }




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
                            <PaymentEntry
                                // handleSubmit={handleSubmit}
                                setPaymentData={setPaymentData} paymentData={paymentData}
                                selected={selected} setSelected={setSelected} setModalStatus={setModalStatus}
                            />

                        }




                    </div>
                </main>
                :
                <CircularLoading />

            }

        </>
    )
}

export default Withdraw
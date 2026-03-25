import React, { useEffect, useState, useRef } from 'react'
import { X, ArrowRight, Info } from 'lucide-react'
import CircularLoading from '../../../../components/CircularLoading'
import { submitRequest } from '../../../../utils/submitRequest'
import Input from '../../../../components/Input'
import toastMessage from '../../../../utils/toast'
import { ENDPOINT } from '../../../../utils/env'

function PaymentEntry({ setPaymentData, paymentData, selected, setSelected, setModalStatus }) {
    const [Loading, setLoading] = useState(false)
    const [status, setStatus] = useState("connecting");
    const [data, setData] = useState(null);
    const intervalRef = useRef(null);


    const verify_transaction = (data) => {
        if (!data?.reference) return;

        
        const eventSource = new EventSource(
            `${ENDPOINT}/pay/fw/verify-transaction?tx_ref=${data.reference}`,
            { withCredentials: true } // important for auth
        );
        console.log('ref : ', eventSource)

        eventSource.onmessage = (event) => {
            const parsed = JSON.parse(event.data);
            console.log(parsed)
            //   setData(parsed);

            if (parsed.status !== "pending") {
                setStatus("completed");
                eventSource.close();
            } else {
                setStatus("waiting");
            }
        };

        eventSource.onerror = (err) => {
            console.error("SSE error:", err);
            setStatus("error");
            eventSource.close();
        };

        return () => {
            eventSource.close();
        };
    }

    const handleSubmit = (e) => {
        // console.log(paymentData)
        setLoading(true)
        submitRequest({
            url: '/pay/fw/initiate-payout',
            method: 'POST',
            data: paymentData,
            onSuccess: (res) => {
                console.log(res?.data?.data)
                if (res?.status == 'success') {
                    toastMessage('success', 'initiated successfully')
                    verify_transaction(res?.data?.data)
                    setLoading(false)
                    setModalStatus({ isOpen: false })
                }else{
                    toastMessage('success', 'initiated successfully')
                    verify_transaction(res?.data?.data)
                    setLoading(false)
                    setModalStatus({ isOpen: false })
                }

            },
            onError: (res) => {
                // console.log(res)
                setLoading(false)
                toastMessage('error', res?.message)
            },
        })

    }

    //  console.log('ref : ', intervalRef)



    return (
        <>
            {!Loading ?
                <>
                    <div className="bg-white dark:bg-slate-900 p-6 rounded-xl  shadow-sm">
                        <h3 className="text-lg font-semibold mb-4">Withdrawal Amount</h3>
                        <div className="relative space-y-4">
                            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-2xl font-bold text-slate-400">₦</span>


                            <div className='pl-10'>
                                <Input
                                    onChange={(val) => {
                                        const value = Math.max(1, Number(val));

                                        setPaymentData((prev) => ({ ...prev, 'amount': value }))

                                    }}
                                    value={paymentData.amount}
                                    // value={paymentData.amount ? paymentData.amount.toLocaleString() : 0}
                                    className="w-full h-16 pl-12 pr-4 rounded-xl border-2 border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50 text-2xl font-bold focus:border-primary focus:ring-0 transition-all placeholder:text-slate-300 dark:placeholder:text-slate-600" placeholder="0.00" type="text"



                                />

                            </div>


                        </div>
                        <div className="flex justify-between mt-3 px-1">
                            <p className="text-xs text-slate-400 uppercase tracking-wider font-semibold">Min: 100.00</p>
                            <p className="text-xs text-slate-400 uppercase tracking-wider font-semibold">Max: ₦500,000.00</p>
                        </div>



                    </div>

                    <input

                        onChange={(e) => { setPaymentData((prev) => ({ ...prev, 'narration': e.target.value })) }}
                        value={paymentData.narration}
                        className="w-full h-12 mt-2 pl-12 pr-4 rounded-xl  outline-0 border-2 border-slate-200 dark:bg-slate-800/50 text-md font-normal transition-all placeholder:text-slate-300 dark:placeholder:text-slate-600" placeholder="Narration" type="text" />



                    <div className='grid grid-cols-2 gap-2 mt-4 max-sm:grid-cols-1'>
                        <button onClick={() => { setPaymentData(null); setSelected(false) }} class="sm:order-2 max-sm:order-2 cusor-pointer w-full border border-red-500 hover:bg-red-100 text-red-500 font-bold py-4 rounded-xl shadow-lg shadow-primary/20 transition-all flex items-center justify-center gap-2 group">
                            <span>Cancel</span>
                            <span class="material-symbols-outlined transition-transform group-hover:translate-x-1"><X /></span>
                        </button>


                        <button onClick={() => handleSubmit()} class="w-full cusor-pointer bg-teal-600 hover:bg-primary/90 text-white font-bold py-4 rounded-xl shadow-lg shadow-primary/20 transition-all flex items-center justify-center gap-2 group">

                            <span>Withdraw Funds</span>
                            <span class="material-symbols-outlined transition-transform group-hover:translate-x-1"><ArrowRight /></span>

                        </button>
                    </div>


                    <div class="mt-6 flex items-start gap-3 p-4 bg-primary/5 rounded-lg border border-primary/10">
                        <span class="material-symbols-outlined text-primary text-sm mt-0.5"><Info /></span>
                        <p class="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                            Funds will typically be available in your bank account within 24 hours. Large amounts may require additional verification.
                        </p>
                    </div>

                </>
                :
                <CircularLoading />
            }


        </>
    )
}

export default PaymentEntry
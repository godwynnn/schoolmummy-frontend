import { Banknote, ChevronDown, LucideFileBadge2, Send } from 'lucide-react'
import React, { useEffect, useState } from 'react'
import Button from '../../../components/Button'
import { useModalContext } from '../../../contexts/ModalContext';
import Management from './components/Management';
import { submitRequest } from '../../../utils/submitRequest';
import { useParams } from 'react-router-dom';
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


function ContractManagement() {
  const { setModalStatus } = useModalContext();
  const [contract, setContract] = useState()
  const [serviceFee, setServiceFee] = useState()
  const [statusLoading, setStatusLoading] = useState(false)
  const [Loading, setLoading] = useState(true)
  const { cid } = useParams()

  useEffect(() => {
    setLoading(true)
    submitRequest({
      url: `/teacher/pay/request/${cid}`,
      method: 'GET',
      onSuccess: (res) => {
        console.log(res?.data)
        setContract(res?.data)
        setServiceFee(res?.service_fee)
        setLoading(false)
      },
      onError: (res) => {
        toastMessage('error', res?.message)
        setLoading(false)
      }
    })
  }, [])


  const filteredStatus =
    contract?.status === 'pending' || contract?.status === 'rejected'
      ? status.filter(s => ['Accept', 'Reject'].includes(s.title))
      : status.filter(s => ['Cancel',
        // 'Complete'
      ].includes(s.title));



  const handleStatusUpdate = (val, contractId) => {
    setStatusLoading(true)
    submitRequest({
      url: `/teacher/service/status/${contractId}`,
      method: 'PUT',
      data: { "service_status": val },
      onSuccess: (res) => {
        console.log(res?.data)
        // setContract((prev) =>
        //   prev.map((contract) => (contract?.id === contractId ? res?.data : contract)),
        // );
        setContract(res?.data);
        toastMessage('success', 'status Updated')
        setStatusLoading(false)

      },
      onError: () => {
        toastMessage('error', res?.message)
        setStatusLoading(false)
      }
    })

  }



  return (
    <>
      {!Loading ?
        <main className="flex-1 max-w-[1200px] mx-auto w-full px-6 py-8">
          {/* <!-- Page Title & Status --> */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
            <div className="space-y-1">
              <h1 className="text-2xl font-extrabold tracking-tight text-charcoal">Contract Management</h1>
              {/* <p className="text-secondary-gray text-base">Overview of your active tutoring agreement with {contract?.parent?.first_name} {contract?.parent?.last_name}.</p> */}
            </div>
            <div className="flex flex-col gap-2 min-w-[200px]">
              <label className="text-xs font-bold uppercase tracking-wider text-secondary-gray">Contract Status</label>
              <div className="relative group">

                {!statusLoading ?
                  <select onChange={(e) => handleStatusUpdate(e.target.value, contract?.id)} className="appearance-none w-full bg-white border border-slate-200 rounded-lg px-4 py-2.5 pr-10 text-sm font-semibold focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all cursor-pointer">
                    <option
                      key={''}
                      selected
                      disabled

                    >
                      Select status
                    </option>

                    {filteredStatus.map((s) => (
                      <option
                        key={s.value}
                        value={s.value}

                      >
                        {s.title}
                      </option>
                    ))}
                  </select>
                  :
                  <CircularLoading />

                }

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
                      <p className="text-md font-bold text-charcoal">{contract?.duration} <span className="text-sm font-normal text-secondary-gray">hrs</span></p>
                    </div>
                    <div className="space-y-1">
                      <p className="text-xs font-semibold text-secondary-gray uppercase tracking-wide">Total Earned to Date</p>
                      <p className="text-md font-bold text-primary">N{(parseInt(contract?.duration) * parseInt(contract?.proposed_rate)) - parseInt(contract?.amount)}</p>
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
                        <th className="px-6 py-3 text-[11px] font-bold uppercase tracking-wider text-secondary-gray border-b border-slate-100">Duration</th>
                        <th className="px-6 py-3 text-[11px] font-bold uppercase tracking-wider text-secondary-gray border-b border-slate-100">Status</th>
                        <th className="px-6 py-3 text-[11px] font-bold uppercase tracking-wider text-secondary-gray border-b border-slate-100">Earnings</th>
                        {/* <th className="px-6 py-3 text-[11px] font-bold uppercase tracking-wider text-secondary-gray border-b border-slate-100 text-right">Action</th> */}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-50">
                      <tr className="hover:bg-slate-50/50 transition-colors">
                        <td className="px-6 py-3 text-sm font-medium text-charcoal">Oct 24, 2023</td>
                        <td className="px-6 py-3 text-sm text-secondary-gray">2.0 hrs</td>
                        <td className="px-6 py-3">
                          <span className="inline-flex items-center px-2 py-0.5 rounded text-[11px] font-bold bg-green-100 text-green-700 uppercase">Paid</span>
                        </td>
                        <td className="px-6 py-3 text-sm font-semibold text-charcoal">$110.00</td>
                        {/* <td className="px-6 py-3 text-right">
                                                <button className="text-secondary-gray hover:text-primary transition-colors">
                                                    <span className="material-symbols-outlined text-[18px]">more_vert</span>
                                                </button>
                                            </td> */}
                      </tr>

                    </tbody>
                  </table>
                </div>
              </section>
            </div>
            {/* <!-- Payment Sidebar --> */}
            <div className="lg:col-span-1 ">
              <section className="bg-white rounded-xl border border-slate-100 shadow-sm sticky top-24">

                <div className="p-6 space-y-6">

                  <div className="bg-slate-50 rounded-lg p-4 space-y-2">
                    <div className="flex justify-between items-center text-sm">
                      <span className="text-secondary-gray">Rate per hour</span>
                      <span className="font-medium">N{contract?.proposed_rate}</span>
                    </div>

                  </div>
                  <div className="space-y-3 pt-2">

                    {!['pending', 'rejected'].includes(contract?.status) ?
                      <Button
                        text={'Request For Payment'}
                        className="w-full cursor-pointer text-xs bg-teal-600 hover:bg-teal-600/90 text-white font-bold py-3 px-4 rounded-lg shadow-sm transition-all transform active:scale-[0.98]"
                        Icon={Send}
                        onClick={() => {
                          setModalStatus({
                            isOpen: true,
                            content: <Management contract={contract} serviceFee={serviceFee} />,
                            title: "Contract Management",
                          })
                        }}

                      />
                      :
                      ''

                    }


                  </div>

                </div>
              </section>
            </div>

          </div>
        </main>
        :
        <CircularLoading />

      }

    </>
  )
}

export default ContractManagement
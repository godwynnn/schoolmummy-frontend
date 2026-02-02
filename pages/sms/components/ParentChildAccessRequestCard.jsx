import React from 'react'
import { ChevronDown, Download, SortDescIcon, CheckCircle2, XCircleIcon, ChevronRight, ChevronLeft, ArrowLeftRight, ArrowUpDownIcon } from 'lucide-react'
import { formatDateTime } from '../../../utils/DateTimeFormat'
import { submitRequest } from '../../../utils/submitRequest'
import toastMessage from '../../../utils/toast'
import { Eye } from 'lucide-react'
import { useModalContext } from '../../../contexts/ModalContext'
import Button from '../../../components/Button'
import ParentRequestProfile from './ParentRequestProfile'
import { ResetTvRounded } from '@mui/icons-material'


function ParentChildAccessRequestCard({ requests, setRequests }) {
    const { setModalStatus } = useModalContext()
    // console.log(requests)

    const RejectRequest = (e, id) => {
        e.preventDefault()
        submitRequest({
            url: `/parent/request/access/reject/${id}`,
            method: 'PUT',
            onSuccess: (res) => {
                console.log(res)
                setRequests(prev =>
                    prev.map(student =>
                        student.id === id ? res.data : student
                    )
                );
                toastMessage('success', res.message)

            },
            onError: (res) => {
                toastMessage('error', res.message)
            }
        })
    }



    const ApproveRequest = (e, id) => {
        e.preventDefault()
        submitRequest({
            url: `/parent/request/access/approve/${id}`,
            method: 'PUT',
            onSuccess: (res) => {
                setRequests(prev =>
                    prev.map(student =>
                        student.id === id ? res.data : student
                    )
                );
                toastMessage('success', res.message)
            },
            onError: (res) => {
                toastMessage('error', res.message)
            }
        })
    }


    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-6">


            {/* <!-- Card --> */}
            {requests?.map((request) => {

                return (<div key={request?.id} className="group flex flex-col bg-white dark:bg-gray-800 rounded-xl border border-[#dbe6e6] dark:border-gray-700 overflow-hidden hover:shadow-xl transition-all duration-300">
                    <div className="p-6">
                        <div className="flex items-start justify-between mb-4">
                            <div className="flex items-center gap-1">
                                {/* <div className="size-14 rounded-full bg-center bg-cover border-2 border-primary/10" data-alt="request headshot - Ethan J. Walters" ></div> */}
                                <h3 className="w-full text-md font-semibold text-[#111818] dark:text-white  "><ArrowUpDownIcon /></h3>
                                <div>


                                    <h3 className=" text-md font-semibold text-[#111818] dark:text-white leading-tight  ">{request?.parent?.first_name} {request?.parent?.last_name}  </h3>
                                    <h3 className=" text-md font-semibold text-[#111818] dark:text-white   ">{request?.child?.first_name} {request?.child?.last_name}</h3>







                                    <>

                                        <span className={`inline-block px-2 py-0.5 mt-1 text-[10px] font-bold uppercase tracking-wider
                                         ${request?.status === 'pending' && 'bg-orange-100 text-orange-700'
                                            || request?.status === 'approved' && 'bg-green-300 text-green-500'
                                            || request?.status === 'rejected' && 'bg-red-400 text-red-600'
                                            }
                                        
                                     rounded`}>{request?.status}</span>
                                    </>

                                </div>
                            </div>
                            {/* <input className="form-checkbox h-5 w-5 text-primary border-gray-300 dark:border-gray-600 rounded focus:ring-primary" type="checkbox" /> */}
                        </div>
                        <div className="space-y-3 py-4 border-y border-gray-50 dark:border-gray-700">
                            <div className="flex justify-between items-center text-sm">
                                <span className="text-[#618989] dark:text-gray-400 font-medium">Current Grade</span>
                                <span className="text-[#111818] dark:text-white font-bold">{request?.student_school?.school_class?.name || 'Not Assigned'}</span>
                            </div>
                            <div className="flex justify-between items-center text-sm">
                                <span className="text-[#618989] dark:text-gray-400 font-medium">Current School</span>
                                <span className="text-[#111818] dark:text-white font-bold">{request?.student_school?.school?.name || 'Not Assigned'}</span>
                            </div>
                            <div className="flex justify-between items-center text-sm">
                                <span className="text-[#618989] dark:text-gray-400 font-medium"> Requested</span>
                                <span className="text-[#111818] dark:text-white font-bold">{formatDateTime(request?.created_at)}</span>
                            </div>
                        </div>
                    </div>
                    <div className="mt-auto p-4 flex gap-3 bg-gre dark:bg-gray-800/80">
                        <Button
                            onClick={() => setModalStatus(() => ({
                                isOpen: true,
                                content: <ParentRequestProfile ApproveRequest={ApproveRequest}
                                    RejectRequest={RejectRequest} setModalStatus={setModalStatus} data={request} />,
                                title: `Profile`,
                            }))}
                            Icon={Eye}
                            text={'Preview'}

                            className="flex-1 cursor-pointer bg-teal-500 text-white hover:text-teal-500 hover:bg-white border border-teal-500 py-2.5 rounded-lg text-sm font-bold shadow-sm hover:opacity-90 transition-all flex items-center justify-center gap-2" />



                    </div>
                </div>
                )

            })}

        </div>
    )
}

export default ParentChildAccessRequestCard
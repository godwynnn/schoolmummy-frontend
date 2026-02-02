import React from 'react'
import { ChevronDown, Download, SortDescIcon, CheckCircle2, XCircleIcon, ChevronRight, ChevronLeft } from 'lucide-react'
import { formatDateTime } from '../../../utils/DateTimeFormat'
import { submitRequest } from '../../../utils/submitRequest'
import toastMessage from '../../../utils/toast'
import { Eye } from 'lucide-react'
import StudentRequestProfile from '../../sms/components/StudentRequestProfile'
import { useModalContext } from '../../../contexts/ModalContext'
import Button from '../../../components/Button'

function StudentAdmissionCard({ students, setStudents }) {
    // console.log(students)
    const { setModalStatus } = useModalContext()

    const RejectRequest = (e, id) => {
        e.preventDefault()
        submitRequest({
            url: `/parent/reject-admission/${id}`,
            method: 'PUT',
            onSuccess: (res) => {
                console.log(res)
                setStudents(prev =>
                    prev.map(student =>
                        student.id === id ? res.data : student
                    )
                );
                toastMessage('success', 'Admission Status updated')

            },
            onError: () => {
                toastMessage('error', 'Failed')
            }
        })
    }



    const ApproveRequest = (e, id) => {
        e.preventDefault()
        submitRequest({
            url: `/parent/approve-admission/${id}`,
            method: 'PUT',
            onSuccess: (res) => {
                setStudents(prev =>
                    prev.map(student =>
                        student.id === id ? res.data : student
                    )
                );
                toastMessage('success', 'Admission Status updated')
            },
            onError: () => {
                toastMessage('error', 'Failed')
            }
        })
    }
    return (
        <>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-6">


                {/* <!-- Card --> */}
                {students?.map((student) => {
                    console.log(student)
                    return (
                    <div key={student?.id} className="group flex flex-col bg-white dark:bg-gray-800 rounded-xl border border-[#dbe6e6] dark:border-gray-700 overflow-hidden hover:shadow-xl transition-all duration-300">
                        <div className="p-6">
                            <div className="flex items-start justify-between mb-4">
                                <div className="flex items-center gap-4">
                                    <div className="size-14 rounded-full bg-center bg-cover border-2 border-primary/10" data-alt="Student headshot - Ethan J. Walters" ></div>
                                    <div>
                                        <h3 className="text-lg font-bold text-[#111818] dark:text-white leading-tight">{student?.child?.first_name} {student?.child?.last_name} </h3>

                                        <>

                                            <span className={`inline-block px-2 py-0.5 mt-1 text-[10px] font-bold uppercase tracking-wider
                                         ${student?.status === 'pending' && 'bg-orange-100 text-orange-700'
                                                || student?.status === 'approved' && 'bg-green-300 text-green-500'
                                                || student?.status === 'rejected' && 'bg-red-400 text-red-600'
                                                }
                                        
                                     rounded`}>{student?.status}</span>
                                        </>

                                    </div>
                                </div>
                                {/* <input className="form-checkbox h-5 w-5 text-primary border-gray-300 dark:border-gray-600 rounded focus:ring-primary" type="checkbox" /> */}
                            </div>
                            <div className="space-y-3 py-4 border-y border-gray-50 dark:border-gray-700">
                                <div className="flex justify-between items-center text-sm">
                                    <span className="text-[#618989] dark:text-gray-400 font-medium">Grade Applied</span>
                                    <span className="text-[#111818] dark:text-white font-bold">{student?.school_class?.name || 'Not Assigned'}</span>
                                </div>
                                <div className="flex justify-between items-center text-sm">
                                    <span className="text-[#618989] dark:text-gray-400 font-medium">Submission Date</span>
                                    <span className="text-[#111818] dark:text-white font-bold">{formatDateTime(student?.created_at)}</span>
                                </div>
                            </div>
                        </div>
                        <div className="mt-auto p-4 flex gap-3 bg-gre dark:bg-gray-800/80">
                            <Button
                                onClick={() => setModalStatus(() => ({
                                    isOpen: true,
                                    content: <StudentRequestProfile ApproveRequest={ApproveRequest} 
                                    RejectRequest={RejectRequest} setModalStatus={setModalStatus} data={student} />,
                                    title: `Profile`,
                                }))}
                                Icon={Eye}
                                text={'Preview'}

                                className="flex-1 cursor-pointer bg-teal-500 text-white hover:text-teal-500 hover:bg-white border border-teal-500 py-2.5 rounded-lg text-sm font-bold shadow-sm hover:opacity-90 transition-all flex items-center justify-center gap-2"/>
                            
                            
                            
                        </div>
                    </div>
                    )

                })}

            </div>
        </>
    )
}

export default StudentAdmissionCard
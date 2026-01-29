import React from 'react'
import { Download, Eye } from 'lucide-react'
import { ArrowRight } from 'lucide-react'
import { Beaker } from 'lucide-react'
import { Calculator } from 'lucide-react'
import { Book } from 'lucide-react'
import { FunctionSquare } from 'lucide-react'
import { Menu } from 'lucide-react'
import ReportTemplate from '../../../components/ReportTemplate'
import { useModalContext } from '../../../contexts/ModalContext'
import { formatDateTime } from '../../../utils/DateTimeFormat'

function ChildReport({ report }) {
    // console.log(report)
    const { setModalStatus } = useModalContext()

    return (
        <main className="flex-1 flex flex-col overflow-y-auto bg-white">
            <header className="sticky top-0 z-10 bg-white/80 backdrop-blur-md border-b border-slate-200 px-8 py-5 flex max-sm:flex-col space-y-4 justify-between">
                <div>
                    <h1 className="text-2xl max-sm:text-lg font-bold text-slate-900">Academic Performance</h1>
                    <p className="text-sm text-slate-500">{report?.admission_status?.student_school?.school?.name || 'no School yet'}: class- {report?.admission_status?.student_school_class?.school_class?.name || 'Not Assigned'}</p>
                </div>
                <div className="flex items-center gap-4">
                    <button className="bg-teal-700 text-white px-5 py-2.5 rounded-lg font-semibold text-sm max-sm:text-xs flex items-center gap-2 hover:bg-primary-hover transition-colors shadow-sm shadow-teal-100">
                        <span className="material-symbols-outlined text-sm"><Download /></span>
                        Download Full Report (PDF)
                    </button>
                    {/* <button className="p-2.5 bg-slate-50 border border-slate-200 rounded-lg text-slate-600 hover:bg-slate-100 transition-colors">
                        <span className="material-symbols-outlined">notifications</span>
                    </button> */}
                </div>
            </header>


            <>
                {report?.child_report?.length !== 0 ?
                    report?.child_report?.map((val, idx) => {
                        return (
                            <div
                                onClick={() => setModalStatus(() => ({
                                    isOpen: true,
                                    content: <ReportTemplate report={val} />,
                                    title: `Academic Performance`,
                                }))}

                                key={val?.id} className="flex max-sm:flex-col items-center max-sm:items-start gap-4 px-6 min-h-[80px] py-3 justify-between border rounded-2xl border-teal-200 hover:bg-teal-50 cursor-pointer transition-colors">
                                <div className="flex items-center gap-4">
                                    {/* <div className="bg-center bg-no-repeat aspect-square bg-cover rounded-full h-12 w-12 border-2 border-primary/10" data-alt="Profile photo of Sofia, an English student" ></div> */}
                                    <div className="flex flex-col justify-center">
                                        <p className="text-teal-500 text-base font-semibold leading-normal line-clamp-1">
                                            {val?.academic_cycle?.name}{" "}
                                            {val?.academic_cycle?.session?.start_year}/
                                            {val?.academic_cycle?.session?.end_year}
                                        </p>
                                        <p className="text-[#50958a] text-sm font-normal leading-normal">Released • {formatDateTime(val?.created_at)}</p>
                                    </div>
                                </div>
                                <div className="shrink-0 cursor-pointer">
                                    <span className=" hover:text-teal-900  text-teal-400 px-3  py-1 rounded-full text-xs font-bold uppercase tracking-wider"> <Eye />
                                    </span>
                                   
                                </div>
                            </div>

                        )

                    })


                    :
                    <p>No Data Found</p>


                }


            </>


            {/* <ReportTemplate  report={report?.child_report}/> */}

        </main>
    )
}

export default ChildReport
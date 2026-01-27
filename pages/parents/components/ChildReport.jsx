import React from 'react'
import { Download } from 'lucide-react'
import { ArrowRight } from 'lucide-react'
import { Beaker } from 'lucide-react'
import { Calculator } from 'lucide-react'
import { Book } from 'lucide-react'
import { FunctionSquare } from 'lucide-react'
import { Menu } from 'lucide-react'
import ReportTemplate from '../../../components/ReportTemplate'

function ChildReport({report}) {
    console.log(report)

    return (
        <main className="flex-1 flex flex-col overflow-y-auto bg-white">
            <header className="sticky top-0 z-10 bg-white/80 backdrop-blur-md border-b border-slate-200 px-8 py-5 flex max-sm:flex-col space-y-4 justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900">Academic Performance</h1>
                    <p className="text-sm text-slate-500">{report?.admission_status?.student_school?.school?.name || 'no School yet'}: class- {report?.admission_status?.student_school_class?.school_class?.name || 'Not Assigned'}</p>
                </div>
                <div className="flex items-center gap-4">
                    <button className="bg-teal-700 text-white px-5 py-2.5 rounded-lg font-semibold text-sm flex items-center gap-2 hover:bg-primary-hover transition-colors shadow-sm shadow-teal-100">
                        <span className="material-symbols-outlined text-sm"><Download/></span>
                        Download Full Report (PDF)
                    </button>
                    {/* <button className="p-2.5 bg-slate-50 border border-slate-200 rounded-lg text-slate-600 hover:bg-slate-100 transition-colors">
                        <span className="material-symbols-outlined">notifications</span>
                    </button> */}
                </div>
            </header>


            <ReportTemplate  report={report?.child_report}/>
            
        </main>
    )
}

export default ChildReport
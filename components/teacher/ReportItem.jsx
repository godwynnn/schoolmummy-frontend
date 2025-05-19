import React from 'react'
import { Link } from 'react-router-dom'

function ReportItem({report,campus}) {
    return (
        <div className="p-0 m-0 border-1 border-gray-200 rounded-xl hover:bg-gray-50" name=""
            report_id="" >
            <Link to={`/teacher/student/report/${campus.campus.id}/${report.id}`} className="block
             p-2 px-3">
                <p className='font-semibold'>{report.class.section.name} {report.class.index}</p>
                <p className='text-neutral-500 text-sm'>{report.term.name}</p>
               {/* <AccessAlarmIcon /> */}
            </Link>
        </div>

    )
}

export default ReportItem


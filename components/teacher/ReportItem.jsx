import React from 'react'
import { Link } from 'react-router-dom'

function ReportItem({report,campusProfile}) {
    return (
        <div className="p-0 m-0 border-b border-gray-200 hover:bg-gray-50" name=""
            report_id="" >
            <Link to={`/sms/teacher/student/report/${campusProfile.id}/${report.id}`} className="block
             py-1 px-3">
                <p className='font-semibold'>{report.class.section.name} {report.class.index}</p>
                <p className='text-neutral-500 text-sm'>{report.term.name}</p>
               {/* <AccessAlarmIcon /> */}
            </Link>
        </div>

    )
}

export default ReportItem


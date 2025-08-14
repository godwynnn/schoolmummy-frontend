import React from 'react'
import { Link } from 'react-router-dom'

function ReportItem({report,studentProfile}) {
    console.log(studentProfile)
    return (
        <div className="p-0 m-0 border-b border-gray-200 hover:bg-gray-50" name=""
            report_id="" >
            <Link to={`/sms/teacher/student/report/${studentProfile.school}/${studentProfile.id}/${report.id}`} className="block
             py-1 px-3">
                <p className='font-semibold'>{studentProfile.user.first_name} {studentProfile.user.last_name}</p>
                <p className='text-sm'>{report.class.section.name} {report.class.index} - {report.term.name}</p>
               {/* <AccessAlarmIcon /> */}
            </Link>
        </div>

    )
}

export default ReportItem


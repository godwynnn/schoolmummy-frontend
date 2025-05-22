import React from 'react'
import { Link } from 'react-router-dom'
import AccessAlarmIcon from '@mui/icons-material/AccessAlarm';
import ThreeDRotation from '@mui/icons-material/ThreeDRotation';

function ReportItem({report}) {
    return (
        <div className="p-0 m-0 border-1 border-gray-200 rounded-xl hover:bg-gray-50" name=""
            report_id="" >
            <Link to={`/student/report/${report.id}`} className="block
             p-5">
                <p className='font-semibold'>{report.class.section.name} {report.class.index}</p>
                <p className='text-neutral-500 text-sm'>{report.term.name}</p>
               {/* <AccessAlarmIcon /> */}
            </Link>
        </div>

    )
}

export default ReportItem


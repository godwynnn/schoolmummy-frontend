import React from 'react'

function ReportScore({ score }) {
    return (

        <tr className='border'>
            <td className='p-1 border'>{score.subject.name}</td>
            <td  className='p-1 border'>{score.ca}</td>
            <td className='p-1 border'>{score.test}</td>
            <td className='p-1 border'>{score.mid_term_project}</td>
            <td className='p-1 border'>{score.mid_term_exam}</td>
            <td className='p-1 border'>{score.final_exam}</td>
            <td className='p-1 border'>{score.total}</td>
            <td className='p-1 border'>{score.grade}</td>
        </tr>
        

    )
}

export default ReportScore

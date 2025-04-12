import React from 'react'

function ResultScore({ score }) {
    return (

        <tr className='border'>
            <td className='p-1 border'>{score.subject.name}</td>
            <td  className='p-1 border'>{score.ca}</td>
            <td className='p-1 border'>{score.test}</td>
            <td className='p-1 border'>{score.exam}</td>
            <td className='p-1 border'>{score.total}</td>
            <td className='p-1 border'>{score.grade}</td>
        </tr>
        // <div className="uk-width-1-1 border-b border-b-gray-600 border-r border-r-gray-600 border-l border-l-gray-600"
        // >
        //     <div className="flex flex-row uk-width-1-1">
        //         <div className="flex-2 px-1 uk-text-left">
        //             <span className="text-gray-800">
        //                 {score.subject.name}</span>
        //         </div>

        //         <div className="flex-1 text-center border-l border-l-gray-600 p-0">
        //             <span className="p-1 uk-text-bold text-black ">{score.ca}</span>
        //         </div>
        //         <div className="flex-1 text-center border-l border-l-gray-600 p-0">
        //             <span className="p-1 uk-text-bold text-gray-800 ">{score.test}</span>
        //         </div>
        //         <div className="flex-1 text-center border-l border-l-gray-600 p-0">
        //             <span className="p-1 uk-text-bold text-gray-800 ">{score.exam}</span>
        //         </div>
        //         <div className="flex-1 text-center border-l border-l-gray-600 p-0">
        //             <span className="p-1 uk-text-bold text-gray-800 ">{score.total}</span>
        //         </div>
        //         <div className="flex-1 text-center border-l border-l-gray-600 p-0">
        //             <span className="p-1 uk-text-bold text-gray-800 ">{score.grade}</span>
        //         </div>
        //     </div>
        // </div>

    )
}

export default ResultScore

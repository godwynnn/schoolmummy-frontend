import React, { useEffect, useState, useRef } from 'react'
import { useParams } from 'react-router-dom'
import { submitRequest } from '../../../utils/submitRequest'
import Markdown from 'react-markdown'
import CircularLoading from '../../../components/CircularLoading'

function RevisionDetail() {
    const { rid } = useParams()
    const [revision, setRevision] = useState([])
    const [Loading, setLoading] = useState(true)
    // console.log(rid)

    useEffect(() => {
        setLoading(true)
        submitRequest({
            url: `/cbt/revision/${rid}`,
            method: 'GET',
            onSuccess: (res) => {
                setRevision(res?.data)
                setLoading(false)
            }
        })
    }, [rid])



    return (
        <>
            {!Loading ?
                <div className="max-w-[1440px] mx-auto flex relative">

                    {/* <!-- Main Content Workspace --> */}
                    <main className="flex-1 p-6 md:p-10 bg-white dark:bg-background-dark min-h-screen">
                        <div className="max-w-[800px] mx-auto">
                            {/* <!-- Topic Header --> */}
                            <div className="mb-8">
                                <div className="flex items-center gap-2 mb-2">
                                    <span className="px-2 py-0.5 bg-primary/20 text-primary text-[10px] font-bold rounded uppercase">Revision</span>
                                    <span className="text-slate-400 text-xs">•</span>
                                    {/* <span className="text-slate-500 text-xs font-medium uppercase tracking-tight">15-20 Minutes Lesson</span> */}
                                </div>
                                <h1 className="text-3xl md:text-4xl font-black text-slate-900 dark:text-white mb-4">Topic: {revision?.title}</h1>
                                <p className="text-slate-600 dark:text-slate-400 text-lg leading-relaxed">
                                    {revision?.introduction}
                                </p>
                            </div>
                            {/* <!-- Video Resource --> */}




                            {/* <!-- Study Notes Section --> */}
                            <div className="prose prose-slate dark:prose-invert max-w-none mb-12">
                                <Markdown>

                                    {revision?.answer}
                                </Markdown>

                            </div>



                        </div>
                    </main>
                </div>
                :

                <CircularLoading/>
        }

        </>
    )
}

export default RevisionDetail
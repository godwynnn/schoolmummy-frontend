import React, { useEffect, useState, useRef } from 'react'
import { useParams } from 'react-router-dom'
import { submitRequest } from '../../../utils/submitRequest'
import Markdown from 'react-markdown'
import CircularLoading from '../../../components/CircularLoading'
import Button from '../../../components/Button'
import { Zap } from 'lucide-react'
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { oneDark } from "react-syntax-highlighter/dist/esm/styles/prism";
import { useModalContext } from '../../../contexts/ModalContext'
import MockForm from '../mock/components/MockForm'

function RevisionDetail() {
    const { rid } = useParams()
    const [revision, setRevision] = useState([])
    const [Loading, setLoading] = useState(true)
    const { setModalStatus } = useModalContext();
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



    const GenerateMockTest = () => {

    }
    return (
        <>
            {!Loading ?
                <div className="max-w-[1440px] mx-auto px-5 flex relative">
                    <Button
                        text={'Generate Mock test'}
                        className='fixed bottom-10 right-16 max-sm:right-5 max-sm:text-xs'
                        Icon={Zap}
                        onClick={() => {
                            setModalStatus({
                                isOpen: true,
                                content: <MockForm/>,
                                // onClose: '',
                                title: 'Create Mock Test'
                            })
                        }}
                    />

                    {/* <!-- Main Content Workspace --> */}
                    {/* <main className="flex-1 p-6 md:p-10 bg-white dark:bg-background-dark min-h-screen"> */}
                    <div className="w-[70%] max-sm:w-full mx-auto">
                        {/* <!-- Topic Header --> */}
                        <div className="mb-8">
                            <div className="flex items-center gap-2 mb-2">
                                <span className="px-2 py-0.5 bg-primary/20 text-primary text-[10px] font-bold rounded uppercase">Revision</span>
                                <span className="text-slate-400 text-xs">•</span>
                                {/* <span className="text-slate-500 text-xs font-medium uppercase tracking-tight">15-20 Minutes Lesson</span> */}
                            </div>
                            <h1 className="text-lg md:text-4xl font-black text-slate-900 dark:text-white mb-4">Topic: {revision?.title}</h1>
                            <p className="text-slate-600 dark:text-slate-400 text-sm md:text-lg leading-relaxed">
                                {revision?.introduction}
                            </p>
                        </div>
                        {/* <!-- Video Resource --> */}




                        {/* <!-- Study Notes Section --> */}
                        <div className="prose prose-slate dark:prose-invert max-w-none mb-12 ">
                            <Markdown
                                components={{
                                    code({ inline, className, children, ...props }) {
                                        const match = /language-(\w+)/.exec(className || "");

                                        // Inline code
                                        if (inline) {
                                            return (
                                                <code className="inline-code" {...props}>
                                                    {children}
                                                </code>
                                            );
                                        }

                                        // Code block
                                        return (
                                            <div className="code-container">
                                                <SyntaxHighlighter
                                                    style={oneDark}
                                                    language={match?.[1]}
                                                    PreTag="div"
                                                    customStyle={{
                                                        margin: 0,
                                                        background: "transparent",
                                                    }}
                                                >
                                                    {String(children).replace(/\n$/, "")}
                                                </SyntaxHighlighter>
                                            </div>
                                        );
                                    },
                                }}
                            >
                                {revision?.answer}
                            </Markdown>

                        </div>



                    </div>
                    {/* </main> */}
                </div>
                :

                <CircularLoading />
            }

        </>
    )
}

export default RevisionDetail
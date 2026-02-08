import React,{useState,useEffect,useRef} from 'react'
import Input from '../../../../components/Input'
import Button from '../../../../components/Button'
import { submitRequest } from '../../../../utils/submitRequest'
import CircularLoading from '../../../../components/CircularLoading'
import { useNavigate } from 'react-router-dom'
import { useModalContext } from '../../../../contexts/ModalContext'


function CreateRevision({quota,getRevisions}) {
    const [prompt,setPrompt]=useState('')
    const [Loading,setLoading]=useState(false)
    const navigate=useNavigate()
    const { setModalStatus } = useModalContext();

    const handleSubmit=(e)=>{
        e.preventDefault()
        setLoading(true)
        submitRequest({
            url:'/cbt/revision',
            data:{'question':prompt},
            method:'POST',
            onSuccess:(res)=>{
                // console.log(res)
                setLoading(false)
                navigate(`/studentarea/revision/${res?.data?.id}`)
                setModalStatus({isOpen:false})
            }

        })

    }


    
    return (
        <>
            <form className='p-4 space-y-4' onSubmit={handleSubmit}>

                <Input label={"What's the topic?"} type={'textarea'} value={prompt}
                
                onChange={(e)=>{
                    setPrompt(e)
                }}  
                />
                <Button isLoading={Loading} disabled={Loading} text={'Generate'} className='w-full' type='submit'/>
            </form>


        </>
    )
}

export default CreateRevision
import React from 'react'
import CustomSelect from '../../../components/CustomSelect'
import { useState,useEffect,useRef } from 'react'
import { submitRequest } from '../../../utils/submitRequest'
import CircularLoading from '../../../components/CircularLoading'
import { useParams } from 'react-router-dom'
import ExistingChildren from './ExistingChildren'
import AddChild from './AddChild'

function AdmissionForm({school}) {
    const{ sid }=useParams()
    const [children,setChildren]=useState([])
    const [childData,setChildData]=useState({
        children_id: null,
        school:school?.id
    })
    const [loading, setLoading] = useState(true)
    const [submitLoading,setSubmitLoading]=useState(false)
    const [mode,setMode]=useState('existing')

    useEffect(()=>{
        setLoading(true)
        setMode('existing')
        submitRequest({
            url:'/parent/children',
            method:'GET',
            onSuccess:((res)=>{
                setChildren(res.data.filter((val)=>!val.admission_status.approved))
                setLoading(false)
                
            })
        })
    },[])
    


    const handleSubmitData=(e)=>{
        e.preventDefault()
        setSubmitLoading(true)
        submitRequest({
            url:'/parent/request-admission',
            method:"POST",
            data:childData,
            onSuccess:(res)=>{
                // console.log(res)
                setSubmitLoading(false)
            }
        })
    }
 

  return (
    <>

    {(mode ==='existing'? 
    <ExistingChildren
        handleSubmitData={handleSubmitData}
        childData={childData}
        children={children}
        setChildData={setChildData}
        submitLoading={submitLoading}
        loading={loading}
        setMode={setMode}

    />
    :
    <AddChild  setMode={setMode} setChildren={setChildren}/>
    
    )}
    
    
    </>
  )
}

export default AdmissionForm
import React from 'react'
import CustomSelect from '../../../components/CustomSelect'
import { useState,useEffect,useRef } from 'react'
import { submitRequest } from '../../../utils/submitRequest'
import CircularLoading from '../../../components/CircularLoading'
import { useParams } from 'react-router-dom'

function AdmissionForm({school}) {
    const{ sid }=useParams()
    const [children,setChildren]=useState([])
    const [childData,setChildData]=useState({
        children_id:[],
        school:school?.id
    })
    const [loading, setLoading] = useState(true)
    const [submitLoading,setSubmitLoading]=useState(false)

    useEffect(()=>{
        setLoading(true)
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
    {!loading?
    <form onSubmit={handleSubmitData} className='flex flex-col justify-center  gap-4' >
        <CustomSelect 
        multiple
        options={children.map(val=>({'title':`${val?.child?.first_name} ${val?.child?.last_name}`,
            'value':val?.child?.id}))
        }
        onChange={(res)=>setChildData((prev)=>({...prev,children_id:res}))}
        value={childData.children_id}
        
        
        placeholder='Select Children(Child)'
        
        label='Select Children(Child)'
        />


        <button type='submit' disabled={submitLoading} className='bg-teal-700 cursor-pointer text-white border-2 py-1 px-10 rounded-md border-teal-700 hover:bg-white hover:text-teal-700'>
            {submitLoading? 
                <CircularLoading/>
            
            :
            'Send'
            
            }
            
        </button>
    </form>
    
    :

        <CircularLoading/>
    
    }
    
    </>
  )
}

export default AdmissionForm
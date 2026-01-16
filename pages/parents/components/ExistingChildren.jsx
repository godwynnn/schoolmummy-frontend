import React from 'react'
import CustomSelect from '../../../components/CustomSelect'
import CircularLoading from '../../../components/CircularLoading'

function ExistingChildren({handleSubmitData,setChildData, childData,
    children,submitLoading,loading,setMode}) {

        console.log(childData.children_id)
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


      
            {submitLoading? 
                <CircularLoading/>
            
            :
            
              <button type='submit' disabled={!childData.children_id} className='bg-teal-700 cursor-pointer text-white border-2 py-1 px-10 rounded-md border-teal-700 hover:bg-white hover:text-teal-700'>Send </button>
            }
            
       

        <p onClick={()=>setMode('new')} className='text-[12px] cursor-pointer text-center font-semibold text-teal-700 hover:text-teal-500'>Child not listed? Add Child</p>
    </form>
    
    
    :

        <CircularLoading/>
    
    }

    </>
  )
}

export default ExistingChildren
import React from 'react'
import CustomSelect from '../../../components/CustomSelect'
import CircularLoading from '../../../components/CircularLoading'
import Button from '../../../components/Button'


function ExistingChildren({handleSubmitData,setChildData, childData,
    children,submitLoading,loading,setMode,school}) {

        // console.log(childData?.children_id?.length)
        // console.log(school)
  return (
    
    <>
    
    {!loading?

    <form onSubmit={handleSubmitData} className='flex flex-col items-center gap-4' >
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


        <CustomSelect 
        
        options={school?.classes?.map(val=>({'title':`${val?.name}`,
            'value':val?.id}))
        }
        onChange={(res)=>setChildData((prev)=>({...prev,school_class:res}))}
        value={childData.school_class}
        
        
        placeholder='Select Class'
        
        label='Select Class'
        />


      
            {submitLoading? 
                <CircularLoading/>
            
            :
            
              <Button type='submit' text={'Submit'} disabled={!childData.children_id || !childData?.children_id?.length} 
              className='bg-teal-700 cursor-pointer text-white border-2 py-1 px-10 disabled:border-none disabled:bg-gray-400 rounded-md border-teal-700 hover:bg-white hover:text-teal-700'/>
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
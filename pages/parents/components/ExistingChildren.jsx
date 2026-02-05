import React from 'react'
import CustomSelect from '../../../components/CustomSelect'
import CircularLoading from '../../../components/CircularLoading'
import Button from '../../../components/Button'
import { ArrowRight, SendHorizonal } from 'lucide-react'


function ExistingChildren({ handleSubmitData, setChildData, childData,
    children, submitLoading, loading, setMode, school }) {

    // console.log(childData?.children_id?.length)
    // console.log(school)
    return (

        <>

            {!loading ?

                <form onSubmit={handleSubmitData} className='flex p-5 flex-col mt-6 max-sm:px-0 px-6 items-center gap-4 space-y-3' >
                    <CustomSelect
                        multiple
                        options={children.map(val => ({
                            'title': `${val?.child?.first_name} ${val?.child?.last_name}`,
                            'value': val?.child?.id
                        }))
                        }
                        onChange={(res) => setChildData((prev) => ({ ...prev, children_id: res }))}
                        value={childData.children_id}


                        placeholder='Select Children(Child)'

                        label='Select Children(Child)'
                        
                    />


                    <CustomSelect

                        options={school?.classes?.map(val => ({
                            'title': `${val?.name}`,
                            'value': val?.id
                        }))
                        }
                        onChange={(res) => setChildData((prev) => ({ ...prev, school_class: res }))}
                        value={childData.school_class}


                        placeholder='Select Class'

                        label='Select Class'
                    />



                    {submitLoading ?
                        <CircularLoading />

                        :

                        <Button type='submit' text={'Submit Admission Request'} Icon={SendHorizonal} disabled={!childData.children_id || !childData?.children_id?.length}
                            className='bg-teal-700 max-sm:text-xs max-sm:p-2 w-full cursor-pointer text-white border-2 py-1 px-10 disabled:border-none disabled:bg-gray-400 rounded-md border-teal-700 hover:bg-white hover:text-teal-700' />
                    }


                    {/* <!-- Footer Divider & Path 3 Link --> */}
                    <div class="mt-8 pt-6 border-t border-gray-100 dark:border-gray-800 text-center">
                        <p class="text-sm text-gray-500 dark:text-gray-400 mb-2">Don't see your child in the list?</p>
                        <p onClick={()=>setMode('linking')} class="text-teal-500 cursor-pointer font-semibold text-sm hover:underline flex items-center justify-center gap-1 mx-auto">
                            Request access via ID
                            <span class="material-symbols-outlined text-sm"><ArrowRight/></span>
                        </p>
                    </div>



                    {/* <p onClick={()=>setMode('new')} className='text-[12px] cursor-pointer text-center font-semibold text-teal-700 hover:text-teal-500'>Child not listed? Add Child</p> */}
                </form>


                :

                <CircularLoading />

            }

        </>
    )
}

export default ExistingChildren;

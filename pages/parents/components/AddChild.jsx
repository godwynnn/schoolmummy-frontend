import React from 'react'
import Input from '../../../components/Input'
import Button from '../../../components/Button'
import { useState, useEffect, useRef } from 'react'
import { submitRequest } from '../../../utils/submitRequest'
import toast from 'react-hot-toast'
import CircularLoading from '../../../components/CircularLoading'


function AddChild({setChildren,setModalStatus,
    setMode=null,}) {

    

    const [Form, setForm] = useState({
        first_name: "",
        last_name: "",
        date_of_birth:"",
        phone_number:""

    });
    const [submitLoading,setSubmitLoading]=useState(false)

    const sendChildData=(e)=>{
        e.preventDefault()
        setSubmitLoading(true)
        submitRequest({
            url:'/parent/create-child',
            method:'POST',
            data:Form,
            onSuccess:(res)=>{
                setChildren((prev)=>[...prev,res?.data])
                if (setMode){
                    setMode('existing')
                }else{
                    setModalStatus(()=>({
                    isOpen: false,
                }))
                }
                setSubmitLoading(false)

                toast('Child successfully created, Kindly check your mail for your child credentials')
                
            },
            onError:()=>{
                toast('Invalid')
                setSubmitLoading(false)
            }
        })

    }


    return (
        <div

            className="p-6 bg-white shadow-lg rounded-2xl max-w-3xl mx-auto mt-6"
        >


            <form onSubmit={sendChildData} className="space-y-4">


                <Input
                    label="First Name"
                    name="first_name"
                    placeholder={'Enter First Name'}
                    value={Form.first_name}
                    onChange={(val) => setForm((p) => ({ ...p, first_name: val }))}
                    required
                />

                

                <Input
                    label="Last Name"
                    name="last_name"
                    placeholder={'Enter Last Name'}
                    value={Form.last_name}
                    onChange={(val) => setForm((p) => ({ ...p, last_name: val }))}
                    required
                />

                <Input
                    label="Phone"
                    name="phone_no"
                    placeholder={'Enter Phone Number'}
                    value={Form.phone_number}
                    onChange={(val) => setForm((p) => ({ ...p, phone_number: val }))}
                    required
                    type={'text'}
                />


                <Input
                    label="Date of birth"
                    name="dob"
                    placeholder={'Select Date of birth'}
                    value={Form.date_of_birth}
                    onChange={(val) => setForm((p) => ({ ...p, date_of_birth: val }))}
                    required
                    type={'date'}
                />


                <div className="flex justify-center pt-4">

                    {!submitLoading? 
                    <Button
                        type="submit"
                        text={"Submit"}
                        // isLoading={loading}
                        // disabled={btnDisabled || loading}
                        className="px-5 py-2 bg-teal-600 text-white rounded-xl hover:bg-teal-700 transition-all disabled:opacity-60"
                    />
                    :
                    
                    <CircularLoading/>
                    }
                    
                </div>

                {setMode?
               <p onClick={()=>setMode('existing')} className='text-[12px] cursor-pointer text-center font-semibold text-teal-700 hover:text-teal-500'>Child Already Exist?</p>
                :
                ''
            }
                  
            </form>
        </div>
    )
}

export default AddChild
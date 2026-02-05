import { ArrowRight, Smile } from "lucide-react";
import { useState } from "react";
import { useParams } from "react-router-dom";
import Button from "../../components/Button";
import CircularLoading from "../../components/CircularLoading";
import Input from "../../components/Input";
import { submitRequest } from "../../utils/submitRequest";
import toastMessage from "../../utils/toast";



function RequestSchoolChildAccess({children,setMode}) {
    // console.log(children)
    const { sid } = useParams()
    const [school, setSchool] = useState(null);
    const [Loading, setLoading] = useState(true)
    const [submitLoading, setSubmitLoading] = useState(false)
    const [Form, setForm] = useState({
            child_id: "",
            reason: '',
            // school:sid,
            // school_class:''
    
        });

  // useEffect(() => {
  //     setLoading(true)
  //     submitRequest({
  //         url: `/academy/school`,
  //         method: "GET",
  //         params: { school_id: sid },

  //         onSuccess: (res) => {
  //             if (res.status == "success") {
  //                 setSchool(res.data);
  //                 setLoading(false)
  //             } else setSchool(null);
  //         },
  //         onError: (res) => {
  //             setSchool(null);
  //             setLoading(false)
  //         },
  //     });
  // }, []);
  // console.log(school)

  const HandleSubmit = (e) => {
    e.preventDefault();
    setSubmitLoading(true);

    submitRequest({
      url: "/parent/request-child/access",
      method: "POST",
      data: Form,
      onSuccess: (res) => {
        console.log(res);
        toastMessage("success", res.message);
        setSubmitLoading(false);
      },
      onError: (res) => {
        // console.log(res)
        toastMessage("error", res.message);
        setSubmitLoading(false);
      },
    });
  };

  return (
    <>
      {/* {!Loading ? */}
      <main className="flex-1 flex flex-col items-center justify-center px-4 py-10">
        <div className="max-w-[480px] w-full flex flex-col items-center">
          {/* <!-- Headline Section --> */}
          <div className="text-center mb-8">
            <h1 className="text-teal-700 tracking-tight text-[28px] md:text-[32px] font-bold leading-tight pb-3">
              Request Access to Child Profile
            </h1>
            <p className="text-teal-500  ax-w-sm mx-auto">
              Enter your child's information below to link their academic
              records to your account.
            </p>
          </div>
          {/* <!-- Form Card --> */}
          <div className="w-full bg-white dark:bg-background-dark border border-gray-100 dark:border-white/5 rounded-xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:shadow-[0_8px_30px_rgb(0,0,0,0.2)] p-6 md:p-8">
            {/* <!-- Illustration/Header Card Style --> */}
            <div className="mb-8 rounded-lg overflow-hidden bg-teal-100 flex items-center p-4 border border-teal-200">
              <div className="bg-teal-200 p-3 rounded-lg mr-4">
                <span className="material-symbols-outlined text-teal-400 text-3xl">
                  <Smile />
                </span>
              </div>
              <div>
                <h3 className="font-bold text-teal-700">
                  Profile Identification
                </h3>
                <p className="text-sm text-teal-500">
                  We'll use this data to find your child's records.
                </p>
              </div>
            </div>
            <form className="space-y-5" onSubmit={HandleSubmit}>
              {/* <!-- First Name Field --> */}
              <div className="flex flex-col gap-2">
                <label className="text-teal-700 text-sm font-semibold leading-normal">
                  Child's ID
                </label>

                <Input
                  label={"Child ID"}
                  value={Form?.child_id}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, child_id: e }))
                  }
                  className="form-input flex w-full min-w-0 resize-none overflow-hidden rounded-lg text-background-dark dark:text-white focus:ring-2 focus:ring-primary focus:border-primary border border-teal-100  p-[15px] text-base font-normal transition-all"
                  placeholder="e.g. 123456789"
                  type="text"
                />
              </div>
              {/* <!-- Last Name Field --> */}
              {/* <div className="flex flex-col gap-2">
                                    <label className="text-teal-700 text-sm font-semibold leading-normal">Last Name</label>
                                    <Input label={'Last Name'} className="form-input flex w-full min-w-0 resize-none overflow-hidden rounded-lg text-background-dark dark:text-white focus:ring-2 focus:ring-primary focus:border-primary border border-primary/20 bg-background-light dark:bg-white/5 h-14 placeholder:text-background-dark/30 dark:placeholder:text-white/30 p-[15px] text-base font-normal transition-all" placeholder="e.g. Doe" type="text" />
                                </div> */}

              {/* <!-- Class Dropdown Field --> */}

              {/* <div className="flex flex-col gap-2">
                                    <label className="text-teal-700 text-sm font-semibold leading-normal">Current Class</label>
                                    <div className="relative">
                                        <CustomSelect
                                        onChange={(e)=>setForm((prev)=>({...prev,school_class:e}))}
                                        value={Form?.school_class}
                                        label="Select child's class"
                                        options={school?.classes?.map((val)=>({title:val?.name,value:val?.id}))}
                                        
                                        />
                                        
                                    </div>
                                </div> */}

              <div className="flex flex-col gap-2">
                <label className="text-teal-700 text-sm font-semibold leading-normal">
                  Reason For Request?
                </label>

                <Input
                  label={"what's the reason"}
                  value={Form?.reason}
                  onChange={(e) => setForm((prev) => ({ ...prev, reason: e }))}
                  className="form-input flex w-full min-w-0 resize-none overflow-hidden rounded-lg text-background-dark dark:text-white focus:ring-2 focus:ring-primary focus:border-primary border border-teal-100  p-[15px] text-base font-normal transition-all"
                  placeholder="e.g. 123456789"
                  type={"textarea"}
                />
              </div>

                                <div className="flex flex-col gap-2">
                                    <label className="text-teal-700 text-sm font-semibold leading-normal">Reason For Request?</label>
                                   
                                    <Input label={"what's the reason"}
                                    value={Form?.reason}
                                    onChange={(e)=>setForm((prev)=>({...prev,reason:e}))} 
                                    className="form-input flex w-full min-w-0 resize-none overflow-hidden rounded-lg text-background-dark dark:text-white focus:ring-2 focus:ring-primary focus:border-primary border border-teal-100  p-[15px] text-base font-normal transition-all" placeholder="e.g. 123456789" type={'textarea'} />
                                </div>


                                
                                {/* <!-- Primary Action Button --> */}
                                <div className="pt-4">
                                    {!submitLoading? 
                                    <Button
                                        Icon={ArrowRight}
                                        text={'Request Access'}

                                        className="w-full h-14 bg-teal-500 text-white font-bold text-base py-4 rounded-lg shadow-lg  transition-all flex items-center justify-center gap-2" />

                                    :
                                    <CircularLoading/>
                                    }

                                    
                                    
                                    

                                </div>
                                {/* <!-- Cancel Link --> */}
                                <div className="text-center pt-2">
                                    <a onClick={()=>setMode('')}  className="text-gray-400 hover:text-gray-500 text-sm font-medium transition-colors" href="#">
                                        Cancel and go back
                                    </a>
                                </div>
                            </form>
                        </div>
                        {/* <!-- Footer Help Text --> */}
                        {/* <div className="mt-8 text-center flex items-center gap-2 text-background-dark/40 dark:text-white/40 text-xs">
                            <span className="material-symbols-outlined text-base"><Lock /></span>
                            <span>Your data is encrypted and secure</span>
                        </div> */}
        </div>
      </main>

      {/* :
                <CircularLoading />
            } */}
    </>
  );
}
export default RequestSchoolChildAccess;

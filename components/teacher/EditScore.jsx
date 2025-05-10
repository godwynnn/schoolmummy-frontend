import React, { useState } from "react";
import Input from "../Input";

function EditScore() {
  const [editScoreForm, setEditScoreForm] = useState({
    test: 0,
    ca: 0,
    mid_term_project: 10,
    mid_term_exam: 10,
    final_exam: 10,
  });
  return (
    <form className="relative bg-white rounded-lg dark:bg-gray-700">
      <div className="grid grid-cols-3 gap-6">
        <div className="">
          <label
            for="ca"
            title="Continuous Assessment"
            className="block mb-2 text-sm font-medium text-gray-900 dark:text-white"
          >
            CA
          </label>
          <Input type={'number'} onChange={(value)=>setEditScoreForm((current)=>({...current,ca:Number(value)}))} />
        </div>

        <div className="">
          <label
            for="test"
            className="block mb-2 text-sm font-medium text-gray-900 dark:text-white"
          >
            Test
          </label>
          <Input type={'number'} onChange={(value)=>setEditScoreForm((current)=>({...current,test:Number(value)}))} />
        </div>

        <div className="">
          <label
            for="mid_term_project"
            title="Mid-Term Project"
            className="block mb-2 text-sm font-medium text-gray-900 dark:text-white"
          >
            M-T P
          </label>
          <Input type={'number'} onChange={(value)=>setEditScoreForm((current)=>({...current,mid_term_project:Number(value)}))} />
        </div>
        <div className="">
          <label
            for="mid_term_exam"
            title="Mid-Term Exam"
            className="block mb-2 text-sm font-medium text-gray-900 dark:text-white"
          >
            M-T E
          </label>
          <Input type={'number'} onChange={(value)=>setEditScoreForm((current)=>({...current,mid_term_exam:Number(value)}))} />
        </div>
        <div className="">
          <label
            for="final_exam"
            className="block mb-2 text-sm font-medium text-gray-900 dark:text-white"
          >
            Final Exam
          </label>
          <Input type={'number'} onChange={(value)=>setEditScoreForm((current)=>({...current,final_exam:Number(value)}))} />
        </div>

        <div className=" items-center flex">
          <p className="text-2xl">
           <strong>Total:
            {editScoreForm.test +
              editScoreForm.ca +
              editScoreForm.mid_term_project +
              editScoreForm.mid_term_exam +
              editScoreForm.final_exam}</strong> 
          </p>
        </div>
      </div>

      <div className="flex items-center pt-6 space-x-3 rtl:space-x-reverse border-t mt-5 border-gray-200 rounded-b dark:border-gray-600">
        <button
          type="submit"
          className="text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 text-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800"
        >
          Save all
        </button>
      </div>
    </form>
  );
}

export default EditScore;

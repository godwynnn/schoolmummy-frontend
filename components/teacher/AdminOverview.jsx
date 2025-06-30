import { BriefcaseIcon, BuildingOfficeIcon, UsersIcon } from '@heroicons/react/24/outline'
import React from 'react'
import { Link } from 'react-router-dom'

function AdminOverview() {
  return (
    <section className="">
    <div className="flex flex-wrap justify-center gap-10 mt-10">
      <div className="shadow-lg rounded-xl xl:p-6 p-4 w-full md:flex-[30%] bg-white relative ">
        <p className="text-base leading-4 text-gray-600">Students</p>
        <div className="flex flex-row justify-between gap-10 justify-items-center xl:mt-4 mt-2">
          <p className="text-3xl font-semibold text-gray-800">15K</p>
          <UsersIcon className="text-green-400" width={20} />
        </div>
        <div className="mt-10">
          <Link to={"/admin/sms/students"} className="text-black">
            See all
          </Link>
        </div>
      </div>
      <div className="shadow-lg rounded-xl xl:p-6 p-4 w-full md:flex-[30%] bg-white relative ">
        <p className="text-base leading-4 text-gray-600">Teachers</p>
        <div className="flex flex-row justify-between gap-10 justify-items-center xl:mt-4 mt-2">
          <p className="text-3xl font-semibold text-gray-800">15K</p>
          <BriefcaseIcon className="text-blue-400" width={20} />
        </div>
        <div className="mt-10">
          <Link to={"/admin/sms/teachers"} className="text-black">
            See all
          </Link>
        </div>
      </div>
      <div className="shadow-lg rounded-xl xl:p-6 p-4 w-full md:flex-[30%] bg-white relative ">
        <p className="text-base leading-4 text-gray-600">Campuses</p>
        <div className="flex flex-row justify-between gap-10 justify-items-center xl:mt-4 mt-2">
          <p className="text-3xl font-semibold text-gray-800">15K</p>
          <BuildingOfficeIcon className="text-red-400" width={20} />
        </div>
        <div className="mt-10">
          <Link to={"/admin/sms/teachers"} className="text-black">
            See all
          </Link>
        </div>
      </div>
    </div>
  </section>
  
  )
}

export default AdminOverview
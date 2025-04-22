import React from 'react'
import { UseUserContext } from '../../contexts/UserContext'
import Profile from '../../components/student/Profile'
import SecurityProfile from '../../components/SecurityProfile'

function StudentProfile() {
    const {user} = UseUserContext()
  return (
    <section className="text-sm">
    <div className="container border-b border-b-gray-200 pb-3 mb-10 w-full">
      <p className="text-lg">My Profile</p>
    </div>
    <div className='items-center justify-center flex flex-col justify-items-center'>
    <Profile student={user} />
    <SecurityProfile user= {user} />
    </div>

    </section>
  )
}

export default StudentProfile
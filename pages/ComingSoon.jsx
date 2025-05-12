import React from 'react'
import LinkButton from '../components/LinkButton'

function ComingSoon() {
  return (
    <main className=" mt-10">
    <div className="text-center">
      <p className="text-base font-semibold text-indigo-600">Not yet available</p>
      <h1 className="mt-4 text-5xl font-semibold tracking-tight text-balance text-gray-900 sm:text-7xl">
        Coming Soon <span className='md:text-7xl'>&#128519;</span>
      </h1>
      <p className="mt-6 text-lg font-medium text-pretty text-gray-500 sm:text-xl/8">
        Sorry, the page you are looking for is still in progress
      </p>
      {/* <div className="mt-10 flex items-center justify-center gap-x-6">
        <LinkButton
          to={-1}
          text={'Go back'}
        />
        <Link href="#" className="text-sm font-semibold text-gray-900">
          Contact support <span aria-hidden="true">&rarr;</span>
        </Link> 
      </div> */}
    </div>
  </main>
  )
}

export default ComingSoon
import React from 'react'
import Button from './Button'
import { useNavigate } from 'react-router-dom'

function Error() {
    const navigate = useNavigate()
    return (
        <>
          {/*
            This example requires updating your template:
    
            ```
            <html className="h-full">
            <body className="h-full">
            ```
          */}
          <main className="grid min-h-full place-items-center bg-white px-6 py-24 sm:py-32 lg:px-8">
            <div className="text-center">
              <p className="text-base font-semibold text-indigo-600">403</p>
              <h1 className="mt-4 text-2xl font-semibold tracking-tight text-balance text-red-500 sm:text-2xl">
                An Error Occured!
              </h1>
              <p className="mt-6 text-lg font-medium text-pretty text-gray-500 sm:text-xl/8">
                Sorry, an unknown error occured.
              </p>
              <div className="mt-10 flex items-center justify-center gap-x-6">
                <Button 
                text={'Go back'}
                  onClick={()=>navigate(-1)}
                  className="rounded-md px-3.5 py-2.5 text-sm font-semibold text-white shadow-xs hover:bg-indigo-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
                >
               
                </Button>
                <a href="#" className="text-sm font-semibold text-gray-900">
                  Contact support <span aria-hidden="true">&rarr;</span>
                </a>
              </div>
            </div>
          </main>
        </>
      )
}

export default Error
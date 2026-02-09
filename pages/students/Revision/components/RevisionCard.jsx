import React from 'react'
import { formatDateTime } from '../../../../utils/DateTimeFormat'
import Button from '../../../../components/Button'
import { useNavigate } from 'react-router-dom'


function RevisionCard({revision}) {
  const navigate = useNavigate();
  return (
    <>
    <div
                    key={revision?.id}
                    className="flex  flex-col rounded-xl bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 overflow-hidden shadow-sm hover:shadow-md transition-shadow group"
                  >
                    {/* <div
                      className="relative w-full aspect-video bg-cover bg-center overflow-hidden"
                      data-alt="Mathematical equations on a chalkboard background"
                    >
                      <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-colors"></div>
                      <div className="absolute top-3 right-3 bg-white/90 dark:bg-black/60 backdrop-blur px-2 py-1 rounded text-xs font-bold text-[#0d1b1a] dark:text-white">Active</div>
                    </div> */}
                    <div className="p-5 flex flex-col gap-4">
                      <div>
                        <h3 className="text-[#0d1b1a] dark:text-white text-lg font-bold">
                          {revision?.title}
                        </h3>
                        <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">
                          {revision?.introduction?.slice(0, 35)}...
                        </p>
                        <div className="">
                          <span className=" text-gray-900 rounded-full p-1 px-2 text-[10px] bg-gray-100">
                            {formatDateTime(revision?.date_time_created)}
                          </span>
                        </div>
                      </div>

                      <Button
                        className="w-full cursor-pointer h-10 "
                        text={"Continue Revision"}
                        onClick={() =>
                          navigate(`/studentarea/revision/${revision?.id}`)
                        }
                      />
                    </div>
                  </div>
    </>
  )
}

export default RevisionCard
import {
    Banknote, Calendar, ChevronLeft,
    ChevronRight, Clock,
    Filter, GraduationCap, Search,
    TrendingDown, TrendingUp, Edit,
    BanknoteArrowDown
} from 'lucide-react'
import React from 'react'
import { useModalContext } from '../../../../contexts/ModalContext'
import SetupPaymentDetails from './SetupPaymentDetails';
import Withdraw from './Withdraw';

function EarningsDashboard() {
  const { setModalStatus } = useModalContext();
  return (
    <>
      <main className="  px-0 md:px-1 py-8">
        {/* <!-- Page Heading --> */}
        <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
          <div className="flex flex-col gap-1">
            <h1 className="text-[#0d1b1a] :text-white text-3xl font-black leading-tight tracking-tight">
              Your Earnings
            </h1>
            <p className="text-[#4c9a93] text-base font-normal">
              Track your sessions, pending payments, and growth trends.
            </p>
          </div>


                    <div className="flex items-center gap-2 text-sm bg-white dark:bg-background-dark/50 p-2 rounded-lg ">
                        {/* <span className="material-symbols-outlined text-lg font-semibold">25/hr</span>
                        <span
                            onClick={() =>
                                setModalStatus(() => ({
                                    isOpen: true,
                                    content: (
                                        <SetupPaymentDetails />
                                    ),
                                    title: `Change Hourly rate`,
                                }))
                            }
                            className=" sm:flex  cursor-pointer items-center justify-center rounded-full border border-gray-300 p-2 hover:bg-gray-100  text-sm font-bold transition-all ">
                            <span className="truncate"><Edit/></span>
                        </span> */}


                        <span className="material-symbols-outlined text-lg font-semibold">Withdraw</span>
                        <span
                            onClick={() =>
                                setModalStatus(() => ({
                                    isOpen: true,
                                    content: (
                                        <Withdraw />
                                    ),
                                    title: `Select Bank`,
                                }))
                            }
                            className=" sm:flex  cursor-pointer items-center justify-center rounded-full border border-gray-300 p-2 hover:bg-gray-100  text-sm font-bold transition-all ">
                            <span className="truncate"><BanknoteArrowDown/></span>
                        </span>


                    </div>
                    
                    {/* <div className="flex items-center gap-2 text-sm bg-white dark:bg-background-dark/50 p-2 rounded-lg border border-[#cfe7e5] dark:border-white/10">
                        <span className="material-symbols-outlined text-primary"><Calendar/></span>
                        <span className="font-medium">Oct 1 - Oct 31, 2023</span>
                    </div> */}
        </div>
        {/* <!-- Stats Overview --> */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="flex flex-col gap-2 rounded-xl p-6 bg-white :bg-background-dark border border-[#cfe7e5] :border-white/10 shadow-sm">
            <div className="flex items-center justify-between">
              <p className="text-[#4c9a93] text-sm font-medium">
                Total Earnings
              </p>
              <span className="material-symbols-outlined text-primary">
                <Banknote />
              </span>
            </div>
            <p className="text-[#0d1b1a] :text-white tracking-tight text-3xl font-bold leading-tight">
              $4,250.00
            </p>
            <div className="flex items-center gap-1 text-[#078830] text-sm font-bold">
              <span className="material-symbols-outlined text-xs">
                <TrendingUp />
              </span>
              <span>+12.5% from last month</span>
            </div>
          </div>
          <div className="flex flex-col gap-2 rounded-xl p-6 bg-white :bg-background-dark border border-[#cfe7e5] :border-white/10 shadow-sm">
            <div className="flex items-center justify-between">
              <p className="text-[#4c9a93] text-sm font-medium">
                Pending Payments
              </p>
              <span className="material-symbols-outlined text-amber-500">
                <Clock />
              </span>
            </div>
            <p className="text-[#0d1b1a] :text-white tracking-tight text-3xl font-bold leading-tight">
              $320.00
            </p>
            <p className="text-[#4c9a93] text-sm font-normal">
              Expected by Friday
            </p>
          </div>
          <div className="flex flex-col gap-2 rounded-xl p-6 bg-white :bg-background-dark border border-[#cfe7e5] :border-white/10 shadow-sm">
            <div className="flex items-center justify-between">
              <p className="text-[#4c9a93] text-sm font-medium">
                Completed Lessons
              </p>
              <span className="material-symbols-outlined text-primary">
                <GraduationCap/>
              </span>
            </div>
            <p className="text-[#0d1b1a] :text-white tracking-tight text-3xl font-bold leading-tight">
              124
            </p>
            <div className="flex items-center gap-1 text-[#e73108] text-sm font-bold">
              <span className="material-symbols-outlined text-xs">
                <TrendingDown />
              </span>
              <span>-3 sessions vs Sept</span>
            </div>
          </div>
        </div>
        {/* <!-- Chart Section --> */}
        <div className="bg-white :bg-background-dark rounded-xl border border-[#cfe7e5] :border-white/10 p-6 mb-8 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-[#0d1b1a] :text-white text-lg font-bold">
                Monthly Earning Trends
              </h3>
              <p className="text-[#4c9a93] text-sm font-normal">
                Revenue distribution for the last 6 months
              </p>
            </div>
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1">
                <div className="size-3 rounded-full bg-primary"></div>
                <span className="text-xs font-medium">Net Earnings</span>
              </div>
            </div>
          </div>
          <div className="relative h-[250px] w-full">
            <svg
              className="w-full h-full"
              fill="none"
              preserveaspectratio="none"
              viewbox="0 0 478 150"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M0 109C18.1538 109 18.1538 21 36.3077 21C54.4615 21 54.4615 41 72.6154 41C90.7692 41 90.7692 93 108.923 93C127.077 93 127.077 33 145.231 33C163.385 33 163.385 101 181.538 101C199.692 101 199.692 61 217.846 61C236 61 236 45 254.154 45C272.308 45 272.308 121 290.462 121C308.615 121 308.615 149 326.769 149C344.923 149 344.923 1 363.077 1C381.231 1 381.231 81 399.385 81C417.538 81 417.538 129 435.692 129C453.846 129 453.846 25 472 25V149H326.769H0V109Z"
                fill="url(#paint0_linear)"
              ></path>
              <path
                d="M0 109C18.1538 109 18.1538 21 36.3077 21C54.4615 21 54.4615 41 72.6154 41C90.7692 41 90.7692 93 108.923 93C127.077 93 127.077 33 145.231 33C163.385 33 163.385 101 181.538 101C199.692 101 199.692 61 217.846 61C236 61 236 45 254.154 45C272.308 45 272.308 121 290.462 121C308.615 121 308.615 149 326.769 149C344.923 149 344.923 1 363.077 1C381.231 1 381.231 81 399.385 81C417.538 81 417.538 129 435.692 129C453.846 129 453.846 25 472 25"
                stroke="#13ecda"
                stroke-linecap="round"
                stroke-width="3"
              ></path>
              <defs>
                <lineargradient
                  id="paint0_linear"
                  x1="0%"
                  x2="0%"
                  y1="0%"
                  y2="100%"
                >
                  <stop
                    offset="0%"
                    stop-color="#13ecda"
                    stop-opacity="0.3"
                  ></stop>
                  <stop
                    offset="100%"
                    stop-color="#13ecda"
                    stop-opacity="0"
                  ></stop>
                </lineargradient>
              </defs>
            </svg>
          </div>
          <div className="flex justify-between mt-4 px-2">
            <span className="text-[#4c9a93] text-xs font-bold uppercase tracking-wider">
              May
            </span>
            <span className="text-[#4c9a93] text-xs font-bold uppercase tracking-wider">
              Jun
            </span>
            <span className="text-[#4c9a93] text-xs font-bold uppercase tracking-wider">
              Jul
            </span>
            <span className="text-[#4c9a93] text-xs font-bold uppercase tracking-wider">
              Aug
            </span>
            <span className="text-[#4c9a93] text-xs font-bold uppercase tracking-wider">
              Sep
            </span>
            <span className="text-[#4c9a93] text-xs font-bold uppercase tracking-wider">
              Oct
            </span>
          </div>
        </div>
        {/* <!-- Payout History --> */}
        <div className="bg-white :bg-background-dark rounded-xl border border-[#cfe7e5] :border-white/10 overflow-hidden shadow-sm">
          <div className="px-6 py-5 border-b border-[#e7f3f2] :border-white/10 flex flex-wrap items-center justify-between gap-4">
            <h2 className="text-[#0d1b1a] :text-white text-xl font-bold">
              Payout History
            </h2>
            <div className="flex items-center gap-3">
              <div className="relative">
                <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-[#4c9a93] text-lg">
                  <Search />
                </span>
                <input
                  className="pl-10 pr-4 py-2 bg-background-light :bg-white/5 border-none rounded-lg text-sm focus:ring-2 focus:ring-primary w-64"
                  placeholder="Search child name..."
                  type="text"
                />
              </div>
              <button className="flex items-center gap-2 px-3 py-2 border border-[#cfe7e5] :border-white/10 rounded-lg text-sm font-medium hover:bg-background-light :hover:bg-white/5 transition-colors">
                <span className="material-symbols-outlined text-lg">
                  <Filter />
                </span>
                Filter
              </button>
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-background-light :bg-white/5">
                  <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-[#4c9a93]">
                    Date
                  </th>
                  <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-[#4c9a93]">
                    Child Name
                  </th>
                  <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-[#4c9a93]">
                    Subject
                  </th>
                  <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-[#4c9a93]">
                    Duration
                  </th>
                  <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-[#4c9a93]">
                    Amount
                  </th>
                  <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-[#4c9a93]">
                    Status
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#e7f3f2] :divide-white/10">
                <tr className="hover:bg-background-light/50 :hover:bg-white/5 transition-colors">
                  <td className="px-6 py-4 text-sm font-medium">
                    Oct 24, 2023
                  </td>
                  <td className="px-6 py-4 text-sm">
                    <div className="flex items-center gap-2">
                      <div className="size-6 rounded-full bg-primary/20 flex items-center justify-center text-[10px] font-bold text-primary">
                        AW
                      </div>
                      Alice Wong
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm">Advanced Mathematics</td>
                  <td className="px-6 py-4 text-sm">90 mins</td>
                  <td className="px-6 py-4 text-sm font-bold">$75.00</td>
                  <td className="px-6 py-4">
                    <span className="inline-flex items-center rounded-full bg-green-100 px-2 py-0.5 text-xs font-medium text-green-700">
                      Completed
                    </span>
                  </td>
                </tr>
                <tr className="hover:bg-background-light/50 :hover:bg-white/5 transition-colors">
                  <td className="px-6 py-4 text-sm font-medium">
                    Oct 23, 2023
                  </td>
                  <td className="px-6 py-4 text-sm">
                    <div className="flex items-center gap-2">
                      <div className="size-6 rounded-full bg-blue-100 flex items-center justify-center text-[10px] font-bold text-blue-600">
                        LR
                      </div>
                      Leo Rodriguez
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm">English Literature</td>
                  <td className="px-6 py-4 text-sm">60 mins</td>
                  <td className="px-6 py-4 text-sm font-bold">$50.00</td>
                  <td className="px-6 py-4">
                    <span className="inline-flex items-center rounded-full bg-amber-100 px-2 py-0.5 text-xs font-medium text-amber-700">
                      Pending
                    </span>
                  </td>
                </tr>
                <tr className="hover:bg-background-light/50 :hover:bg-white/5 transition-colors">
                  <td className="px-6 py-4 text-sm font-medium">
                    Oct 21, 2023
                  </td>
                  <td className="px-6 py-4 text-sm">
                    <div className="flex items-center gap-2">
                      <div className="size-6 rounded-full bg-purple-100 flex items-center justify-center text-[10px] font-bold text-purple-600">
                        SM
                      </div>
                      Sarah Miller
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm">Beginner Piano</td>
                  <td className="px-6 py-4 text-sm">45 mins</td>
                  <td className="px-6 py-4 text-sm font-bold">$40.00</td>
                  <td className="px-6 py-4">
                    <span className="inline-flex items-center rounded-full bg-green-100 px-2 py-0.5 text-xs font-medium text-green-700">
                      Completed
                    </span>
                  </td>
                </tr>
                <tr className="hover:bg-background-light/50 :hover:bg-white/5 transition-colors">
                  <td className="px-6 py-4 text-sm font-medium">
                    Oct 20, 2023
                  </td>
                  <td className="px-6 py-4 text-sm">
                    <div className="flex items-center gap-2">
                      <div className="size-6 rounded-full bg-orange-100 flex items-center justify-center text-[10px] font-bold text-orange-600">
                        BT
                      </div>
                      Ben Thompson
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm">World History</td>
                  <td className="px-6 py-4 text-sm">60 mins</td>
                  <td className="px-6 py-4 text-sm font-bold">$50.00</td>
                  <td className="px-6 py-4">
                    <span className="inline-flex items-center rounded-full bg-green-100 px-2 py-0.5 text-xs font-medium text-green-700">
                      Completed
                    </span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="px-6 py-4 bg-background-light/30 :bg-white/5 flex items-center justify-between border-t border-[#e7f3f2] :border-white/10">
            <p className="text-xs text-[#4c9a93]">Showing 4 of 124 results</p>
            <div className="flex items-center gap-2">
              <button
                className="p-1 rounded hover:bg-white :hover:bg-white/10 transition-colors disabled:opacity-50"
                disabled=""
              >
                <span className="material-symbols-outlined text-lg">
                  <ChevronLeft />
                </span>
              </button>
              <span className="text-xs font-bold px-2 py-1 bg-primary text-[#0d1b1a] rounded">
                1
              </span>
              <span className="text-xs font-bold px-2 py-1 text-[#4c9a93]">
                2
              </span>
              <span className="text-xs font-bold px-2 py-1 text-[#4c9a93]">
                3
              </span>
              <button className="p-1 rounded hover:bg-white :hover:bg-white/10 transition-colors">
                <span className="material-symbols-outlined text-lg">
                  <ChevronRight />
                </span>
              </button>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}

export default EarningsDashboard;

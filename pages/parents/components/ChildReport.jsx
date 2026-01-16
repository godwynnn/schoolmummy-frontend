import React from 'react'
import { Download } from 'lucide-react'
import { ArrowRight } from 'lucide-react'
import { Beaker } from 'lucide-react'
import { Calculator } from 'lucide-react'
import { Book } from 'lucide-react'
import { FunctionSquare } from 'lucide-react'
import { Menu } from 'lucide-react'

function ChildReport({report}) {
    return (
        <main className="flex-1 flex flex-col overflow-y-auto bg-white">
            <header className="sticky top-0 z-10 bg-white/80 backdrop-blur-md border-b border-slate-200 px-8 py-5 flex max-sm:flex-col space-y-4 justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900">Academic Performance</h1>
                    <p className="text-sm text-slate-500">{report?.admission_status?.student_school?.school?.name || 'no School yet'}: class- Not Assigned</p>
                </div>
                <div className="flex items-center gap-4">
                    <button className="bg-teal-700 text-white px-5 py-2.5 rounded-lg font-semibold text-sm flex items-center gap-2 hover:bg-primary-hover transition-colors shadow-sm shadow-teal-100">
                        <span className="material-symbols-outlined text-sm"><Download/></span>
                        Download Full Report (PDF)
                    </button>
                    {/* <button className="p-2.5 bg-slate-50 border border-slate-200 rounded-lg text-slate-600 hover:bg-slate-100 transition-colors">
                        <span className="material-symbols-outlined">notifications</span>
                    </button> */}
                </div>
            </header>
            <div className="p-8 space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
                    <div className="bg-white border border-slate-200 p-6 rounded-xl shadow-sm">
                        <p className="text-sm font-medium text-slate-500">Latest Score</p>
                        <div className="flex items-end justify-between mt-2">
                            <h3 className="text-3xl font-bold text-slate-900">88.4%</h3>
                            <span className="text-primary text-sm font-bold flex items-center bg-teal-50 px-2 py-0.5 rounded">+2.1% <span className="material-symbols-outlined text-xs ml-0.5">trending_up</span></span>
                        </div>
                    </div>
                    <div className="bg-white border border-slate-200 p-6 rounded-xl shadow-sm">
                        <p className="text-sm font-medium text-slate-500">Attendance Rate</p>
                        <div className="flex items-end justify-between mt-2">
                            <h3 className="text-3xl font-bold text-slate-900">96.5%</h3>
                            <span className="text-rose-500 text-sm font-bold flex items-center bg-rose-50 px-2 py-0.5 rounded">-0.5% <span className="material-symbols-outlined text-xs ml-0.5">trending_down</span></span>
                        </div>
                    </div>
                    <div className="bg-white border border-slate-200 p-6 rounded-xl shadow-sm">
                        <p className="text-sm font-medium text-slate-500">Credits Earned</p>
                        <div className="flex items-end justify-between mt-2">
                            <h3 className="text-3xl font-bold text-slate-900">24/30</h3>
                            <span className="text-slate-400 text-sm font-medium">80% Progress</span>
                        </div>
                    </div>
                    <div className="bg-white border border-slate-200 p-6 rounded-xl shadow-sm">
                        <p className="text-sm font-medium text-slate-500">Class Rank</p>
                        <div className="flex items-end justify-between mt-2">
                            <h3 className="text-3xl font-bold text-slate-900">5th</h3>
                            <span className="text-primary text-sm font-bold flex items-center bg-teal-50 px-2 py-0.5 rounded">Top 5% <span className="material-symbols-outlined text-xs ml-0.5">star</span></span>
                        </div>
                    </div>
                </div>
                <div className="grid grid-cols-1 lg:grid-cols-1 gap-6">
                    <div className="lg:col-span-2 bg-white border border-slate-200 rounded-xl p-6 shadow-sm">
                        <div className="flex items-center justify-between mb-8">
                            <div>
                                <h3 className="text-lg font-bold text-slate-900">AI Report Trends</h3>
                                <p className="text-xs text-slate-400">Monthly average scores</p>
                            </div>
                            <select className="bg-slate-50 border border-slate-200 text-slate-600 text-xs rounded-lg font-medium pr-10 py-2 focus:ring-primary focus:border-primary">
                                <option>Last 6 Months</option>
                                <option>Last Year</option>
                            </select>
                        </div>
                        <div className="h-64 relative w-full px-2">
                            <svg className="w-full h-full" preserveAspectRatio="none" viewBox="0 0 800 240">
                                <defs>
                                    <linearGradient id="tealGrad" x1="0%" x2="0%" y1="0%" y2="100%">
                                        <stop offset="0%" ></stop>
                                        <stop offset="100%" ></stop>
                                    </linearGradient>
                                </defs>
                                <line stroke="#f1f5f9" stroke-width="1" x1="0" x2="800" y1="40" y2="40"></line>
                                <line stroke="#f1f5f9" stroke-width="1" x1="0" x2="800" y1="90" y2="90"></line>
                                <line stroke="#f1f5f9" stroke-width="1" x1="0" x2="800" y1="140" y2="140"></line>
                                <line stroke="#f1f5f9" stroke-width="1" x1="0" x2="800" y1="190" y2="190"></line>
                                <path d="M0,180 Q100,165 200,140 T400,105 T600,65 T800,45 V240 H0 Z" fill="url(#tealGrad)"></path>
                                <path d="M0,180 Q100,165 200,140 T400,105 T600,65 T800,45" fill="none" stroke="#0D9488" stroke-linecap="round" stroke-width="3.5"></path>
                                <circle cx="200" cy="140" fill="#0D9488" r="5" stroke="#FFFFFF" stroke-width="2"></circle>
                                <circle cx="400" cy="105" fill="#0D9488" r="5" stroke="#FFFFFF" stroke-width="2"></circle>
                                <circle cx="600" cy="65" fill="#0D9488" r="5" stroke="#FFFFFF" stroke-width="2"></circle>
                            </svg>
                            <div className="flex justify-between mt-6 text-[10px] font-semibold text-slate-400 uppercase tracking-widest px-2">
                                <span>Jan</span><span>Feb</span><span>Mar</span><span>Apr</span><span>May</span><span>Jun</span>
                            </div>
                        </div>
                    </div>
                    <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm flex flex-col">
                        <h3 className="text-lg font-bold text-slate-900 mb-6">Teacher Comments</h3>
                        <div className="space-y-4 overflow-y-auto max-h-[300px] pr-2 custom-scrollbar">
                            <div className="p-4 bg-slate-50 border border-slate-100 rounded-xl">
                                <div className="flex items-center gap-2 mb-3">
                                    <div className="w-8 h-8 rounded-full border border-slate-200 bg-cover" data-alt="Portrait of a female teacher"></div>
                                    <div>
                                        <span className="text-xs font-bold text-slate-900 block">Dr. Sarah Miller</span>
                                        <span className="text-[10px] text-slate-400">2 days ago</span>
                                    </div>
                                </div>
                                <p className="text-xs leading-relaxed text-slate-600 italic">"Alex is showing exceptional aptitude in Chemistry labs. Great focus on safety and methodology."</p>
                            </div>
                            <div className="p-4 bg-slate-50 border border-slate-100 rounded-xl">
                                <div className="flex items-center gap-2 mb-3">
                                    <div className="w-8 h-8 rounded-full border border-slate-200 bg-cover" data-alt="Portrait of a male teacher" s></div>
                                    <div>
                                        <span className="text-xs font-bold text-slate-900 block">Mr. Robert Chen</span>
                                        <span className="text-[10px] text-slate-400">1 week ago</span>
                                    </div>
                                </div>
                                <p className="text-xs leading-relaxed text-slate-600 italic">"Consistent improvement in Calculus. I recommend focusing more on integration techniques before finals."</p>
                            </div>
                        </div>
                        <button className="mt-auto pt-4 text-xs font-bold text-primary hover:text-primary-hover flex items-center gap-1">
                            View all 12 comments
                            <span className="material-symbols-outlined text-[14px]"><ArrowRight/></span>
                        </button>
                    </div>
                </div>
                <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm">
                    <div className="p-6 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
                        <h3 className="text-lg font-bold text-slate-900">Subject Breakdown</h3>
                        <button className="text-sm font-semibold text-primary hover:text-primary-hover flex items-center gap-1">
                            Full Syllabus View <span className="material-symbols-outlined text-sm">chevron_right</span>
                        </button>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <thead className="bg-slate-50 text-[11px] font-bold uppercase tracking-wider text-slate-400 border-b border-slate-100">
                                <tr>
                                    <th className="px-8 py-4">Subject</th>
                                    <th className="px-8 py-4">Midterm</th>
                                    <th className="px-8 py-4">Current Grade</th>
                                    <th className="px-8 py-4">Status</th>
                                    <th className="px-8 py-4 text-right">Action</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100">
                                <tr className="hover:bg-slate-50/50 transition-colors">
                                    <td className="px-8 py-5">
                                        <div className="flex items-center gap-3">
                                            <div className="w-8 h-8 rounded-lg bg-teal-50 flex items-center justify-center">
                                                <span className="material-symbols-outlined text-primary text-xl"><Beaker/></span>
                                            </div>
                                            <span className="text-sm font-semibold text-slate-900">Advanced Chemistry</span>
                                        </div>
                                    </td>
                                    <td className="px-8 py-5 text-sm text-slate-600">92%</td>
                                    <td className="px-8 py-5">
                                        <div className="flex items-center gap-3">
                                            <span className="text-sm font-bold text-slate-900 w-8">94%</span>
                                            <div className="w-32 h-2 bg-slate-100 rounded-full overflow-hidden">
                                                <div className="bg-primary h-full rounded-full" ></div>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-8 py-5">
                                        <span className="px-2.5 py-1 rounded-full bg-teal-50 text-primary text-[10px] font-bold uppercase tracking-wider">Excellent</span>
                                    </td>
                                    <td className="px-8 py-5 text-right">
                                        <button className="text-slate-300 hover:text-slate-600 transition-colors"><span className="material-symbols-outlined"><Menu/></span></button>
                                    </td>
                                </tr>
                                <tr className="hover:bg-slate-50/50 transition-colors">
                                    <td className="px-8 py-5">
                                        <div className="flex items-center gap-3">
                                            <div className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center">
                                                <span className="material-symbols-outlined text-blue-500 text-xl"><FunctionSquare/></span>
                                            </div>
                                            <span className="text-sm font-semibold text-slate-900">Calculus II</span>
                                        </div>
                                    </td>
                                    <td className="px-8 py-5 text-sm text-slate-600">78%</td>
                                    <td className="px-8 py-5">
                                        <div className="flex items-center gap-3">
                                            <span className="text-sm font-bold text-slate-900 w-8">82%</span>
                                            <div className="w-32 h-2 bg-slate-100 rounded-full overflow-hidden">
                                                <div className="bg-primary h-full rounded-full" ></div>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-8 py-5">
                                        <span className="px-2.5 py-1 rounded-full bg-blue-50 text-blue-500 text-[10px] font-bold uppercase tracking-wider">Improving</span>
                                    </td>
                                    <td className="px-8 py-5 text-right">
                                        <button className="text-slate-300 hover:text-slate-600 transition-colors"><span className="material-symbols-outlined"><Menu/></span></button>
                                    </td>
                                </tr>
                                <tr className="hover:bg-slate-50/50 transition-colors">
                                    <td className="px-8 py-5">
                                        <div className="flex items-center gap-3">
                                            <div className="w-8 h-8 rounded-lg bg-orange-50 flex items-center justify-center">
                                                <span className="material-symbols-outlined text-orange-500 text-xl"><Book/></span>
                                            </div>
                                            <span className="text-sm font-semibold text-slate-900">English Literature</span>
                                        </div>
                                    </td>
                                    <td className="px-8 py-5 text-sm text-slate-600">88%</td>
                                    <td className="px-8 py-5">
                                        <div className="flex items-center gap-3">
                                            <span className="text-sm font-bold text-slate-900 w-8">89%</span>
                                            <div className="w-32 h-2 bg-slate-100 rounded-full overflow-hidden">
                                                <div className="bg-primary h-full rounded-full" ></div>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-8 py-5">
                                        <span className="px-2.5 py-1 rounded-full bg-orange-50 text-orange-500 text-[10px] font-bold uppercase tracking-wider">Stable</span>
                                    </td>
                                    <td className="px-8 py-5 text-right">
                                        <button className="text-slate-300 hover:text-slate-600 transition-colors"><span className="material-symbols-outlined"><Menu/></span></button>
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>






                {/* Smart Recommendations */}
                {/* <div className="bg-gradient-to-br from-teal-900 to-[#0F172A] rounded-2xl p-10 flex flex-col md:flex-row items-center gap-12 shadow-xl shadow-slate-200">
                    <div className="flex-1">
                        <div className="flex items-center gap-3 mb-4">
                            <span className="px-2.5 py-1 bg-primary text-white text-[10px] font-bold rounded-md tracking-widest uppercase">AI Power</span>
                            <h3 className="text-2xl font-bold text-white">Smart Recommendations</h3>
                        </div>
                        <p className="text-base text-slate-300 mb-8 leading-relaxed">Based on Alex's recent assessments, our AI has identified <span className="text-teal-400 font-semibold">Integration</span> and <span className="text-teal-400 font-semibold">Organic Chemistry</span> as key areas for focus. New adaptive practice tests are waiting.</p>
                        <div className="flex flex-wrap gap-4">
                            <button className="px-8 py-3 bg-primary text-white font-bold rounded-xl text-sm hover:bg-primary-hover transition-all shadow-lg shadow-teal-900/40">Launch Practice Module</button>
                            <button className="px-8 py-3 border border-slate-700 text-white font-bold rounded-xl text-sm hover:bg-white/5 transition-colors">Explore Syllabus AI</button>
                        </div>
                    </div>
                    <div className="w-full md:w-72 aspect-square bg-slate-800/50 rounded-2xl flex items-center justify-center border border-slate-700 shadow-inner relative overflow-hidden group">
                        <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-primary via-transparent to-transparent group-hover:opacity-40 transition-opacity"></div>
                        <div className="relative flex flex-col items-center">
                            <span className="material-symbols-outlined text-7xl text-primary mb-4 drop-shadow-[0_0_15px_rgba(13,148,136,0.6)]">rocket_launch</span>
                            <span className="text-xs text-slate-500 font-bold tracking-widest uppercase">Ready to Start</span>
                        </div>
                    </div>
                </div> */}
            </div>
        </main>
    )
}

export default ChildReport
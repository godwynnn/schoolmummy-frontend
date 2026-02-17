import React from 'react'
import CustomSelect from '../../../components/CustomSelect'
import Input from '../../../components/Input'
import Button from '../../../components/Button'
import { SendHorizonal } from 'lucide-react'

function BookTutor({ tutor }) {
    return (
        <>
            <div className="bg-white dark:bg-card-dark rounded-2xl shadow-xl border border-slate-200 dark:border-slate-800 overflow-hidden p-6">
                <div className="flex items-end justify-between mb-6">
                    <div>
                        <p className="text-slate-500 dark:text-slate-400 text-sm font-medium">Hourly Rate</p>
                        <div className="flex items-baseline gap-1">
                            <span className="text-4xl font-extrabold text-slate-900 dark:text-white">N{tutor?.hourly_rate}</span>
                            <span className="text-slate-500 dark:text-slate-400 font-medium">/ hr</span>
                        </div>
                    </div>
                    {/* <div className="text-right">
                        <span className="bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400 text-xs font-bold px-2 py-1 rounded">ACTIVE NOW</span>
                    </div> */}
                </div>
                <div className="space-y-4 mb-6">
                    <div>
                        <label className="block text-sm font-bold mb-1.5 text-slate-700 dark:text-slate-300">Hire for which child?</label>
                        <div className="relative">
                            <CustomSelect
                                multiple
                                options={tutor?.children.map((val) => ({
                                    title: `${val?.child?.first_name} ${val?.child?.last_name}`,
                                    value: val?.child?.id,
                                }))}
                                label="Select Children(Child)"

                            />
                        </div>
                    </div>
                    <div>
                        <label className="block text-sm font-bold mb-1.5 text-slate-700 dark:text-slate-300">Duration (in Hours)</label>
                        <div className="relative">
                            <Input
                                type={'number'}
                                className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl py-3 px-4 focus:ring-primary focus:border-primary text-sm"
                            />
                        </div>
                    </div>


                    <div>
                        <label className="block text-sm font-bold mb-1.5 text-slate-700 dark:text-slate-300">Amount to pay per Child/Ward</label>
                        <div className="relative">
                            <Input
                                disabled={true}
                                className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl py-3 px-4 focus:ring-primary focus:border-primary text-sm"
                            />
                        </div>
                    </div>
                </div>
                <Button
                    className="w-full bg-teal-600 text-white font-bold py-4 rounded-xl h-16 shadow-lg shadow-primary/20 transition-all flex items-center justify-center gap-2 mb-4"
                    text={'Send Request'}
                    Icon={SendHorizonal}

                />


            </div>
        </>
    )
}

export default BookTutor
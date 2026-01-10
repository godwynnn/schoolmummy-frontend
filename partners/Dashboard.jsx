import { CreditCard, UserPlus, UserPlus2, Wallet } from "lucide-react";
import { useEffect, useState } from "react";
import {
    Area,
    AreaChart,
    CartesianGrid,
    ResponsiveContainer,
    Tooltip,
    XAxis,
    YAxis,
} from "recharts";
import Button from "../components/Button";
import { useModalContext } from "../contexts/ModalContext";
import { submitRequest } from "../utils/submitRequest";
import AddReferral from "./components/AddReferral";

export default function Dashboard() {
  const [dashboard, setDashboard] = useState({
    summary: { total_earned: 0, current_balance: 0 },
    chart: { months: [], monthly_earnings: [] },
  });
  const [referrals, setReferrals] = useState([]);


  useEffect(() => {
    const fetchDashboard = async () => {
      const res = await submitRequest({
        url: "/partners/dashboard",
        method: "GET",
      });
      if (res.success) setDashboard(res);
    };

    const fetchReferrals = async () => {
      const res = await submitRequest({
        url: "/partners/referrals",
        method: "GET",
      });
      if (res.status == 'success') {
        
        console.log(res)
        setReferrals(res.results)}
    };

    fetchDashboard();
    fetchReferrals();
  }, []);

  console.log(referrals)
  // Prepare chart data
  const chartData = dashboard.chart.months.map((month, idx) => ({
    month,
    earnings: dashboard.chart.monthly_earnings[idx] || 0,
  }));

  const { setModalStatus } = useModalContext();

  return (
    <div className=" space-y-8">
      <div className="flex flex-wrap gap-2 justify-between">
        <p className="text-2xl font-semibold">Overview</p>
        <Button
          onClick={() =>
            setModalStatus(() => ({
              isOpen: true,
              content: <AddReferral />,
              title: "Add Referral",
            }))
          }
          Icon={UserPlus2}
          text={"Add referral"}
        />
      </div>
      {/* KPI Section */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Wallet Balance */}
        <div className="bg-white dark:bg-[#0d1c1c] p-6 rounded-xl border border-[#cee8e8] dark:border-[#1a3a3a] shadow-sm flex flex-col justify-between">
          <div className="flex justify-between items-start mb-4">
            <div className="flex flex-col gap-1">
              <p className="text-[#499c9c] text-sm font-medium">
                Wallet Balance
              </p>
              <h3 className="text-3xl font-extrabold">
                ${dashboard.summary.current_balance.toLocaleString()}
              </h3>
            </div>
            <div className="bg-primary/20 p-2 rounded-lg text-[#0d1c1c] dark:text-primary">
              <Wallet size={24} />
            </div>
          </div>
        </div>

        {/* Total People Activated */}
        <div className="bg-white dark:bg-[#0d1c1c] p-6 rounded-xl border border-[#cee8e8] dark:border-[#1a3a3a] shadow-sm flex flex-col justify-between">
          <div className="flex justify-between items-start mb-4">
            <div className="flex flex-col gap-1">
              <p className="text-[#499c9c] text-sm font-medium">
                Total People Activated
              </p>
              <h3 className="text-3xl font-extrabold">{referrals?.length}</h3>
            </div>
            <div className="bg-[#e7f4f4] dark:bg-[#1a3a3a] p-2 rounded-lg text-[#499c9c]">
              <UserPlus size={24} />
            </div>
          </div>
        </div>

        {/* Total Amount Earned */}
        <div className="bg-white dark:bg-[#0d1c1c] p-6 rounded-xl border border-[#cee8e8] dark:border-[#1a3a3a] shadow-sm flex flex-col justify-between">
          <div className="flex justify-between items-start mb-4">
            <div className="flex flex-col gap-1">
              <p className="text-[#499c9c] text-sm font-medium">
                Total Amount Earned
              </p>
              <h3 className="text-3xl font-extrabold">
                ${dashboard.summary.total_earned.toLocaleString()}
              </h3>
            </div>
            <div className="bg-[#e7f4f4] dark:bg-[#1a3a3a] p-2 rounded-lg text-[#499c9c]">
              <CreditCard size={24} />
            </div>
          </div>
        </div>
      </div>

      {/* Earnings Trend Chart */}
      <div className="bg-white dark:bg-[#0d1c1c] rounded-xl border border-[#cee8e8] dark:border-[#1a3a3a] shadow-sm overflow-hidden p-6">
        <h2 className="text-lg font-bold mb-2">Earnings Trend</h2>
        <p className="text-[#499c9c] text-sm mb-4">
          Monthly performance since joining
        </p>
        <ResponsiveContainer width="100%" height={300}>
          <AreaChart
            data={chartData}
            margin={{ top: 10, right: 30, left: 0, bottom: 0 }}
          >
            <defs>
              <linearGradient id="colorEarnings" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#0df2f2" stopOpacity={0.3} />
                <stop offset="100%" stopColor="#0df2f2" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid stroke="#cee8e8" strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip formatter={(value) => `$${value.toLocaleString()}`} />
            <Area
              type="monotone"
              dataKey="earnings"
              stroke="#0df2f2"
              fill="url(#colorEarnings)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Recent Referrals Table */}
      <div className="bg-white dark:bg-[#0d1c1c] rounded-xl border border-[#cee8e8] dark:border-[#1a3a3a] shadow-sm overflow-hidden">
        <div className="p-6 border-b border-[#cee8e8] dark:border-[#1a3a3a]">
          <h2 className="text-lg font-bold">Recent Referrals</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-background-light dark:bg-background-dark border-b border-[#cee8e8] dark:border-[#1a3a3a]">
              <tr>
                <th className="px-6 py-4 text-xs font-bold text-[#499c9c] uppercase">
                  Referral
                </th>
                <th className="px-6 py-4 text-xs font-bold text-[#499c9c] uppercase">
                  Subscription Start
                </th>
                <th className="px-6 py-4 text-xs font-bold text-[#499c9c] uppercase">
                  Status
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#cee8e8] dark:divide-[#1a3a3a]">
              {referrals.map((r) => (
                <tr key={r.referred_email}>
                  <td className="px-6 py-4 text-sm font-medium">
                    {r.referred_email}
                  </td>
                  <td className="px-6 py-4 text-sm text-[#499c9c]">
                    {r.subscription_start}
                  </td>
                  <td className="px-6 py-4">
                    <span
                      className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${
                        r.active
                          ? "bg-[#e7f4f4] text-[#0d1c1c]"
                          : "bg-yellow-100 text-yellow-800"
                      }`}
                    >
                      {r.active ? "Activated" : "Pending"}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

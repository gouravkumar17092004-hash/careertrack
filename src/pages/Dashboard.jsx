
import {
  BriefcaseBusiness,
  CalendarDays,
  Trophy,
  XCircle,
  Plus
} from 'lucide-react'

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend
} from 'recharts'

import { Link } from 'react-router-dom'
import { useJobs, STATUSES } from '../context/JobContext'
import StatCard from '../components/StatCard.jsx'

const colors = [
  '#6366f1',
  '#3b82f6',
  '#f59e0b',
  '#22c55e',
  '#ef4444'
]

export default function Dashboard() {
  const { jobs } = useJobs()

  const count = status =>
    jobs.filter(job => job.status === status).length

  const statusData = STATUSES.map((status, index) => ({
    name: status,
    value: count(status),
    color: colors[index]
  }))

  const activity = Array.from({ length: 7 }, (_, index) => {
    const date = new Date()
    date.setDate(date.getDate() - (6 - index))

    const dateString = date.toLocaleDateString('en-CA')

    return {
      day: date.toLocaleDateString('en-US', {
        weekday: 'short'
      }),
      applications: jobs.filter(
        job => job.appliedDate === dateString
      ).length
    }
  })

  const recentJobs = [...jobs]
    .sort((a, b) =>
      b.createdAt.localeCompare(a.createdAt)
    )
    .slice(0, 5)

  return (
    <div className="p-5 md:p-8 space-y-8">

      <div className="flex flex-wrap justify-between items-center gap-4">

        <div>
          <h1 className="text-3xl font-bold">
            Welcome back, Gourav!
          </h1>

          <p className="text-slate-500 mt-2">
            Track your applications and career progress.
          </p>
        </div>

        <Link
          to="/applications"
          className="flex items-center gap-2 bg-indigo-600 text-white px-5 py-3 rounded-xl hover:bg-indigo-700"
        >
          <Plus size={20} />
          Manage Applications
        </Link>

      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">

        <StatCard
          title="Total Applications"
          value={jobs.length}
          icon={BriefcaseBusiness}
          color="bg-indigo-100 text-indigo-600"
          description="All tracked applications"
        />

        <StatCard
          title="Interviews"
          value={count('Interview')}
          icon={CalendarDays}
          color="bg-amber-100 text-amber-600"
          description="Interview stage"
        />

        <StatCard
          title="Offers Received"
          value={count('Offer')}
          icon={Trophy}
          color="bg-green-100 text-green-600"
          description="Successful applications"
        />

        <StatCard
          title="Rejected"
          value={count('Rejected')}
          icon={XCircle}
          color="bg-red-100 text-red-600"
          description="Closed applications"
        />

      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">

        <div className="bg-white p-6 rounded-2xl border border-slate-200 min-w-0">

          <h2 className="text-lg font-bold mb-6">
            Application Activity — Last 7 Days
          </h2>

          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={activity}>
              <CartesianGrid
                strokeDasharray="3 3"
                vertical={false}
              />
              <XAxis dataKey="day" />
              <YAxis allowDecimals={false} />
              <Tooltip />
              <Bar
                dataKey="applications"
                fill="#6366f1"
                radius={[6, 6, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>

        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-200 min-w-0">

          <h2 className="text-lg font-bold mb-6">
            Application Status
          </h2>

          {jobs.length === 0 ? (

            <div className="h-[280px] flex items-center justify-center text-slate-400">
              Add applications to view analytics.
            </div>

          ) : (

            <ResponsiveContainer width="100%" height={280}>
              <PieChart>
                <Pie
                  data={statusData.filter(item => item.value > 0)}
                  dataKey="value"
                  nameKey="name"
                  innerRadius={60}
                  outerRadius={95}
                  paddingAngle={3}
                >
                  {statusData
                    .filter(item => item.value > 0)
                    .map(item => (
                      <Cell
                        key={item.name}
                        fill={item.color}
                      />
                    ))}
                </Pie>

                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>

          )}

        </div>

      </div>

      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">

        <div className="p-6 flex justify-between items-center">
          <h2 className="text-lg font-bold">
            Recent Applications
          </h2>

          <Link
            to="/applications"
            className="text-indigo-600 text-sm font-medium"
          >
            View All
          </Link>
        </div>

        {recentJobs.length === 0 ? (

          <p className="p-10 text-center text-slate-500">
            No applications added yet.
          </p>

        ) : (

          <div className="overflow-x-auto">

            <table className="w-full text-left text-sm">

              <thead className="bg-slate-50 text-slate-500">
                <tr>
                  <th className="p-4">Company</th>
                  <th className="p-4">Position</th>
                  <th className="p-4">Location</th>
                  <th className="p-4">Status</th>
                </tr>
              </thead>

              <tbody>

                {recentJobs.map(job => (
                  <tr
                    key={job.id}
                    className="border-t border-slate-100"
                  >
                    <td className="p-4 font-semibold">
                      {job.company}
                    </td>

                    <td className="p-4">{job.role}</td>
                    <td className="p-4">{job.location || '—'}</td>

                    <td className="p-4">
                      <span className="bg-indigo-50 text-indigo-700 px-3 py-1 rounded-full text-xs">
                        {job.status}
                      </span>
                    </td>
                  </tr>
                ))}

              </tbody>

            </table>

          </div>

        )}

      </div>

    </div>
  )
}

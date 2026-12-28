
import { useJobs, STATUSES } from '../context/JobContext'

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

import {
  Target,
  TrendingUp,
  Trophy,
  BriefcaseBusiness
} from 'lucide-react'

import StatCard from '../components/StatCard.jsx'

const COLORS = [
  '#6366f1',
  '#3b82f6',
  '#f59e0b',
  '#22c55e',
  '#ef4444'
]

export default function Analytics() {
  const { jobs } = useJobs()

  const total = jobs.length

  const offers = jobs.filter(
    job => job.status === 'Offer'
  ).length

  const progressed = jobs.filter(job =>
    ['Shortlisted', 'Interview', 'Offer'].includes(job.status)
  ).length

  const percentage = value =>
    total ? ((value / total) * 100).toFixed(1) : '0'

  const statusData = STATUSES.map((status, index) => ({
    name: status,
    value: jobs.filter(job => job.status === status).length,
    color: COLORS[index]
  }))

  const companyCounts = jobs.reduce((result, job) => {
    result[job.company] = (result[job.company] || 0) + 1
    return result
  }, Object.create(null))

  const companyData = Object.entries(companyCounts)
    .map(([company, applications]) => ({
      company,
      applications
    }))
    .sort((a, b) => b.applications - a.applications)
    .slice(0, 8)

  const monthlyData = Array.from({ length: 6 }, (_, index) => {
    const date = new Date()
    date.setDate(1)
    date.setMonth(date.getMonth() - (5 - index))

    const monthKey =
      `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`

    return {
      month: date.toLocaleDateString('en-US', {
        month: 'short'
      }),
      applications: jobs.filter(job =>
        job.appliedDate?.startsWith(monthKey)
      ).length
    }
  })

  return (
    <div className="p-5 md:p-8 space-y-8">

      <div>
        <h1 className="text-3xl font-bold">
          Analytics
        </h1>
        <p className="text-slate-500 mt-2">
          Understand your job search performance.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">

        <StatCard
          title="Total Applications"
          value={total}
          icon={BriefcaseBusiness}
          color="bg-indigo-100 text-indigo-600"
          description="Applications recorded"
        />

        <StatCard
          title="Active Progress Rate"
          value={`${percentage(progressed)}%`}
          icon={TrendingUp}
          color="bg-blue-100 text-blue-600"
          description="Shortlisted, interview or offer"
        />

        <StatCard
          title="Offer Rate"
          value={`${percentage(offers)}%`}
          icon={Target}
          color="bg-green-100 text-green-600"
          description="Offers / total applications"
        />

        <StatCard
          title="Total Offers"
          value={offers}
          icon={Trophy}
          color="bg-amber-100 text-amber-600"
          description="Applications at offer stage"
        />

      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">

        <div className="bg-white p-6 rounded-2xl border border-slate-200 min-w-0">

          <h2 className="font-bold text-lg mb-6">
            Monthly Application Trend
          </h2>

          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={monthlyData}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="month" />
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

          <h2 className="font-bold text-lg mb-6">
            Status Distribution
          </h2>

          {total === 0 ? (
            <p className="h-[300px] flex items-center justify-center text-slate-400">
              No application data available.
            </p>
          ) : (
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={statusData.filter(item => item.value > 0)}
                  dataKey="value"
                  nameKey="name"
                  innerRadius={60}
                  outerRadius={100}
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

      <div className="bg-white p-6 rounded-2xl border border-slate-200">

        <h2 className="font-bold text-lg mb-6">
          Applications by Company
        </h2>

        {companyData.length === 0 ? (
          <p className="text-slate-400 py-10 text-center">
            Add applications to view company statistics.
          </p>
        ) : (
          <ResponsiveContainer width="100%" height={320}>
            <BarChart data={companyData}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="company" />
              <YAxis allowDecimals={false} />
              <Tooltip />
              <Bar
                dataKey="applications"
                fill="#14b8a6"
                radius={[6, 6, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        )}

      </div>

    </div>
  )
}

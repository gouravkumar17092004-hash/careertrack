
import {
  CalendarDays,
  Clock,
  MapPin,
  Pencil
} from 'lucide-react'

import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useJobs } from '../context/JobContext'
import JobForm from '../components/JobForm'

export default function Interviews() {
  const { jobs, updateJob } = useJobs()

  const [editingJob, setEditingJob] = useState(null)

  const interviews = jobs
    .filter(job =>
      job.interviewDate &&
      job.status !== 'Rejected' &&
      job.status !== 'Offer'
    )
    .sort((a, b) =>
      a.interviewDate.localeCompare(b.interviewDate)
    )

  const upcoming = interviews.filter(
    job => new Date(job.interviewDate) >= new Date()
  )

  const past = interviews.filter(
    job => new Date(job.interviewDate) < new Date()
  )

  const renderCard = job => {
    const date = new Date(job.interviewDate)

    return (
      <div
        key={job.id}
        className="bg-white rounded-2xl border border-slate-200 p-6"
      >

        <div className="flex justify-between items-start">

          <div className="bg-indigo-100 text-indigo-600 p-3 rounded-xl">
            <CalendarDays size={25} />
          </div>

          <button
            onClick={() => setEditingJob(job)}
            aria-label={`Edit ${job.company} interview`}
            className="p-2 text-indigo-600 hover:bg-indigo-50 rounded-lg"
          >
            <Pencil size={18} />
          </button>

        </div>

        <h3 className="text-xl font-bold mt-4">
          {job.company}
        </h3>

        <p className="text-slate-500 mt-1">
          {job.role}
        </p>

        <div className="space-y-3 mt-5 text-sm">

          <div className="flex items-center gap-2">
            <CalendarDays size={17} className="text-indigo-500" />

            {date.toLocaleDateString('en-IN', {
              day: 'numeric',
              month: 'long',
              year: 'numeric'
            })}
          </div>

          <div className="flex items-center gap-2">
            <Clock size={17} className="text-indigo-500" />

            {date.toLocaleTimeString('en-IN', {
              hour: '2-digit',
              minute: '2-digit'
            })}
          </div>

          <div className="flex items-center gap-2">
            <MapPin size={17} className="text-indigo-500" />

            {job.location || 'Location not specified'}
          </div>

        </div>

        {job.notes && (
          <p className="mt-4 p-3 bg-slate-50 rounded-lg text-sm text-slate-500 whitespace-pre-wrap">
            {job.notes}
          </p>
        )}

      </div>
    )
  }

  return (
    <div className="p-5 md:p-8 space-y-8">

      <div>
        <h1 className="text-3xl font-bold">
          Interviews
        </h1>

        <p className="text-slate-500 mt-2">
          Manage your interview schedules and preparation.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">

        {[
          ['Total Scheduled', interviews.length],
          ['Upcoming Interviews', upcoming.length],
          ['Past Interview Dates', past.length]
        ].map(([label, value]) => (

          <div
            key={label}
            className="bg-white rounded-2xl border border-slate-200 p-6"
          >
            <p className="text-slate-500 text-sm">
              {label}
            </p>

            <h2 className="text-3xl font-bold text-indigo-600 mt-3">
              {value}
            </h2>
          </div>

        ))}

      </div>

      <section>

        <h2 className="text-xl font-bold mb-5">
          Upcoming Interviews
        </h2>

        {upcoming.length === 0 ? (

          <div className="bg-white border border-slate-200 rounded-2xl text-center p-12">

            <CalendarDays
              size={45}
              className="mx-auto text-slate-300 mb-4"
            />

            <p className="text-slate-500">
              No upcoming interviews scheduled.
            </p>

            <Link
              to="/applications"
              className="inline-block mt-5 bg-indigo-600 text-white px-5 py-3 rounded-xl"
            >
              Manage Applications
            </Link>

          </div>

        ) : (

          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-5">
            {upcoming.map(renderCard)}
          </div>

        )}

      </section>

      <section>

        <h2 className="text-xl font-bold mb-5">
          Past Interview Dates
        </h2>

        {past.length === 0 ? (
          <p className="text-slate-500">
            No past interview dates.
          </p>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-5">
            {past.map(renderCard)}
          </div>
        )}

      </section>

      {editingJob && (
        <JobForm
          job={editingJob}
          onClose={() => setEditingJob(null)}
          onSave={data => {
            updateJob(editingJob.id, data)
            setEditingJob(null)
          }}
        />
      )}

    </div>
  )
}

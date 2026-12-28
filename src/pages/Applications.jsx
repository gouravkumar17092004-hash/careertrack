
import { useState } from 'react'

import {
  Plus,
  Search,
  Pencil,
  Trash2,
  BriefcaseBusiness
} from 'lucide-react'

import {
  useJobs,
  STATUSES
} from '../context/JobContext'

import JobForm from '../components/JobForm'

const statusColors = {
  Applied: 'bg-indigo-100 text-indigo-700',
  Shortlisted: 'bg-blue-100 text-blue-700',
  Interview: 'bg-amber-100 text-amber-700',
  Offer: 'bg-green-100 text-green-700',
  Rejected: 'bg-red-100 text-red-700'
}

export default function Applications() {
  const {
    jobs,
    addJob,
    updateJob,
    deleteJob,
    updateStatus
  } = useJobs()

  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState('All')
  const [sort, setSort] = useState('Newest')
  const [showForm, setShowForm] = useState(false)
  const [editingJob, setEditingJob] = useState(null)

  const filteredJobs = jobs
    .filter(job => {
      const searchText = search.toLowerCase()

      const matchesSearch = [
        job.company,
        job.role,
        job.location
      ].some(value =>
        (value || '').toLowerCase().includes(searchText)
      )

      const matchesStatus =
        filter === 'All' || job.status === filter

      return matchesSearch && matchesStatus
    })
    .sort((a, b) => {
      if (sort === 'Company') {
        return a.company.localeCompare(b.company)
      }

      if (sort === 'Oldest') {
        return a.appliedDate.localeCompare(b.appliedDate)
      }

      return b.appliedDate.localeCompare(a.appliedDate)
    })

  const openAddForm = () => {
    setEditingJob(null)
    setShowForm(true)
  }

  const openEditForm = (job) => {
    setEditingJob(job)
    setShowForm(true)
  }

  const handleSave = (data) => {
    if (editingJob) {
      updateJob(editingJob.id, data)
    } else {
      addJob(data)
    }

    setShowForm(false)
    setEditingJob(null)
  }

  const handleDelete = (job) => {
    if (
      window.confirm(
        `Delete your application to ${job.company}?`
      )
    ) {
      deleteJob(job.id)
    }
  }

  return (
    <div className="p-5 md:p-8 space-y-6">

      <div className="flex flex-wrap items-center justify-between gap-4">

        <div>
          <h1 className="text-3xl font-bold">
            Applications
          </h1>

          <p className="text-slate-500 mt-2">
            Manage and track your job applications.
          </p>
        </div>

        <button
          onClick={openAddForm}
          className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-3 rounded-xl"
        >
          <Plus size={20} />
          Add Application
        </button>

      </div>

      <div className="bg-white p-4 rounded-2xl border border-slate-200 flex flex-wrap gap-4">

        <div className="flex items-center gap-2 border border-slate-300 rounded-xl px-3 flex-1 min-w-[200px]">

          <Search size={20} className="text-slate-400" />

          <input
            aria-label="Search applications"
            placeholder="Search company, role or location..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="w-full py-3 outline-none"
          />

        </div>

        <select
          aria-label="Filter by status"
          value={filter}
          onChange={e => setFilter(e.target.value)}
          className="border border-slate-300 rounded-xl px-4 py-3"
        >
          <option value="All">All Statuses</option>

          {STATUSES.map(status => (
            <option key={status}>
              {status}
            </option>
          ))}
        </select>

        <select
          aria-label="Sort applications"
          value={sort}
          onChange={e => setSort(e.target.value)}
          className="border border-slate-300 rounded-xl px-4 py-3"
        >
          <option>Newest</option>
          <option>Oldest</option>
          <option>Company</option>
        </select>

      </div>

      <p className="text-sm text-slate-500">
        Showing {filteredJobs.length} of {jobs.length} applications
      </p>

      <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden">

        {filteredJobs.length === 0 ? (

          <div className="text-center py-20 px-5">

            <BriefcaseBusiness
              size={50}
              className="mx-auto text-slate-300 mb-4"
            />

            <h2 className="text-xl font-semibold">
              No applications found
            </h2>

            <p className="text-slate-500 mt-2">
              Add an application or change your filters.
            </p>

            <button
              onClick={openAddForm}
              className="mt-5 bg-indigo-600 text-white px-5 py-3 rounded-xl"
            >
              Add Application
            </button>

          </div>

        ) : (

          <div className="overflow-x-auto">

            <table className="w-full text-left text-sm">

              <thead className="bg-slate-50 text-slate-500">
                <tr>
                  {[
                    'Company',
                    'Position',
                    'Location',
                    'Salary',
                    'Date',
                    'Status',
                    'Actions'
                  ].map(title => (
                    <th key={title} className="p-4">
                      {title}
                    </th>
                  ))}
                </tr>
              </thead>

              <tbody>

                {filteredJobs.map(job => (

                  <tr
                    key={job.id}
                    className="border-t border-slate-100 hover:bg-slate-50"
                  >

                    <td className="p-4 font-semibold">
                      {job.company}
                    </td>

                    <td className="p-4">{job.role}</td>
                    <td className="p-4">{job.location || '—'}</td>
                    <td className="p-4">{job.salary || '—'}</td>
                    <td className="p-4 whitespace-nowrap">{job.appliedDate}</td>

                    <td className="p-4">

                      <select
                        aria-label={`Status for ${job.company}`}
                        value={job.status}
                        onChange={e =>
                          updateStatus(job.id, e.target.value)
                        }
                        className={`px-3 py-2 rounded-lg text-xs font-medium ${statusColors[job.status]}`}
                      >
                        {STATUSES.map(status => (
                          <option key={status}>
                            {status}
                          </option>
                        ))}
                      </select>

                    </td>

                    <td className="p-4">

                      <div className="flex gap-2">

                        <button
                          onClick={() => openEditForm(job)}
                          aria-label={`Edit ${job.company}`}
                          className="p-2 bg-indigo-50 text-indigo-600 rounded-lg"
                        >
                          <Pencil size={17} />
                        </button>

                        <button
                          onClick={() => handleDelete(job)}
                          aria-label={`Delete ${job.company}`}
                          className="p-2 bg-red-50 text-red-600 rounded-lg"
                        >
                          <Trash2 size={17} />
                        </button>

                      </div>

                    </td>

                  </tr>

                ))}

              </tbody>

            </table>

          </div>

        )}

      </div>

      {showForm && (
        <JobForm
          job={editingJob}
          onSave={handleSave}
          onClose={() => setShowForm(false)}
        />
      )}

    </div>
  )
}

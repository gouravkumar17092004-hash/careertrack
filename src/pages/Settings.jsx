
import {
  Moon,
  Sun,
  Download,
  Trash2,
  Database,
  Info
} from 'lucide-react'

import { useJobs } from '../context/JobContext'
import { useTheme } from '../context/ThemeContext'

export default function Settings() {
  const { jobs, clearJobs } = useJobs()
  const { theme, setTheme } = useTheme()

  const exportCSV = () => {
    const fields = [
      'company',
      'role',
      'location',
      'salary',
      'status',
      'appliedDate',
      'interviewDate',
      'notes'
    ]

    const escapeCSV = value => {
      let text = String(value ?? '')

      if (/^\s*[=+\-@\t\r]/.test(text)) {
        text = "'" + text
      }

      return `"${text.replace(/"/g, '""')}"`
    }

    const csv = [
      fields.join(','),
      ...jobs.map(job =>
        fields.map(field => escapeCSV(job[field])).join(',')
      )
    ].join('\r\n')

    const blob = new Blob(
      ['\uFEFF', csv],
      { type: 'text/csv;charset=utf-8;' }
    )

    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')

    link.href = url
    link.download = 'careertrack-applications.csv'

    document.body.appendChild(link)
    link.click()
    link.remove()

    setTimeout(() => URL.revokeObjectURL(url), 1000)
  }

  const handleClear = () => {
    if (
      window.confirm(
        'Delete all applications? This action cannot be undone.'
      )
    ) {
      clearJobs()
    }
  }

  return (
    <div className="p-5 md:p-8 space-y-6">

      <div>
        <h1 className="text-3xl font-bold">
          Settings
        </h1>

        <p className="text-slate-500 mt-2">
          Customize your CareerTrack workspace.
        </p>
      </div>

      <section className="bg-white rounded-2xl border border-slate-200 p-6">

        <h2 className="text-xl font-bold mb-2">
          Appearance
        </h2>

        <p className="text-sm text-slate-500 mb-6">
          Choose your preferred application theme.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

          <button
            onClick={() => setTheme('light')}
            aria-pressed={theme === 'light'}
            className={`p-6 border-2 rounded-xl flex items-center gap-3 ${
              theme === 'light'
                ? 'border-indigo-500'
                : 'border-slate-200'
            }`}
          >
            <Sun size={24} />
            Light Mode
          </button>

          <button
            onClick={() => setTheme('dark')}
            aria-pressed={theme === 'dark'}
            className={`p-6 border-2 rounded-xl flex items-center gap-3 ${
              theme === 'dark'
                ? 'border-indigo-500'
                : 'border-slate-200'
            }`}
          >
            <Moon size={24} />
            Dark Mode
          </button>

        </div>

      </section>

      <section className="bg-white rounded-2xl border border-slate-200 p-6 space-y-6">

        <h2 className="text-xl font-bold">
          Data Management
        </h2>

        <div className="flex items-center gap-3">

          <Database className="text-indigo-500" />

          <div>
            <p className="font-medium">
              Stored Applications
            </p>
            <p className="text-sm text-slate-500">
              {jobs.length} records saved in your browser
            </p>
          </div>

        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 pt-5">

          <div>
            <p className="font-medium">
              Export Applications
            </p>
            <p className="text-sm text-slate-500">
              Download your records as a CSV file.
            </p>
          </div>

          <button
            onClick={exportCSV}
            disabled={!jobs.length}
            className="flex items-center gap-2 bg-indigo-600 text-white px-4 py-3 rounded-xl disabled:opacity-50"
          >
            <Download size={18} />
            Export CSV
          </button>

        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 pt-5">

          <div>
            <p className="font-medium text-red-600">
              Delete All Data
            </p>
            <p className="text-sm text-slate-500">
              Permanently remove all saved applications.
            </p>
          </div>

          <button
            onClick={handleClear}
            disabled={!jobs.length}
            className="flex items-center gap-2 bg-red-600 text-white px-4 py-3 rounded-xl disabled:opacity-50"
          >
            <Trash2 size={18} />
            Clear Data
          </button>

        </div>

      </section>

      <section className="bg-white rounded-2xl border border-slate-200 p-6">

        <div className="flex items-center gap-2 mb-4">
          <Info className="text-indigo-500" />
          <h2 className="text-xl font-bold">
            About CareerTrack
          </h2>
        </div>

        <div className="space-y-2 text-sm text-slate-500">
          <p>Version: 1.0.0</p>
          <p>Developer: Gourav Kumar</p>
          <p>Project: Smart Job Application Management System</p>
          <p>Built with React, Tailwind CSS and JavaScript.</p>
          <p>Data is stored locally in your browser.</p>
        </div>

      </section>

    </div>
  )
}

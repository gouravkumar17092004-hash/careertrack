
import { useState } from 'react'
import { X } from 'lucide-react'
import { STATUSES } from '../context/JobContext'

export default function JobForm({
  job,
  onSave,
  onClose
}) {
  const [form, setForm] = useState({
    company: job?.company || '',
    role: job?.role || '',
    location: job?.location || '',
    salary: job?.salary || '',
    status: job?.status || 'Applied',
    appliedDate:
      job?.appliedDate ||
      new Date().toLocaleDateString('en-CA'),
    interviewDate: job?.interviewDate || '',
    notes: job?.notes || ''
  })

  const fields = [
    {
      name: 'company',
      label: 'Company Name',
      placeholder: 'e.g. Infosys',
      required: true
    },
    {
      name: 'role',
      label: 'Job Position',
      placeholder: 'e.g. Software Engineer',
      required: true
    },
    {
      name: 'location',
      label: 'Location',
      placeholder: 'e.g. Bengaluru'
    },
    {
      name: 'salary',
      label: 'Expected Salary',
      placeholder: 'e.g. 5 LPA'
    },
    {
      name: 'appliedDate',
      label: 'Application Date',
      type: 'date',
      required: true
    },
    {
      name: 'interviewDate',
      label: 'Interview Date',
      type: 'datetime-local'
    }
  ]

  const handleChange = (event) => {
    const { name, value } = event.target

    setForm(previous => ({
      ...previous,
      [name]: value
    }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()

    if (!form.company.trim() || !form.role.trim()) {
      return
    }

    onSave({
      ...form,
      company: form.company.trim(),
      role: form.role.trim()
    })
  }

  return (
    <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4">

      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="job-form-title"
        className="bg-white rounded-2xl shadow-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto"
      >

        <div className="flex items-center justify-between p-6 border-b border-slate-200">

          <h2
            id="job-form-title"
            className="text-xl font-bold"
          >
            {job ? 'Edit Application' : 'Add Application'}
          </h2>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close form"
            className="p-2 hover:bg-slate-100 rounded-lg"
          >
            <X size={22} />
          </button>

        </div>

        <form
          onSubmit={handleSubmit}
          className="p-6 space-y-5"
        >

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

            {fields.map(field => (
              <label
                key={field.name}
                className="block"
              >
                <span className="text-sm font-medium">
                  {field.label}
                </span>

                <input
                  name={field.name}
                  type={field.type || 'text'}
                  placeholder={field.placeholder}
                  required={field.required}
                  value={form[field.name]}
                  onChange={handleChange}
                  className="w-full mt-2 p-3 border border-slate-300 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </label>
            ))}

          </div>

          <label className="block">
            <span className="text-sm font-medium">
              Application Status
            </span>

            <select
              name="status"
              value={form.status}
              onChange={handleChange}
              className="w-full mt-2 p-3 border border-slate-300 rounded-xl"
            >
              {STATUSES.map(status => (
                <option key={status}>
                  {status}
                </option>
              ))}
            </select>
          </label>

          <label className="block">
            <span className="text-sm font-medium">
              Additional Notes
            </span>

            <textarea
              name="notes"
              rows={3}
              value={form.notes}
              onChange={handleChange}
              placeholder="Recruiter details, interview preparation..."
              className="w-full mt-2 p-3 border border-slate-300 rounded-xl"
            />
          </label>

          <div className="flex justify-end gap-3">

            <button
              type="button"
              onClick={onClose}
              className="px-5 py-3 border border-slate-300 rounded-xl"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="px-5 py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl"
            >
              {job ? 'Save Changes' : 'Add Application'}
            </button>

          </div>

        </form>

      </div>

    </div>
  )
}

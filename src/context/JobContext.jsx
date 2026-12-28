
import {
  createContext,
  useContext,
  useState,
  useEffect
} from 'react'

const JobContext = createContext(null)

export const STATUSES = [
  'Applied',
  'Shortlisted',
  'Interview',
  'Offer',
  'Rejected'
]

export function JobProvider({ children }) {
  const [jobs, setJobs] = useState(() => {
    try {
      const savedJobs = localStorage.getItem('careertrack-jobs')
      const parsed = savedJobs ? JSON.parse(savedJobs) : []
      return Array.isArray(parsed) ? parsed : []
    } catch {
      return []
    }
  })

  useEffect(() => {
    localStorage.setItem(
      'careertrack-jobs',
      JSON.stringify(jobs)
    )
  }, [jobs])

  const addJob = (job) => {
    setJobs(previous => [
      {
        ...job,
        id: crypto.randomUUID(),
        createdAt: new Date().toISOString()
      },
      ...previous
    ])
  }

  const updateJob = (id, updatedData) => {
    setJobs(previous =>
      previous.map(job =>
        job.id === id
          ? { ...job, ...updatedData }
          : job
      )
    )
  }

  const deleteJob = (id) => {
    setJobs(previous =>
      previous.filter(job => job.id !== id)
    )
  }

  const updateStatus = (id, status) => {
    updateJob(id, { status })
  }

  const clearJobs = () => {
    setJobs([])
  }

  return (
    <JobContext.Provider
      value={{
        jobs,
        addJob,
        updateJob,
        deleteJob,
        updateStatus,
        clearJobs
      }}
    >
      {children}
    </JobContext.Provider>
  )
}

export function useJobs() {
  const context = useContext(JobContext)

  if (!context) {
    throw new Error(
      'useJobs must be used inside JobProvider'
    )
  }

  return context
}

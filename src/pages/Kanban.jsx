
import {
  DndContext,
  useDraggable,
  useDroppable,
  PointerSensor,
  KeyboardSensor,
  useSensor,
  useSensors
} from '@dnd-kit/core'

import { GripVertical, MapPin } from 'lucide-react'
import { useJobs, STATUSES } from '../context/JobContext'

const columnColors = {
  Applied: 'bg-indigo-500',
  Shortlisted: 'bg-blue-500',
  Interview: 'bg-amber-500',
  Offer: 'bg-green-500',
  Rejected: 'bg-red-500'
}

function JobCard({ job }) {
  const { updateStatus } = useJobs()

  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    isDragging
  } = useDraggable({
    id: job.id
  })

  const style = transform
    ? {
        transform: `translate3d(${transform.x}px, ${transform.y}px, 0)`,
        zIndex: 50,
        position: 'relative'
      }
    : undefined

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`bg-white p-4 rounded-xl border border-slate-200 shadow-sm ${
        isDragging ? 'opacity-70' : ''
      }`}
    >

      <div className="flex justify-between items-start gap-2">

        <h3 className="font-bold text-slate-800">
          {job.company}
        </h3>

        <button
          {...listeners}
          {...attributes}
          aria-label={`Drag ${job.company}`}
          className="text-slate-400 cursor-grab touch-none"
        >
          <GripVertical size={20} />
        </button>

      </div>

      <p className="text-sm text-slate-500 mt-2">
        {job.role}
      </p>

      <div className="flex items-center gap-1 text-xs text-slate-400 mt-3">
        <MapPin size={14} />
        {job.location || 'Not specified'}
      </div>

      <p className="text-sm text-indigo-600 font-medium mt-3">
        {job.salary || 'Salary not specified'}
      </p>

      <p className="text-xs text-slate-400 mt-3">
        Applied: {job.appliedDate}
      </p>

      <select
        aria-label={`Move ${job.company} to another status`}
        value={job.status}
        onChange={e =>
          updateStatus(job.id, e.target.value)
        }
        className="w-full mt-3 text-xs border border-slate-200 rounded-lg p-2"
      >
        {STATUSES.map(status => (
          <option key={status}>{status}</option>
        ))}
      </select>

    </div>
  )
}

function Column({ status, jobs }) {
  const { setNodeRef, isOver } = useDroppable({
    id: status
  })

  return (
    <div
      ref={setNodeRef}
      className={`min-w-[240px] flex-1 rounded-2xl p-4 border transition-colors ${
        isOver
          ? 'bg-indigo-100 border-indigo-400'
          : 'bg-slate-100 border-slate-200'
      }`}
    >

      <div className="flex items-center gap-2 mb-5">

        <div
          className={`w-3 h-3 rounded-full ${columnColors[status]}`}
        />

        <h2 className="font-semibold">
          {status}
        </h2>

        <span className="ml-auto bg-white px-2 py-1 rounded-lg text-xs">
          {jobs.length}
        </span>

      </div>

      <div className="space-y-3 min-h-[300px]">

        {jobs.map(job => (
          <JobCard key={job.id} job={job} />
        ))}

        {jobs.length === 0 && (
          <div className="border-2 border-dashed border-slate-300 rounded-xl p-6 text-center text-sm text-slate-400">
            Drop applications here
          </div>
        )}

      </div>

    </div>
  )
}

export default function Kanban() {
  const { jobs, updateStatus } = useJobs()

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 5
      }
    }),
    useSensor(KeyboardSensor)
  )

  const handleDragEnd = ({ active, over }) => {
    if (over && STATUSES.includes(over.id)) {
      updateStatus(active.id, over.id)
    }
  }

  return (
    <div className="p-5 md:p-8">

      <h1 className="text-3xl font-bold">
        Kanban Board
      </h1>

      <p className="text-slate-500 mt-2 mb-8">
        Drag applications between stages to update their status.
      </p>

      <DndContext
        sensors={sensors}
        onDragEnd={handleDragEnd}
      >

        <div className="flex gap-4 overflow-x-auto pb-6">

          {STATUSES.map(status => (
            <Column
              key={status}
              status={status}
              jobs={jobs.filter(job => job.status === status)}
            />
          ))}

        </div>

      </DndContext>

    </div>
  )
}

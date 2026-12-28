
export default function StatCard({
  title,
  value,
  color = 'bg-indigo-100 text-indigo-600',
  description
}) {
  const icons = {
    'Total Applications': 'M3 7h18v14H3z M8 7V3h8v4',
    'Interviews': 'M3 5h18v16H3z M3 10h18 M8 3v4 M16 3v4',
    'Offers Received': 'M5 12l4 4L19 6',
    'Rejected': 'M6 6l12 12 M18 6L6 18',
    'Total Offers': 'M5 12l4 4L19 6',
    'Offer Rate': 'M3 17l6-6 4 4 8-10',
    'Active Progress Rate': 'M3 17l6-6 4 4 8-10'
  }

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">

      <div className="flex items-center justify-between gap-3">

        <p className="text-sm font-medium text-slate-500">
          {title}
        </p>

        <div className={`p-3 rounded-xl ${color}`}>

          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d={icons[title] || 'M3 12h18 M12 3v18'} />
          </svg>

        </div>

      </div>

      <h2 className="text-3xl font-bold mt-4">
        {value}
      </h2>

      <p className="text-sm text-slate-400 mt-2">
        {description}
      </p>

    </div>
  )
}

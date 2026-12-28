
import { BriefcaseBusiness } from 'lucide-react'

export default function Navbar() {
  return (
    <header className="bg-white border-b border-slate-200 px-5 md:px-8 py-4 flex items-center justify-between">

      <div className="flex items-center gap-3">

        <div className="bg-indigo-100 text-indigo-600 p-2 rounded-lg">
          <BriefcaseBusiness size={22} />
        </div>

        <div>
          <h2 className="font-semibold text-lg">
            My Workspace
          </h2>

          <p className="text-xs text-slate-500">
            Manage your career journey
          </p>
        </div>

      </div>

      <div className="flex items-center gap-3">

        <div className="hidden sm:block text-right">
          <p className="text-sm font-semibold">
            Gourav Kumar
          </p>

          <p className="text-xs text-slate-500">
            Job Seeker
          </p>
        </div>

        <div className="w-10 h-10 rounded-full bg-indigo-600 text-white flex items-center justify-center font-bold">
          G
        </div>

      </div>

    </header>
  )
}

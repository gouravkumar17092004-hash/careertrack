
import {
  LayoutDashboard,
  BriefcaseBusiness,
  Kanban,
  CalendarDays,
  ChartNoAxesCombined,
  Settings
} from 'lucide-react'

import { NavLink } from 'react-router-dom'

const menuItems = [
  { name: 'Dashboard', path: '/', icon: LayoutDashboard },
  { name: 'Applications', path: '/applications', icon: BriefcaseBusiness },
  { name: 'Kanban Board', path: '/kanban', icon: Kanban },
  { name: 'Interviews', path: '/interviews', icon: CalendarDays },
  { name: 'Analytics', path: '/analytics', icon: ChartNoAxesCombined },
  { name: 'Settings', path: '/settings', icon: Settings },
]

export default function Sidebar() {
  return (
    <aside className="w-full md:w-64 bg-slate-950 text-white md:min-h-screen flex flex-col shrink-0">

      <div className="p-6 flex items-center gap-3">
        <div className="bg-indigo-600 p-2 rounded-xl">
          <BriefcaseBusiness size={25} />
        </div>

        <div>
          <h1 className="text-xl font-bold">
            Career<span className="text-indigo-400">Track</span>
          </h1>
          <p className="text-xs text-slate-400">
            Career Management
          </p>
        </div>
      </div>

      <div className="px-4 mt-6">
        <p className="text-xs text-slate-500 font-semibold px-3 mb-4">
          WORKSPACE
        </p>

        <nav className="space-y-2">
          {menuItems.map(({ name, path, icon: Icon }) => (
            <NavLink
              key={path}
              to={path}
              end={path === '/'}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3 rounded-xl transition-colors ${
                  isActive
                    ? 'bg-indigo-600 text-white'
                    : 'text-slate-400 hover:bg-slate-800 hover:text-white'
                }`
              }
            >
              <Icon size={20} />
              <span className="text-sm font-medium">
                {name}
              </span>
            </NavLink>
          ))}
        </nav>
      </div>

      <div className="mt-auto p-5 border-t border-slate-800">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-indigo-600 flex items-center justify-center font-bold">
            G
          </div>
          <div>
            <p className="text-sm font-semibold">
              Gourav Kumar
            </p>
            <p className="text-xs text-slate-400">
              Job Seeker
            </p>
          </div>
        </div>
      </div>

    </aside>
  )
}

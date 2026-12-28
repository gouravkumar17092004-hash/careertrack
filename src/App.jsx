
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate
} from 'react-router-dom'

import Sidebar from './components/Sidebar'
import Navbar from './components/Navbar'

import Dashboard from './pages/Dashboard'
import Applications from './pages/Applications'
import Kanban from './pages/Kanban'
import Interviews from './pages/Interviews'
import Analytics from './pages/Analytics'
import Settings from './pages/Settings'

import { JobProvider } from './context/JobContext'
import { ThemeProvider } from './context/ThemeContext'

function App() {
  return (
    <ThemeProvider>

      <JobProvider>

        <BrowserRouter>

          <div className="flex flex-col md:flex-row min-h-screen bg-slate-50">

            <Sidebar />

            <main className="flex-1 min-w-0">

              <Navbar />

              <Routes>

                <Route
                  path="/"
                  element={<Dashboard />}
                />

                <Route
                  path="/applications"
                  element={<Applications />}
                />

                <Route
                  path="/kanban"
                  element={<Kanban />}
                />

                <Route
                  path="/interviews"
                  element={<Interviews />}
                />

                <Route
                  path="/analytics"
                  element={<Analytics />}
                />

                <Route
                  path="/settings"
                  element={<Settings />}
                />

                <Route
                  path="*"
                  element={<Navigate to="/" replace />}
                />

              </Routes>

            </main>

          </div>

        </BrowserRouter>

      </JobProvider>

    </ThemeProvider>
  )
}

export default App

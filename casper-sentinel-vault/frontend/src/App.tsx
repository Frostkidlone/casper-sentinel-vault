import Sidebar from './components/Sidebar'
import Topbar from './components/Topbar'
import Dashboard from './pages/Dashboard'

export default function App() {
  return (
    <div className="flex h-screen">
      <Sidebar />
      <div className="flex-1">
        <Topbar />
        <main className="p-6">
          <Dashboard />
        </main>
      </div>
    </div>
  )
}

import { Bell, Search, User } from "lucide-react"

export default function Topbar() {
  return (
    <header className="h-16 bg-white border-b flex items-center justify-between px-6">
      {/* Left */}
      <div className="flex items-center gap-3">
        <h1 className="text-lg font-semibold text-gray-800">
          Email Campaigns
        </h1>
        <span className="text-xs px-2 py-1 rounded-full bg-green-100 text-green-700">
          Online
        </span>
      </div>

      {/* Right */}
      <div className="flex items-center gap-4">
        {/* Search */}
        <div className="relative hidden md:block text-black">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-gray-800" />
          <input
            type="text"
            placeholder="Search... "
            className="pl-9 pr-3 py-2 text-sm border rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500"
          />
        </div>

        {/* Notification */}
        <button className="p-2 rounded-lg hover:bg-gray-100">
          <Bell className="h-5 w-5 text-gray-600" />
        </button>

        {/* User */}
        <div className="flex items-center gap-2 cursor-pointer hover:bg-gray-100 px-3 py-2 rounded-lg">
          <User className="h-5 w-5 text-gray-600" />
          <span className="text-sm font-medium text-black">Ajay</span>
        </div>
      </div>
    </header>
  )
}

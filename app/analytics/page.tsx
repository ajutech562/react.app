export default function Analytics() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold text-gray-800">Analytics</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white border rounded-xl p-5">
          <p className="text-sm text-gray-500">Open Rate</p>
          <p className="text-2xl font-semibold text-green-600">60%</p>
        </div>

        <div className="bg-white border rounded-xl p-5">
          <p className="text-sm text-gray-500">Click Rate</p>
          <p className="text-2xl font-semibold text-blue-600">12%</p>
        </div>

        <div className="bg-white border rounded-xl p-5">
          <p className="text-sm text-gray-500">Bounce Rate</p>
          <p className="text-2xl font-semibold text-red-600">3%</p>
        </div>
      </div>

      <div className="bg-white border rounded-xl p-6 text-gray-500">
        Charts & advanced analytics will appear here.
      </div>
    </div>
  )
}

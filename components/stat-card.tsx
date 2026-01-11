interface StatCardProps {
  title: string
  value: string
  subtitle: string
  progress: number
  color: "blue" | "purple" | "green" | "yellow" | "emerald" | "red"
  change: string
}

const colorMap = {
  blue: "bg-blue-100 text-blue-600",
  purple: "bg-purple-100 text-purple-600",
  green: "bg-green-100 text-green-600",
  yellow: "bg-yellow-100 text-yellow-600",
  emerald: "bg-emerald-100 text-emerald-600",
  red: "bg-red-100 text-red-600",
}

const barMap = {
  blue: "bg-blue-600",
  purple: "bg-purple-600",
  green: "bg-green-600",
  yellow: "bg-yellow-500",
  emerald: "bg-emerald-600",
  red: "bg-red-600",
}

export default function StatCard({
  title,
  value,
  subtitle,
  progress,
  color,
  change,
}: StatCardProps) {
  return (
    <div className={`rounded-2xl p-6 shadow-sm ${colorMap[color]} bg-opacity-30`}>
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-slate-600">{title}</p>
        <span
          className={`text-sm font-semibold ${
            change.startsWith("-") ? "text-red-600" : "text-emerald-600"
          }`}
        >
          {change}
        </span>
      </div>

      <p className="mt-3 text-3xl font-semibold text-slate-900">{value}</p>
      <p className="mt-1 text-sm text-slate-500">{subtitle}</p>

      <div className="mt-4 h-2 w-full rounded-full bg-white/60">
        <div
          className={`h-2 rounded-full ${barMap[color]}`}
          style={{ width: `${progress}%` }}
        />
      </div>

      <p className="mt-2 text-xs text-slate-500">{progress}% of target</p>
    </div>
  )
}

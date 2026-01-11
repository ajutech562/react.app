import AnimateOnScroll from "@/components/animate-on-scroll"
import StatCard from "../components/stat-card"

export default function Dashboard() {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-slate-900">
            Dashboard Overview
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Welcome back, ravi! 👋{" "}
            <span className="ml-2 inline-flex items-center gap-1 text-emerald-600">
              ● All systems operational
            </span>
          </p>
        </div>

        <div className="flex items-center gap-6 rounded-xl bg-slate-100 px-6 py-3">
          <div className="text-center">
            <p className="text-lg font-semibold text-slate-900">47</p>
            <p className="text-xs text-slate-500">Campaigns</p>
          </div>
          <div className="h-8 w-px bg-slate-300" />
          <div className="text-center">
            <p className="text-lg font-semibold text-slate-900">12.8K</p>
            <p className="text-xs text-slate-500">Subscribers</p>
          </div>
          <div className="h-8 w-px bg-slate-300" />
          <div className="text-center">
            <p className="text-lg font-semibold text-emerald-600">28.4%</p>
            <p className="text-xs text-slate-500">Open Rate</p>
          </div>
        </div>
      </div>

      {/* Section Title */}
      <div>
        <h2 className="text-xl font-semibold text-slate-900">
          Performance Overview
        </h2>
        <p className="text-sm text-slate-500">
          Track your email marketing metrics in real-time
        </p>
      </div>

      {/* Cards */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        <StatCard
          title="Total Campaigns"
          value="47"
          subtitle="Active & completed"
          progress={85}
          color="blue"
          change="+12"
        />

        <StatCard
          title="Active Subscribers"
          value="12,847"
          subtitle="Engaged users"
          progress={92}
          color="purple"
          change="+234"
        />

        <StatCard
          title="Avg Open Rate"
          value="28.4%"
          subtitle="Last 30 days"
          progress={78}
          color="green"
          change="+2.1%"
        />

        <StatCard
          title="Avg Click Rate"
          value="4.7%"
          subtitle="Engagement metric"
          progress={65}
          color="yellow"
          change="-0.3%"
        />

        <StatCard
          title="Revenue Generated"
          value="$24,847"
          subtitle="From campaigns"
          progress={88}
          color="emerald"
          change="+$1,247"
        />

        <StatCard
          title="Bounce Rate"
          value="2.3%"
          subtitle="Quality metric"
          progress={40}
          color="red"
          change="-0.5%"
        />
      </div>
    </div>
  )
}

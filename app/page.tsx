import StatCard from "@/components/stat-card"


export default function Dashboard() {
return (
<div className="space-y-6">
<h1 className="text-2xl font-semibold">Dashboard</h1>


<div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
<StatCard title="Total Contacts" value={74} subtitle="Valid contacts" />
<StatCard title="This Month" value="+55" subtitle="New additions" />
<StatCard title="Avg. Quality" value="40%" subtitle="Data quality score" />
<StatCard title="Open Rate" value="0%" />
<StatCard title="Click Rate" value="0%" />
</div>
</div>
)
}
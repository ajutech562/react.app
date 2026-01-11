type CampaignStatus = "completed" | "draft" | "active"

interface CampaignCardProps {
  name: string
  recipients: number
  openRate: number
  status: CampaignStatus
}

export default function CampaignCard({
  name,
  recipients,
  openRate,
  status,
}: CampaignCardProps) {
  const statusColor =
    status === "completed"
      ? "bg-green-100 text-green-700"
      : status === "draft"
      ? "bg-yellow-100 text-yellow-700"
      : "bg-blue-100 text-blue-700"

  return (
    <div className="rounded-xl bg-white p-5 shadow-sm transition hover:shadow-md">
      <div className="flex items-center justify-between">
        <h3 className="font-semibold text-black">{name}</h3>
        <span className={`rounded-full px-3 py-1 text-xs ${statusColor}`}>
          {status}
        </span>
      </div>

      <div className="mt-4 space-y-1 text-sm text-gray-600">
        <p>{recipients} Recipients</p>
        <p>{openRate}% Open Rate</p>
      </div>
    </div>
  )
}

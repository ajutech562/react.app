import CampaignCard from "@/components/campaign-card"

export default function Campaigns() {
  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
      <CampaignCard
        name="Product Launch"
        recipients={55}
        openRate={60}
        status="completed"
      />

      <CampaignCard
        name="Newsletter"
        recipients={24}
        openRate={0}
        status="draft"
      />

      <CampaignCard
        name="Follow Up"
        recipients={18}
        openRate={20}
        status="completed"
      />
    </div>
  )
}

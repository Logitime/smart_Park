import { DollarSign, Users, CreditCard, Activity } from "lucide-react"
import { RevenueCard } from "@/components/dashboard/revenue-card"
import { OccupancyChart } from "@/components/dashboard/occupancy-chart"
import { GateControl } from "@/components/dashboard/gate-control"
import { OccupancyPrediction } from "@/components/dashboard/occupancy-prediction"
import { RecentTransactions } from "@/components/dashboard/recent-transactions"

export default function DashboardPage() {
  return (
    <div className="grid flex-1 items-start gap-4 md:gap-8">
      <div className="grid gap-4 md:grid-cols-2 md:gap-8 lg:grid-cols-4">
        <RevenueCard 
          title="إجمالي الإيرادات"
          amount="1,250,345 ريال"
          description="+20.1% عن الشهر الماضي"
          Icon={DollarSign}
        />
        <RevenueCard 
          title="المشتركون النشطون"
          amount="+235"
          description="+180.1% عن الشهر الماضي"
          Icon={Users}
        />
        <RevenueCard 
          title="المبيعات اليومية"
          amount="+12,234 ريال"
          description="+19% عن الأمس"
          Icon={CreditCard}
        />
        <RevenueCard 
          title="الإشغال الحالي"
          amount="72%"
          description="430 مركبة متوقفة"
          Icon={Activity}
        />
      </div>
      <div className="grid gap-4 md:gap-8 lg:grid-cols-2 xl:grid-cols-3">
        <div className="xl:col-span-2">
            <OccupancyChart />
        </div>
        <div className="grid auto-rows-max items-start gap-4 lg:gap-8">
          <GateControl />
          <RecentTransactions />
        </div>
      </div>
      <div className="grid gap-4 md:gap-8">
        <OccupancyPrediction />
      </div>
    </div>
  )
}

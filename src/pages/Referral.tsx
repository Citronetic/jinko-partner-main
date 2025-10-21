
import { useState } from "react";
import Sidebar from "@/components/Sidebar";
import Dashboard from "@/components/Dashboard";
import AIBotsFilters from "@/components/AIBotsFilters";
import AITrafficTrendChart from "@/components/AITrafficTrendChart";
import ConversionRateChart from "@/components/ConversionRateChart";
import AverageOrderValueChart from "@/components/AverageOrderValueChart";

const Referral = () => {
  const [selectedDateRange, setSelectedDateRange] = useState("Last 7d");

  const referralMetrics = [
    { title: "Referrals from AI Search", value: "2,847", change: "+18.7%", changeType: "positive" as const, icon: "users" as const },
    { title: "Referral Share on Organic Traffic", value: "23.8%", change: "+3.1%", changeType: "positive" as const, icon: "percentage" as const },
    { title: "Conversion Rate", value: "4.2%", change: "+0.8%", changeType: "positive" as const, icon: "trending-up" as const },
    { title: "Average Order Value", value: "€127", change: "+12.3%", changeType: "positive" as const, icon: "euro" as const }
  ];

  const customContent = (
    <div className="space-y-6">
      <AITrafficTrendChart />
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ConversionRateChart />
        <AverageOrderValueChart />
      </div>
    </div>
  );

  return (
    <div className="flex h-screen text-white" style={{ backgroundColor: '#080808' }}>
      <Sidebar />
      <main className="flex-1 overflow-auto">
        <Dashboard 
          selectedDateRange={selectedDateRange}
          setSelectedDateRange={setSelectedDateRange}
          title="Referral"
          metrics={referralMetrics}
          customContent={customContent}
          showDefaultCharts={false}
          filtersComponent={
            <AIBotsFilters 
              selectedDateRange={selectedDateRange}
              setSelectedDateRange={setSelectedDateRange}
            />
          }
        />
      </main>
    </div>
  );
};

export default Referral;

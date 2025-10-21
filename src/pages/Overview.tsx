import { useState } from "react";
import Sidebar from "@/components/Sidebar";
import Dashboard from "@/components/Dashboard";
import DateRangeSelector from "@/components/DateRangeSelector";
import RevenueChart from "@/components/RevenueChart";
import ChannelRevenueChart from "@/components/ChannelRevenueChart";
import AgentsTrafficChart from "@/components/AgentsTrafficChart";
import AgentsTrafficPieChart from "@/components/AgentsTrafficPieChart";

const Overview = () => {
  const [selectedDateRange, setSelectedDateRange] = useState("Last 7d");

  const overallMetrics = [
    { title: "Total Revenue", value: "€45,231", change: "+20.1%", changeType: "positive" as const, icon: "euro" as const },
    { title: "Active Users", value: "2,350", change: "+180.1%", changeType: "positive" as const, icon: "users" as const },
    { title: "Conversion Rate", value: "12.5%", change: "+19%", changeType: "positive" as const, icon: "percentage" as const },
    { title: "Average Order Value", value: "€220", change: "+8.5%", changeType: "positive" as const, icon: "euro" as const }
  ];

  const filtersComponent = (
    <div className="flex flex-col sm:flex-row gap-4 mb-6">
      <div className="flex flex-col space-y-2">
        <label className="text-sm font-medium text-gray-300">Date Range</label>
        <DateRangeSelector 
          selectedRange={selectedDateRange} 
          onRangeChange={setSelectedDateRange} 
        />
      </div>
    </div>
  );

  const customContent = (
    <div className="space-y-6">
      {/* Revenue Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <RevenueChart />
        <ChannelRevenueChart />
      </div>
      
      {/* Agents Traffic Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <AgentsTrafficChart />
        <AgentsTrafficPieChart />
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
          title="Overview"
          metrics={overallMetrics}
          customContent={customContent}
          showDefaultCharts={false}
          filtersComponent={filtersComponent}
        />
      </main>
    </div>
  );
};

export default Overview;

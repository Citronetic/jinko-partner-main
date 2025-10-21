
import { useState } from "react";
import Sidebar from "@/components/Sidebar";
import Dashboard from "@/components/Dashboard";
import AIBotsFilters from "@/components/AIBotsFilters";
import AIBotsTrafficChart from "@/components/AIBotsTrafficChart";
import AIBotsVisitedPagesTable from "@/components/AIBotsVisitedPagesTable";

const AIBots = () => {
  const [selectedDateRange, setSelectedDateRange] = useState("Last 7d");

  const aiBotsMetrics = [
    { title: "Traffic from AI bots", value: "199847", change: "+18.5%", changeType: "positive" as const, icon: "activity" as const },
    { title: "Number of pages indexed", value: "3,245", change: "+7.2%", changeType: "positive" as const, icon: "eye" as const }
  ];

  const customContent = (
    <div className="space-y-6">
      <AIBotsTrafficChart />
      <AIBotsVisitedPagesTable />
    </div>
  );

  return (
    <div className="flex h-screen text-white" style={{ backgroundColor: '#080808' }}>
      <Sidebar />
      <main className="flex-1 overflow-auto">
        <Dashboard
          selectedDateRange={selectedDateRange}
          setSelectedDateRange={setSelectedDateRange}
          title="AI Bots"
          metrics={aiBotsMetrics}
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

export default AIBots;

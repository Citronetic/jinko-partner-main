
import { useState } from "react";
import Sidebar from "@/components/Sidebar";
import Dashboard from "@/components/Dashboard";
import DateRangeSelector from "@/components/DateRangeSelector";
import UsageFunnelChart from "@/components/UsageFunnelChart";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const Usage = () => {
  const [selectedDateRange, setSelectedDateRange] = useState("Last 7d");
  const [selectedModel, setSelectedModel] = useState("");

  const aiModels = [
    { value: "chatgpt", label: "ChatGPT" },
    { value: "gemini", label: "Gemini" },
    { value: "perplexity", label: "Perplexity" },
    { value: "claude", label: "Claude" },
    { value: "copilot", label: "Copilot" }
  ];

  const usageMetrics = [
    { title: "Number of calls", value: "12,847", change: "+15.3%", changeType: "positive" as const, icon: "activity" as const },
    { title: "Number of Search", value: "8,421", change: "+22.1%", changeType: "positive" as const, icon: "eye" as const },
    { title: "Number of booking", value: "1,256", change: "+18.7%", changeType: "positive" as const, icon: "trending-up" as const },
    { title: "Number of agents", value: "4", change: "+0%", changeType: "positive" as const, icon: "users" as const }
  ];

  const filtersComponent = (
    <div className="flex flex-col sm:flex-row gap-4 mb-6">
      {/* AI Channel Filter */}
      <div className="flex flex-col space-y-2">
        <label className="text-sm font-medium text-gray-300">AI Channel</label>
        <Select value={selectedModel} onValueChange={setSelectedModel}>
          <SelectTrigger className="w-[200px] bg-gray-800 border-gray-700 text-white">
            <SelectValue placeholder="Select channel..." />
          </SelectTrigger>
          <SelectContent className="bg-gray-800 border-gray-700">
            <SelectItem value="all" className="text-white hover:bg-gray-700">All Channels</SelectItem>
            {aiModels.map((model) => (
              <SelectItem 
                key={model.value} 
                value={model.value}
                className="text-white hover:bg-gray-700"
              >
                {model.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Date Range Selector */}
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
      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <UsageFunnelChart />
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
          title="Usage"
          metrics={usageMetrics}
          customContent={customContent}
          showDefaultCharts={false}
          filtersComponent={filtersComponent}
        />
      </main>
    </div>
  );
};

export default Usage;

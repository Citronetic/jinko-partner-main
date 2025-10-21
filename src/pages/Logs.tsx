
import { useState } from "react";
import Sidebar from "@/components/Sidebar";
import Dashboard from "@/components/Dashboard";
import DateRangeSelector from "@/components/DateRangeSelector";
import ToolCallsChart from "@/components/ToolCallsChart";
import LatencyChart from "@/components/LatencyChart";
import ErrorRateByToolsChart from "@/components/ErrorRateByToolsChart";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const Logs = () => {
  const [selectedDateRange, setSelectedDateRange] = useState("Last 7d");
  const [selectedModel, setSelectedModel] = useState("");

  const aiModels = [
    { value: "chatgpt", label: "ChatGPT" },
    { value: "gemini", label: "Gemini" },
    { value: "perplexity", label: "Perplexity" },
    { value: "claude", label: "Claude" },
    { value: "copilot", label: "Copilot" }
  ];

  const logsMetrics = [
    { title: "Number of tool calls", value: "8,456", change: "+12.5%", changeType: "positive" as const, icon: "activity" as const },
    { title: "Error rate", value: "2.8%", change: "+0.3%", changeType: "negative" as const, icon: "trending-down" as const },
    { title: "Average latency", value: "245ms", change: "-8.2%", changeType: "positive" as const, icon: "trending-up" as const },
    { title: "P90 latency", value: "680ms", change: "-5.1%", changeType: "positive" as const, icon: "eye" as const }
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

  const customChartsContent = (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ToolCallsChart selectedDateRange={selectedDateRange} />
        <LatencyChart selectedDateRange={selectedDateRange} />
      </div>
      <div className="grid grid-cols-1 gap-6">
        <ErrorRateByToolsChart selectedDateRange={selectedDateRange} />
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
          title="Logs"
          metrics={logsMetrics}
          showDefaultCharts={false}
          filtersComponent={filtersComponent}
          customContent={customChartsContent}
        />
      </main>
    </div>
  );
};

export default Logs;

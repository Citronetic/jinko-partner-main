
import { useState } from "react";
import Sidebar from "@/components/Sidebar";
import IntentTypesTable from "@/components/IntentTypesTable";
import DateRangeSelector from "@/components/DateRangeSelector";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const Intents = () => {
  const [selectedDateRange, setSelectedDateRange] = useState("Last 7d");
  const [selectedModel, setSelectedModel] = useState("");

  const aiModels = [
    { value: "chatgpt", label: "ChatGPT" },
    { value: "gemini", label: "Gemini" },
    { value: "perplexity", label: "Perplexity" },
    { value: "claude", label: "Claude" },
    { value: "copilot", label: "Copilot" }
  ];

  return (
    <div className="flex h-screen text-white" style={{ backgroundColor: '#080808' }}>
      <Sidebar />
      <main className="flex-1 overflow-auto">
        <div className="p-6">
          <div className="mb-6">
            <h1 className="text-3xl font-bold text-white">Intents</h1>
            <p className="text-gray-400 mt-2">Analyze user intentions and behavior patterns</p>
          </div>

          {/* Filters */}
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

          <div className="grid grid-cols-1 gap-6">
            <IntentTypesTable />
          </div>
        </div>
      </main>
    </div>
  );
};

export default Intents;

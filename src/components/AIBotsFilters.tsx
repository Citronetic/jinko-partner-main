
import { useState } from "react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import DateRangeSelector from "./DateRangeSelector";

interface AIBotsFiltersProps {
  selectedDateRange: string;
  setSelectedDateRange: (range: string) => void;
}

const AIBotsFilters = ({ selectedDateRange, setSelectedDateRange }: AIBotsFiltersProps) => {
  const [selectedModel, setSelectedModel] = useState("");

  const aiModels = [
    { value: "chatgpt", label: "ChatGPT" },
    { value: "gemini", label: "Gemini" },
    { value: "perplexity", label: "Perplexity" },
    { value: "claude", label: "Claude" },
    { value: "copilot", label: "Copilot" }
  ];

  return (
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
};

export default AIBotsFilters;

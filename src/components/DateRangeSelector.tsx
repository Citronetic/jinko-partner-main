
import { ChevronDown, Calendar } from "lucide-react";
import { useState } from "react";

interface DateRangeSelectorProps {
  selectedRange: string;
  onRangeChange: (range: string) => void;
}

const DateRangeSelector = ({ selectedRange, onRangeChange }: DateRangeSelectorProps) => {
  const [isOpen, setIsOpen] = useState(false);

  const dateRanges = [
    "Last 1d",
    "Last 7d",
    "Last 30d",
    // "Custom date range"
  ];

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex h-10 w-full items-center justify-between rounded-md border border-gray-700 bg-gray-800 px-3 py-2 text-sm text-white hover:bg-gray-700 transition-colors"
      >
        <div className="flex items-center space-x-2">
          <Calendar className="w-4 h-4" />
          <span>{selectedRange}</span>
        </div>
        <ChevronDown className="w-4 h-4 opacity-50" />
      </button>

      {isOpen && (
        <div className="absolute left-0 top-full mt-2 w-48 bg-gray-800 border border-gray-700 rounded-lg shadow-lg z-50">
          {dateRanges.map((range) => (
            <button
              key={range}
              onClick={() => {
                onRangeChange(range);
                setIsOpen(false);
              }}
              className={`w-full text-left px-4 py-2 text-sm hover:bg-gray-700 transition-colors first:rounded-t-lg last:rounded-b-lg ${
                selectedRange === range ? "bg-gray-700 text-white" : "text-gray-300"
              }`}
            >
              {range}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default DateRangeSelector;

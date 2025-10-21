
import { useState } from "react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const hourlyData = [
  { time: "00:00", total: 120, search: 45, quote: 35, book: 25, pay: 15 },
  { time: "04:00", total: 85, search: 32, quote: 25, book: 18, pay: 10 },
  { time: "08:00", total: 245, search: 95, quote: 70, book: 50, pay: 30 },
  { time: "12:00", total: 380, search: 150, quote: 110, book: 80, pay: 40 },
  { time: "16:00", total: 420, search: 165, quote: 125, book: 90, pay: 40 },
  { time: "20:00", total: 320, search: 125, quote: 95, book: 70, pay: 30 },
];

const dailyData = [
  { time: "Mon", total: 2850, search: 1100, quote: 825, book: 550, pay: 375 },
  { time: "Tue", total: 3200, search: 1250, quote: 950, book: 650, pay: 350 },
  { time: "Wed", total: 2950, search: 1150, quote: 875, book: 600, pay: 325 },
  { time: "Thu", total: 3400, search: 1300, quote: 1020, book: 720, pay: 360 },
  { time: "Fri", total: 3800, search: 1450, quote: 1140, book: 800, pay: 410 },
  { time: "Sat", total: 2100, search: 800, quote: 630, book: 420, pay: 250 },
  { time: "Sun", total: 1800, search: 680, quote: 540, book: 360, pay: 220 },
];

const monthlyData = [
  { time: "D1", total: 2850, search: 1100, quote: 825, book: 550, pay: 375 },
  { time: "D2", total: 3200, search: 1250, quote: 950, book: 650, pay: 350 },
  { time: "D3", total: 2950, search: 1150, quote: 875, book: 600, pay: 325 },
  { time: "D4", total: 3400, search: 1300, quote: 1020, book: 720, pay: 360 },
  { time: "D5", total: 3800, search: 1450, quote: 1140, book: 800, pay: 410 },
  { time: "D6", total: 2100, search: 800, quote: 630, book: 420, pay: 250 },
  { time: "D7", total: 1800, search: 680, quote: 540, book: 360, pay: 220 },
  { time: "D8", total: 3100, search: 1200, quote: 900, book: 600, pay: 400 },
  { time: "D9", total: 2800, search: 1080, quote: 810, book: 540, pay: 370 },
  { time: "D10", total: 3500, search: 1350, quote: 1050, book: 700, pay: 400 },
  { time: "D11", total: 3200, search: 1250, quote: 950, book: 650, pay: 350 },
  { time: "D12", total: 2900, search: 1120, quote: 840, book: 560, pay: 380 },
  { time: "D13", total: 3600, search: 1400, quote: 1080, book: 720, pay: 400 },
  { time: "D14", total: 3300, search: 1280, quote: 990, book: 660, pay: 370 },
  { time: "D15", total: 2700, search: 1040, quote: 780, book: 520, pay: 360 },
  { time: "D16", total: 3400, search: 1320, quote: 1020, book: 680, pay: 380 },
  { time: "D17", total: 3100, search: 1200, quote: 930, book: 620, pay: 350 },
  { time: "D18", total: 2950, search: 1140, quote: 885, book: 590, pay: 335 },
  { time: "D19", total: 3250, search: 1260, quote: 975, book: 650, pay: 365 },
  { time: "D20", total: 3450, search: 1340, quote: 1035, book: 690, pay: 385 },
  { time: "D21", total: 3000, search: 1160, quote: 900, book: 600, pay: 340 },
  { time: "D22", total: 2800, search: 1080, quote: 840, book: 560, pay: 320 },
  { time: "D23", total: 3350, search: 1300, quote: 1005, book: 670, pay: 375 },
  { time: "D24", total: 3150, search: 1220, quote: 945, book: 630, pay: 355 },
  { time: "D25", total: 2900, search: 1120, quote: 870, book: 580, pay: 330 },
  { time: "D26", total: 3250, search: 1260, quote: 975, book: 650, pay: 365 },
  { time: "D27", total: 3400, search: 1320, quote: 1020, book: 680, pay: 380 },
  { time: "D28", total: 3050, search: 1180, quote: 915, book: 610, pay: 345 },
  { time: "D29", total: 2850, search: 1100, quote: 855, book: 570, pay: 325 },
  { time: "D30", total: 3200, search: 1240, quote: 960, book: 640, pay: 360 },
];

interface ToolCallsChartProps {
  selectedDateRange: string;
}

const ToolCallsChart = ({ selectedDateRange }: ToolCallsChartProps) => {
  const [viewMode, setViewMode] = useState("overall");

  const tools = [
    { value: "search", label: "Search", color: "#10b981" },
    { value: "quote", label: "Quote", color: "#f59e0b" },
    { value: "book", label: "Book", color: "#ef4444" },
    { value: "pay", label: "Pay", color: "#3b82f6" },
  ];

  const getData = () => {
    if (selectedDateRange === "Last 1d") return hourlyData;
    if (selectedDateRange === "Last 30d") return monthlyData;
    return dailyData; // Default for "Last 7d"
  };

  const data = getData();

  return (
    <div className="bg-gray-900 border border-gray-800 rounded-lg p-6">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-lg font-semibold text-white">Tool Calls Over Time</h3>
        <Select value={viewMode} onValueChange={setViewMode}>
          <SelectTrigger className="w-[180px] bg-gray-800 border-gray-700 text-white">
            <SelectValue placeholder="View mode..." />
          </SelectTrigger>
          <SelectContent className="bg-gray-800 border-gray-700">
            <SelectItem value="overall" className="text-white hover:bg-gray-700">
              Overall
            </SelectItem>
            <SelectItem value="breakdown" className="text-white hover:bg-gray-700">
              Breakdown by tools
            </SelectItem>
          </SelectContent>
        </Select>
      </div>
      
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
            <XAxis dataKey="time" stroke="#9ca3af" />
            <YAxis stroke="#9ca3af" />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: '#1f2937', 
                border: '1px solid #374151',
                borderRadius: '8px',
                color: '#fff'
              }} 
            />
            {viewMode === "overall" ? (
              <Line 
                type="monotone" 
                dataKey="total" 
                stroke="#8b5cf6" 
                strokeWidth={2}
                dot={{ fill: "#8b5cf6", strokeWidth: 2, r: 4 }}
              />
            ) : (
              tools.map((tool) => (
                <Line 
                  key={tool.value}
                  type="monotone" 
                  dataKey={tool.value} 
                  stroke={tool.color} 
                  strokeWidth={2}
                  dot={{ fill: tool.color, strokeWidth: 2, r: 4 }}
                />
              ))
            )}
            {viewMode === "breakdown" && (
              <Legend 
                wrapperStyle={{ paddingTop: '20px' }}
                iconType="line"
                formatter={(value) => <span style={{ color: '#fff' }}>{value.charAt(0).toUpperCase() + value.slice(1)}</span>}
              />
            )}
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default ToolCallsChart;

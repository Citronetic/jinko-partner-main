
import { useState } from "react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const hourlyData = [
  { time: "00:00", total: 180, search: 150, quote: 200, book: 170, pay: 210 },
  { time: "04:00", total: 165, search: 140, quote: 185, book: 155, pay: 190 },
  { time: "08:00", total: 220, search: 200, quote: 245, book: 210, pay: 235 },
  { time: "12:00", total: 285, search: 270, quote: 310, book: 275, pay: 290 },
  { time: "16:00", total: 245, search: 230, quote: 265, book: 240, pay: 255 },
  { time: "20:00", total: 195, search: 180, quote: 215, book: 185, pay: 205 },
];

const dailyData = [
  { time: "Mon", total: 195, search: 180, quote: 215, book: 185, pay: 205 },
  { time: "Tue", total: 210, search: 195, quote: 230, book: 200, pay: 220 },
  { time: "Wed", total: 185, search: 170, quote: 205, book: 175, pay: 195 },
  { time: "Thu", total: 225, search: 210, quote: 245, book: 215, pay: 235 },
  { time: "Fri", total: 240, search: 225, quote: 260, book: 230, pay: 250 },
  { time: "Sat", total: 175, search: 160, quote: 195, book: 165, pay: 185 },
  { time: "Sun", total: 165, search: 150, quote: 185, book: 155, pay: 175 },
];

const monthlyData = [
  { time: "D1", total: 195, search: 180, quote: 215, book: 185, pay: 205 },
  { time: "D2", total: 210, search: 195, quote: 230, book: 200, pay: 220 },
  { time: "D3", total: 185, search: 170, quote: 205, book: 175, pay: 195 },
  { time: "D4", total: 225, search: 210, quote: 245, book: 215, pay: 235 },
  { time: "D5", total: 240, search: 225, quote: 260, book: 230, pay: 250 },
  { time: "D6", total: 175, search: 160, quote: 195, book: 165, pay: 185 },
  { time: "D7", total: 165, search: 150, quote: 185, book: 155, pay: 175 },
  { time: "D8", total: 200, search: 185, quote: 220, book: 190, pay: 210 },
  { time: "D9", total: 180, search: 165, quote: 200, book: 170, pay: 190 },
  { time: "D10", total: 230, search: 215, quote: 250, book: 220, pay: 240 },
  { time: "D11", total: 205, search: 190, quote: 225, book: 195, pay: 215 },
  { time: "D12", total: 190, search: 175, quote: 210, book: 180, pay: 200 },
  { time: "D13", total: 235, search: 220, quote: 255, book: 225, pay: 245 },
  { time: "D14", total: 215, search: 200, quote: 235, book: 205, pay: 225 },
  { time: "D15", total: 170, search: 155, quote: 190, book: 160, pay: 180 },
  { time: "D16", total: 220, search: 205, quote: 240, book: 210, pay: 230 },
  { time: "D17", total: 200, search: 185, quote: 220, book: 190, pay: 210 },
  { time: "D18", total: 195, search: 180, quote: 215, book: 185, pay: 205 },
  { time: "D19", total: 210, search: 195, quote: 230, book: 200, pay: 220 },
  { time: "D20", total: 225, search: 210, quote: 245, book: 215, pay: 235 },
  { time: "D21", total: 185, search: 170, quote: 205, book: 175, pay: 195 },
  { time: "D22", total: 175, search: 160, quote: 195, book: 165, pay: 185 },
  { time: "D23", total: 215, search: 200, quote: 235, book: 205, pay: 225 },
  { time: "D24", total: 205, search: 190, quote: 225, book: 195, pay: 215 },
  { time: "D25", total: 180, search: 165, quote: 200, book: 170, pay: 190 },
  { time: "D26", total: 210, search: 195, quote: 230, book: 200, pay: 220 },
  { time: "D27", total: 220, search: 205, quote: 240, book: 210, pay: 230 },
  { time: "D28", total: 190, search: 175, quote: 210, book: 180, pay: 200 },
  { time: "D29", total: 185, search: 170, quote: 205, book: 175, pay: 195 },
  { time: "D30", total: 200, search: 185, quote: 220, book: 190, pay: 210 },
];

interface LatencyChartProps {
  selectedDateRange: string;
}

const LatencyChart = ({ selectedDateRange }: LatencyChartProps) => {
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
        <h3 className="text-lg font-semibold text-white">Average Latency Over Time</h3>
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
              formatter={(value) => [`${value}ms`, 'Latency']}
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

export default LatencyChart;

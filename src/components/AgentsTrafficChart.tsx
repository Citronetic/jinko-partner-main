
import { useState } from "react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, ResponsiveContainer, Tooltip } from "recharts";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const AgentsTrafficChart = () => {
  const [viewMode, setViewMode] = useState("overall");

  const overallData = [
    { name: "Mon", calls: 1200 },
    { name: "Tue", calls: 950 },
    { name: "Wed", calls: 1400 },
    { name: "Thu", calls: 1250 },
    { name: "Fri", calls: 1800 },
    { name: "Sat", calls: 1650 },
    { name: "Sun", calls: 2100 },
  ];

  const breakdownData = [
    { name: "Mon", ChatGPT: 540, Perplexity: 450, Gemini: 210 },
    { name: "Tue", ChatGPT: 428, Perplexity: 380, Gemini: 142 },
    { name: "Wed", ChatGPT: 630, Perplexity: 560, Gemini: 210 },
    { name: "Thu", ChatGPT: 563, Perplexity: 500, Gemini: 187 },
    { name: "Fri", ChatGPT: 810, Perplexity: 720, Gemini: 270 },
    { name: "Sat", ChatGPT: 743, Perplexity: 660, Gemini: 247 },
    { name: "Sun", ChatGPT: 945, Perplexity: 840, Gemini: 315 },
  ];

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-gray-800 border border-gray-700 rounded-lg p-3 shadow-lg">
          <p className="text-white font-medium mb-2">{label}</p>
          {payload.map((entry: any, index: number) => (
            <p key={index} className="text-sm" style={{ color: entry.color }}>
              {entry.dataKey}: {entry.value.toLocaleString()} calls
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="bg-gray-900 border border-gray-800 rounded-lg p-6">
      <div className="flex justify-between items-start mb-6">
        <div>
          <h3 className="text-xl font-semibold text-white mb-2">Agents Traffic</h3>
          <p className="text-gray-400 text-sm">Daily MCP calls for the selected period</p>
        </div>
        <Select value={viewMode} onValueChange={setViewMode}>
          <SelectTrigger className="w-48 bg-gray-800 border-gray-700 text-white">
            <SelectValue />
          </SelectTrigger>
          <SelectContent className="bg-gray-800 border-gray-700">
            <SelectItem value="overall" className="text-white hover:bg-gray-700 pl-8">
              Overall
            </SelectItem>
            <SelectItem value="breakdown" className="text-white hover:bg-gray-700 pl-8">
              Breakdown by channel
            </SelectItem>
          </SelectContent>
        </Select>
      </div>
      
      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={viewMode === "overall" ? overallData : breakdownData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
            <XAxis 
              dataKey="name" 
              stroke="#9CA3AF"
              fontSize={12}
              axisLine={false}
              tickLine={false}
            />
            <YAxis 
              stroke="#9CA3AF"
              fontSize={12}
              tickFormatter={(value) => `${value.toLocaleString()}`}
              axisLine={false}
              tickLine={false}
            />
            <Tooltip content={<CustomTooltip />} />
            
            {viewMode === "overall" ? (
              <Line 
                type="monotone" 
                dataKey="calls" 
                stroke="#10B981" 
                strokeWidth={2}
                dot={false}
                activeDot={{ r: 6, stroke: "#10B981", fill: "#10B981", strokeWidth: 2 }}
              />
            ) : (
              <>
                <Line 
                  type="monotone" 
                  dataKey="ChatGPT" 
                  stroke="#10B981" 
                  strokeWidth={2}
                  dot={false}
                  activeDot={{ r: 6, stroke: "#10B981", fill: "#10B981", strokeWidth: 2 }}
                />
                <Line 
                  type="monotone" 
                  dataKey="Perplexity" 
                  stroke="#3B82F6" 
                  strokeWidth={2}
                  dot={false}
                  activeDot={{ r: 6, stroke: "#3B82F6", fill: "#3B82F6", strokeWidth: 2 }}
                />
                <Line 
                  type="monotone" 
                  dataKey="Gemini" 
                  stroke="#F59E0B" 
                  strokeWidth={2}
                  dot={false}
                  activeDot={{ r: 6, stroke: "#F59E0B", fill: "#F59E0B", strokeWidth: 2 }}
                />
              </>
            )}
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default AgentsTrafficChart;

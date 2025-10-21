
import { useState } from "react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, ResponsiveContainer, Tooltip, Legend } from "recharts";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const AITrafficTrendChart = () => {
  const [viewType, setViewType] = useState("overall");

  const overallData = [
    { name: "Mon", traffic: 2100 },
    { name: "Tue", traffic: 1850 },
    { name: "Wed", traffic: 2400 },
    { name: "Thu", traffic: 2200 },
    { name: "Fri", traffic: 2800 },
    { name: "Sat", traffic: 2650 },
    { name: "Sun", traffic: 3100 }
  ];

  const channelBreakdownData = [
    { name: "Mon", "chatgpt": 800, "gemini": 650, "perplexity": 400, "claude": 250 },
    { name: "Tue", "chatgpt": 720, "gemini": 580, "perplexity": 350, "claude": 200 },
    { name: "Wed", "chatgpt": 950, "gemini": 750, "perplexity": 450, "claude": 250 },
    { name: "Thu", "chatgpt": 850, "gemini": 700, "perplexity": 400, "claude": 250 },
    { name: "Fri", "chatgpt": 1100, "gemini": 900, "perplexity": 500, "claude": 300 },
    { name: "Sat", "chatgpt": 1050, "gemini": 850, "perplexity": 450, "claude": 300 },
    { name: "Sun", "chatgpt": 1200, "gemini": 1000, "perplexity": 550, "claude": 350 }
  ];

  const aiVsGoogleData = [
    { name: "Mon", ai: 2100, google: 8500 },
    { name: "Tue", ai: 1850, google: 7800 },
    { name: "Wed", ai: 2400, google: 9200 },
    { name: "Thu", ai: 2200, google: 8900 },
    { name: "Fri", ai: 2800, google: 10500 },
    { name: "Sat", ai: 2650, google: 9800 },
    { name: "Sun", ai: 3100, google: 11200 }
  ];

  const getData = () => {
    switch (viewType) {
      case "overall":
        return overallData;
      case "breakdown":
        return channelBreakdownData;
      case "ai-vs-google":
        return aiVsGoogleData;
      default:
        return overallData;
    }
  };

  const data = getData();

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-gray-800 border border-gray-700 rounded-lg p-3 shadow-lg">
          <p className="text-white font-medium mb-2">{label}</p>
          {viewType === "overall" ? (
            <p className="text-sm text-green-500">
              Traffic: {payload[0].value.toLocaleString()} visits
            </p>
          ) : (
            payload.map((entry: any, index: number) => (
              <p key={index} className="text-sm" style={{ color: entry.color }}>
                {entry.dataKey === "ai" ? "AI Channels" : 
                 entry.dataKey === "google" ? "Google" : 
                 entry.dataKey}: {entry.value.toLocaleString()} visits
              </p>
            ))
          )}
        </div>
      );
    }
    return null;
  };

  const CustomLegend = (props: any) => {
    const { payload } = props;
    if (!payload || viewType === "overall") return null;

    return (
      <div className="flex justify-center gap-6 mt-4 flex-wrap">
        {payload.map((entry: any, index: number) => (
          <div key={index} className="flex items-center gap-2">
            <div 
              className="w-3 h-0.5 rounded" 
              style={{ backgroundColor: entry.color }}
            />
            <span className="text-sm text-gray-300 capitalize">
              {entry.value === "ai" ? "AI Channels" : 
               entry.value === "google" ? "Google" : 
               entry.value}
            </span>
          </div>
        ))}
      </div>
    );
  };

  const renderLines = () => {
    switch (viewType) {
      case "overall":
        return (
          <Line 
            type="monotone" 
            dataKey="traffic" 
            stroke="#10B981" 
            strokeWidth={2} 
            dot={false} 
            activeDot={{
              r: 6,
              stroke: "#10B981",
              fill: "#10B981",
              strokeWidth: 2
            }} 
          />
        );
      case "breakdown":
        return (
          <>
            <Line 
              type="monotone" 
              dataKey="chatgpt" 
              stroke="#10B981" 
              strokeWidth={2} 
              dot={false} 
              activeDot={{ r: 4, stroke: "#10B981", fill: "#10B981" }} 
            />
            <Line 
              type="monotone" 
              dataKey="gemini" 
              stroke="#3B82F6" 
              strokeWidth={2} 
              dot={false} 
              activeDot={{ r: 4, stroke: "#3B82F6", fill: "#3B82F6" }} 
            />
            <Line 
              type="monotone" 
              dataKey="perplexity" 
              stroke="#F59E0B" 
              strokeWidth={2} 
              dot={false} 
              activeDot={{ r: 4, stroke: "#F59E0B", fill: "#F59E0B" }} 
            />
            <Line 
              type="monotone" 
              dataKey="claude" 
              stroke="#EF4444" 
              strokeWidth={2} 
              dot={false} 
              activeDot={{ r: 4, stroke: "#EF4444", fill: "#EF4444" }} 
            />
          </>
        );
      case "ai-vs-google":
        return (
          <>
            <Line 
              type="monotone" 
              dataKey="ai" 
              stroke="#10B981" 
              strokeWidth={2} 
              dot={false} 
              activeDot={{ r: 4, stroke: "#10B981", fill: "#10B981" }} 
            />
            <Line 
              type="monotone" 
              dataKey="google" 
              stroke="#3B82F6" 
              strokeWidth={2} 
              dot={false} 
              activeDot={{ r: 4, stroke: "#3B82F6", fill: "#3B82F6" }} 
            />
          </>
        );
      default:
        return null;
    }
  };

  return (
    <div className="bg-gray-900 border border-gray-800 rounded-lg p-6">
      <div className="mb-6">
        <div className="flex justify-between items-start mb-4">
          <div>
            <h3 className="text-xl font-semibold text-white">AI Traffic Trend</h3>
            <p className="text-gray-400 text-sm">Daily traffic from AI channels for the selected period</p>
          </div>
          <Select value={viewType} onValueChange={setViewType}>
            <SelectTrigger className="w-[200px] bg-gray-800 border-gray-700 text-white">
              <SelectValue placeholder="Select view" />
            </SelectTrigger>
            <SelectContent className="bg-gray-800 border-gray-700">
              <SelectItem value="overall" className="text-white hover:bg-gray-700">
                Overall
              </SelectItem>
              <SelectItem value="breakdown" className="text-white hover:bg-gray-700">
                Breakdown by channels
              </SelectItem>
              <SelectItem value="ai-vs-google" className="text-white hover:bg-gray-700">
                AI vs Google
              </SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>
      
      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
            <XAxis dataKey="name" stroke="#9CA3AF" fontSize={12} axisLine={false} tickLine={false} />
            <YAxis stroke="#9CA3AF" fontSize={12} tickFormatter={value => `${value.toLocaleString()}`} axisLine={false} tickLine={false} />
            <Tooltip content={<CustomTooltip />} />
            {(viewType === "breakdown" || viewType === "ai-vs-google") && <Legend content={<CustomLegend />} />}
            {renderLines()}
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default AITrafficTrendChart;


import { useState } from "react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, ResponsiveContainer, Tooltip, Legend } from "recharts";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const AverageOrderValueChart = () => {
  const [viewType, setViewType] = useState("overall");

  const overallData = [
    { name: "Mon", value: 127 },
    { name: "Tue", value: 115 },
    { name: "Wed", value: 142 },
    { name: "Thu", value: 134 },
    { name: "Fri", value: 156 },
    { name: "Sat", value: 148 },
    { name: "Sun", value: 163 }
  ];

  const channelBreakdownData = [
    { name: "Mon", "chatgpt": 135, "gemini": 118, "perplexity": 124, "claude": 112 },
    { name: "Tue", "chatgpt": 122, "gemini": 108, "perplexity": 115, "claude": 105 },
    { name: "Wed", "chatgpt": 148, "gemini": 136, "perplexity": 142, "claude": 128 },
    { name: "Thu", "chatgpt": 140, "gemini": 128, "perplexity": 134, "claude": 125 },
    { name: "Fri", "chatgpt": 162, "gemini": 150, "perplexity": 156, "claude": 145 },
    { name: "Sat", "chatgpt": 154, "gemini": 142, "perplexity": 148, "claude": 138 },
    { name: "Sun", "chatgpt": 170, "gemini": 156, "perplexity": 163, "claude": 152 }
  ];

  const aiVsGoogleData = [
    { name: "Mon", "AI Channels": 131, "Google": 120 },
    { name: "Tue", "AI Channels": 118, "Google": 108 },
    { name: "Wed", "AI Channels": 145, "Google": 135 },
    { name: "Thu", "AI Channels": 137, "Google": 125 },
    { name: "Fri", "AI Channels": 159, "Google": 148 },
    { name: "Sat", "AI Channels": 151, "Google": 140 },
    { name: "Sun", "AI Channels": 166, "Google": 155 }
  ];

  const getData = () => {
    switch (viewType) {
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
            <p className="text-sm text-purple-500">
              AOV: €{payload[0].value}
            </p>
          ) : (
            payload.map((entry: any, index: number) => (
              <p key={index} className="text-sm" style={{ color: entry.color }}>
                {entry.dataKey}: €{entry.value}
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
              {entry.value}
            </span>
          </div>
        ))}
      </div>
    );
  };

  const renderLines = () => {
    if (viewType === "overall") {
      return (
        <Line 
          type="monotone" 
          dataKey="value" 
          stroke="#8B5CF6" 
          strokeWidth={2} 
          dot={false} 
          activeDot={{
            r: 6,
            stroke: "#8B5CF6",
            fill: "#8B5CF6",
            strokeWidth: 2
          }} 
        />
      );
    } else if (viewType === "ai-vs-google") {
      return (
        <>
          <Line 
            type="monotone" 
            dataKey="AI Channels" 
            stroke="#10B981" 
            strokeWidth={2} 
            dot={false} 
            activeDot={{ r: 4, stroke: "#10B981", fill: "#10B981" }} 
          />
          <Line 
            type="monotone" 
            dataKey="Google" 
            stroke="#3B82F6" 
            strokeWidth={2} 
            dot={false} 
            activeDot={{ r: 4, stroke: "#3B82F6", fill: "#3B82F6" }} 
          />
        </>
      );
    } else {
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
    }
  };

  return (
    <div className="bg-gray-900 border border-gray-800 rounded-lg p-6">
      <div className="mb-6">
        <div className="flex justify-between items-start mb-4">
          <div>
            <h3 className="text-xl font-semibold text-white">Average Order Value</h3>
            <p className="text-gray-400 text-sm">Daily average order value by channel</p>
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
            <YAxis stroke="#9CA3AF" fontSize={12} tickFormatter={value => `€${value}`} axisLine={false} tickLine={false} />
            <Tooltip content={<CustomTooltip />} />
            {viewType !== "overall" && <Legend content={<CustomLegend />} />}
            {renderLines()}
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default AverageOrderValueChart;

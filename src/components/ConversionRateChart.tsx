
import { useState } from "react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, ResponsiveContainer, Tooltip, Legend } from "recharts";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const ConversionRateChart = () => {
  const [viewType, setViewType] = useState("overall");

  const overallData = [
    { name: "Mon", rate: 4.2 },
    { name: "Tue", rate: 3.8 },
    { name: "Wed", rate: 4.5 },
    { name: "Thu", rate: 4.1 },
    { name: "Fri", rate: 4.8 },
    { name: "Sat", rate: 4.6 },
    { name: "Sun", rate: 5.1 }
  ];

  const channelBreakdownData = [
    { name: "Mon", "chatgpt": 4.5, "gemini": 3.8, "perplexity": 4.1, "claude": 3.9 },
    { name: "Tue", "chatgpt": 4.2, "gemini": 3.5, "perplexity": 3.8, "claude": 3.6 },
    { name: "Wed", "chatgpt": 4.8, "gemini": 4.1, "perplexity": 4.3, "claude": 4.2 },
    { name: "Thu", "chatgpt": 4.3, "gemini": 3.9, "perplexity": 4.0, "claude": 3.8 },
    { name: "Fri", "chatgpt": 5.1, "gemini": 4.5, "perplexity": 4.6, "claude": 4.4 },
    { name: "Sat", "chatgpt": 4.9, "gemini": 4.3, "perplexity": 4.4, "claude": 4.1 },
    { name: "Sun", "chatgpt": 5.3, "gemini": 4.8, "perplexity": 4.9, "claude": 4.7 }
  ];

  const aiVsGoogleData = [
    { name: "Mon", "AI Channels": 4.1, "Google": 3.8 },
    { name: "Tue", "AI Channels": 3.8, "Google": 3.5 },
    { name: "Wed", "AI Channels": 4.4, "Google": 4.0 },
    { name: "Thu", "AI Channels": 4.0, "Google": 3.7 },
    { name: "Fri", "AI Channels": 4.7, "Google": 4.2 },
    { name: "Sat", "AI Channels": 4.4, "Google": 4.0 },
    { name: "Sun", "AI Channels": 4.9, "Google": 4.4 }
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
            <p className="text-sm text-blue-500">
              Conversion Rate: {payload[0].value}%
            </p>
          ) : (
            payload.map((entry: any, index: number) => (
              <p key={index} className="text-sm" style={{ color: entry.color }}>
                {entry.dataKey}: {entry.value}%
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
          dataKey="rate" 
          stroke="#3B82F6" 
          strokeWidth={2} 
          dot={false} 
          activeDot={{
            r: 6,
            stroke: "#3B82F6",
            fill: "#3B82F6",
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
            <h3 className="text-xl font-semibold text-white">Conversion Rate</h3>
            <p className="text-gray-400 text-sm">Daily conversion rate by channel</p>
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
            <YAxis stroke="#9CA3AF" fontSize={12} tickFormatter={value => `${value}%`} axisLine={false} tickLine={false} />
            <Tooltip content={<CustomTooltip />} />
            {viewType !== "overall" && <Legend content={<CustomLegend />} />}
            {renderLines()}
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default ConversionRateChart;

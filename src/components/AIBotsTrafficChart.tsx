
import { useState } from "react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, ResponsiveContainer, Tooltip, Legend } from "recharts";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const AIBotsTrafficChart = () => {
  const [viewType, setViewType] = useState("overall");

  const overallData = [{
    name: "Mon",
    traffic: 2100
  }, {
    name: "Tue",
    traffic: 1850
  }, {
    name: "Wed",
    traffic: 2400
  }, {
    name: "Thu",
    traffic: 2200
  }, {
    name: "Fri",
    traffic: 2800
  }, {
    name: "Sat",
    traffic: 2650
  }, {
    name: "Sun",
    traffic: 3100
  }];

  const pageBreakdownData = [{
    name: "Mon",
    "luxury-hotels": 800,
    "business-hotels": 650,
    "spa-hotels": 400,
    "other": 250
  }, {
    name: "Tue",
    "luxury-hotels": 720,
    "business-hotels": 580,
    "spa-hotels": 350,
    "other": 200
  }, {
    name: "Wed",
    "luxury-hotels": 950,
    "business-hotels": 750,
    "spa-hotels": 450,
    "other": 250
  }, {
    name: "Thu",
    "luxury-hotels": 850,
    "business-hotels": 700,
    "spa-hotels": 400,
    "other": 250
  }, {
    name: "Fri",
    "luxury-hotels": 1100,
    "business-hotels": 900,
    "spa-hotels": 500,
    "other": 300
  }, {
    name: "Sat",
    "luxury-hotels": 1050,
    "business-hotels": 850,
    "spa-hotels": 450,
    "other": 300
  }, {
    name: "Sun",
    "luxury-hotels": 1200,
    "business-hotels": 1000,
    "spa-hotels": 550,
    "other": 350
  }];

  const data = viewType === "overall" ? overallData : pageBreakdownData;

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
                {entry.dataKey.replace('-', ' ')}: {entry.value.toLocaleString()} visits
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
              {entry.value.replace('-', ' ')}
            </span>
          </div>
        ))}
      </div>
    );
  };

  return (
    <div className="bg-gray-900 border border-gray-800 rounded-lg p-6">
      <div className="mb-6">
        <div className="flex justify-between items-start mb-4">
          <div>
            <h3 className="text-xl font-semibold text-white">AI Bots Traffic Trend</h3>
            <p className="text-gray-400 text-sm">Daily traffic from AI bots for the selected period</p>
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
                Breakdown by pages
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
            {viewType === "breakdown" && <Legend content={<CustomLegend />} />}
            {viewType === "overall" ? (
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
            ) : (
              <>
                <Line 
                  type="monotone" 
                  dataKey="luxury-hotels" 
                  stroke="#10B981" 
                  strokeWidth={2} 
                  dot={false} 
                  activeDot={{ r: 4, stroke: "#10B981", fill: "#10B981" }} 
                />
                <Line 
                  type="monotone" 
                  dataKey="business-hotels" 
                  stroke="#3B82F6" 
                  strokeWidth={2} 
                  dot={false} 
                  activeDot={{ r: 4, stroke: "#3B82F6", fill: "#3B82F6" }} 
                />
                <Line 
                  type="monotone" 
                  dataKey="spa-hotels" 
                  stroke="#F59E0B" 
                  strokeWidth={2} 
                  dot={false} 
                  activeDot={{ r: 4, stroke: "#F59E0B", fill: "#F59E0B" }} 
                />
                <Line 
                  type="monotone" 
                  dataKey="other" 
                  stroke="#EF4444" 
                  strokeWidth={2} 
                  dot={false} 
                  activeDot={{ r: 4, stroke: "#EF4444", fill: "#EF4444" }} 
                />
              </>
            )}
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default AIBotsTrafficChart;

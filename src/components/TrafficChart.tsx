import {useEffect, useState} from "react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, ResponsiveContainer, Tooltip } from "recharts";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import {
  getBreakdownData,
  getOverallData,
  getTrafficBreakdownData,
  getTrafficOverallData
} from "@/api/monitoring/analyze.ts";

interface OverallData {
  name: string;
  traffic: string;
}

interface BreakdownData {
  name: string;
  ChatGPT: number;
  Perplexity: number;
  Gemini: string;
}

const TrafficChart = () => {
  const [viewMode, setViewMode] = useState("overall");
  // const overallData = [{
  //   name: "Mon",
  //   traffic: 12000
  // }, {
  //   name: "Tue",
  //   traffic: 10500
  // }, {
  //   name: "Wed",
  //   traffic: 15200
  // }, {
  //   name: "Thu",
  //   traffic: 14800
  // }, {
  //   name: "Fri",
  //   traffic: 18600
  // }, {
  //   name: "Sat",
  //   traffic: 17200
  // }, {
  //   name: "Sun",
  //   traffic: 21500
  // }];
  // const breakdownData = [{
  //   name: "Mon",
  //   ChatGPT: 5000,
  //   Perplexity: 4200,
  //   Gemini: 2800
  // }, {
  //   name: "Tue",
  //   ChatGPT: 4500,
  //   Perplexity: 3800,
  //   Gemini: 2200
  // }, {
  //   name: "Wed",
  //   ChatGPT: 6800,
  //   Perplexity: 5200,
  //   Gemini: 3200
  // }, {
  //   name: "Thu",
  //   ChatGPT: 6200,
  //   Perplexity: 4900,
  //   Gemini: 3700
  // }, {
  //   name: "Fri",
  //   ChatGPT: 8200,
  //   Perplexity: 6800,
  //   Gemini: 3600
  // }, {
  //   name: "Sat",
  //   ChatGPT: 7800,
  //   Perplexity: 6100,
  //   Gemini: 3300
  // }, {
  //   name: "Sun",
  //   ChatGPT: 9500,
  //   Perplexity: 7800,
  //   Gemini: 4200
  // }];





  const [overallData, setOverallData] = useState<OverallData[]>([]);

  const [breakdownData, setBreakdownData] = useState<BreakdownData[]>([]);



  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await getTrafficOverallData<OverallData[]>(1); // 指定泛型为 Intents[]
        const resa = await getTrafficBreakdownData<BreakdownData[]>(1); // 指定泛型为 Intents[]
        setOverallData(res.data.data || []);
        setBreakdownData(resa.data.data || []);
      } catch (err) {
        console.error("获取数据失败:", err);
      }
    };
    fetchData();
  }, []);


  const CustomTooltip = ({
    active,
    payload,
    label
  }: any) => {
    if (active && payload && payload.length) {
      return <div className="bg-gray-800 border border-gray-700 rounded-lg p-3 shadow-lg">
          <p className="text-white font-medium mb-2">{label}</p>
          {payload.map((entry: any, index: number) => <p key={index} className="text-sm" style={{
          color: entry.color
        }}>
              {entry.dataKey}: {entry.value.toLocaleString()} visits
            </p>)}
        </div>;
    }
    return null;
  };
  return <div className="bg-gray-900 border border-gray-800 rounded-lg p-6">
      <div className="flex justify-between items-start mb-6">
        <div>
          <h3 className="text-xl font-semibold text-white mb-2">Traffic Trend</h3>
          <p className="text-gray-400 text-sm">Daily traffic for the selected period</p>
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
            <XAxis dataKey="name" stroke="#9CA3AF" fontSize={12} axisLine={false} tickLine={false} />
            <YAxis stroke="#9CA3AF" fontSize={12} tickFormatter={value => `${value.toLocaleString()}`} axisLine={false} tickLine={false} />
            <Tooltip content={<CustomTooltip />} />

            {viewMode === "overall" ? <Line type="monotone" dataKey="traffic" stroke="#10B981" strokeWidth={2} dot={false} activeDot={{
            r: 6,
            stroke: "#10B981",
            fill: "#10B981",
            strokeWidth: 2
          }} /> : <>
                <Line type="monotone" dataKey="ChatGPT" stroke="#10B981" strokeWidth={2} dot={false} activeDot={{
              r: 6,
              stroke: "#10B981",
              fill: "#10B981",
              strokeWidth: 2
            }} />
                <Line type="monotone" dataKey="Perplexity" stroke="#3B82F6" strokeWidth={2} dot={false} activeDot={{
              r: 6,
              stroke: "#3B82F6",
              fill: "#3B82F6",
              strokeWidth: 2
            }} />
                <Line type="monotone" dataKey="Gemini" stroke="#F59E0B" strokeWidth={2} dot={false} activeDot={{
              r: 6,
              stroke: "#F59E0B",
              fill: "#F59E0B",
              strokeWidth: 2
            }} />
              </>}
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>;
};
export default TrafficChart;

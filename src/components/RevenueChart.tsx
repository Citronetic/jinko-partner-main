
import {useEffect, useState} from "react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, ResponsiveContainer, Tooltip } from "recharts";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import {getBreakdownData, getOverallData, getOverallMetrics} from "@/api/monitoring/analyze.ts";

interface OverallData {
  name: string;
  revenue: string;
}

interface BreakdownData {
  name: string;
  ChatGPT: number;
  Perplexity: number;
  Gemini: string;
}

const RevenueChart = () => {
  const [viewMode, setViewMode] = useState("overall");

  const overallData = [
    { name: "1", revenue: 4000 },
    { name: "2", revenue: 3000 },
    { name: "3", revenue: 5000 },
    { name: "4", revenue: 4500 },
    { name: "5", revenue: 6000 },
    { name: "6", revenue: 5500 },
    { name: "7", revenue: 7000 },
    { name: "8", revenue: 7000 },
    { name: "9", revenue: 7000 },
    { name: "10", revenue: 7000 },
    { name: "1", revenue: 4000 },
    { name: "2", revenue: 3000 },
    { name: "3", revenue: 5000 },
    { name: "4", revenue: 4500 },
    { name: "5", revenue: 6000 },
    { name: "6", revenue: 5500 },
    { name: "7", revenue: 7000 },
    { name: "8", revenue: 7000 },
    { name: "9", revenue: 7000 },
    { name: "10", revenue: 7000 },
    { name: "1", revenue: 4000 },
    { name: "2", revenue: 3000 },
    { name: "3", revenue: 5000 },
    { name: "4", revenue: 4500 },
    { name: "5", revenue: 6000 },
    { name: "6", revenue: 5500 },
    { name: "7", revenue: 7000 },
    { name: "8", revenue: 7000 },
    { name: "9", revenue: 7000 },
    { name: "10", revenue: 7000 },
    { name: "1", revenue: 4000 },
    { name: "2", revenue: 3000 },
    { name: "3", revenue: 5000 },
    { name: "4", revenue: 4500 },
    { name: "5", revenue: 6000 },
    { name: "6", revenue: 5500 },
    { name: "7", revenue: 7000 },
    { name: "8", revenue: 7000 },
    { name: "9", revenue: 7000 },
    { name: "10", revenue: 7000 },
  ];

  const breakdownData = [
    { name: "Mon", ChatGPT: 1800, Perplexity: 1500, Gemini: 700 },
    { name: "Tue", ChatGPT: 1350, Perplexity: 1200, Gemini: 450 },
    { name: "Wed", ChatGPT: 2250, Perplexity: 1800, Gemini: 950 },
    { name: "Thu", ChatGPT: 2025, Perplexity: 1575, Gemini: 900 },
    { name: "Fri", ChatGPT: 2700, Perplexity: 2100, Gemini: 1200 },
    { name: "Sat", ChatGPT: 2475, Perplexity: 1925, Gemini: 1100 },
    { name: "Sun", ChatGPT: 3150, Perplexity: 2450, Gemini: 1400 },
  ];


  const [overallDatas, setOverallData] = useState<OverallData[]>([]);

  const [breakdownDatas, setBreakdownData] = useState<BreakdownData[]>([]);



  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await getOverallData<OverallData[]>(1); // 指定泛型为 Intents[]
        const resa = await getBreakdownData<BreakdownData[]>(1); // 指定泛型为 Intents[]
        setOverallData(res.data.data || []);
        setBreakdownData(resa.data.data || []);
      } catch (err) {
        console.error("获取数据失败:", err);
      }
    };
    fetchData();
  }, []);


  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-gray-800 border border-gray-700 rounded-lg p-3 shadow-lg">
          <p className="text-white font-medium mb-2">{label}</p>
          {payload.map((entry: any, index: number) => (
            <p key={index} className="text-sm" style={{ color: entry.color }}>
              {entry.dataKey}: {entry.value.toLocaleString()}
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
          <h3 className="text-xl font-semibold text-white mb-2">Revenue Trend</h3>
          <p className="text-gray-400 text-sm">Daily revenue for the selected period</p>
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
              tickCount={40}  // 显示 40 个刻度
              domain={['dataMin', 'dataMax']}  // 让 X 轴自动适应数据范围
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
                dataKey="revenue"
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

export default RevenueChart;

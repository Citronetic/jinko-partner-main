
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer, Tooltip, Legend } from "recharts";
import {useEffect, useState} from "react";
import {getBreakdownData, getOverallData, getRevenueChart} from "@/api/monitoring/analyze.ts";

interface RevenueChart {
  name: string;
  ChatGPT: number;
  Perplexity: number;
  Gemini: string;
}


const ChannelRevenueChart = () => {
  // const data = [
  //   { name: "Mon", ChatGPT: 1500, Perplexity: 1200, Gemini: 800 },
  //   { name: "Tue", ChatGPT: 1300, Perplexity: 1000, Gemini: 700 },
  //   { name: "Wed", ChatGPT: 1800, Perplexity: 1500, Gemini: 1200 },
  //   { name: "Thu", ChatGPT: 1600, Perplexity: 1300, Gemini: 900 },
  //   { name: "Fri", ChatGPT: 2200, Perplexity: 1800, Gemini: 1500 },
  //   { name: "Sat", ChatGPT: 2000, Perplexity: 1600, Gemini: 1300 },
  //   { name: "Sun", ChatGPT: 2500, Perplexity: 2100, Gemini: 1800 },
  // ];




  const [revenueChart, setRevenueChart] = useState<RevenueChart[]>([]);




  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await getRevenueChart<RevenueChart[]>(1); // 指定泛型为 Intents[]
        setRevenueChart(res.data.data || []);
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
              {entry.dataKey}: €{entry.value.toLocaleString()}
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="bg-gray-900 border border-gray-800 rounded-lg p-6">
      <div className="mb-6">
        <h3 className="text-xl font-semibold text-white mb-2">Revenue by Channel</h3>
        <p className="text-gray-400 text-sm">Daily revenue breakdown by AI channel</p>
      </div>

      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={revenueChart}>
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
              tickFormatter={(value) => `€${value.toLocaleString()}`}
              axisLine={false}
              tickLine={false}
            />
            <Tooltip
              content={<CustomTooltip />}
              cursor={false}
            />
            <Legend
              wrapperStyle={{ color: '#9CA3AF' }}
            />
            <Bar
              dataKey="ChatGPT"
              fill="#10B981"
              radius={[2, 2, 0, 0]}
              style={{ filter: 'none' }}
            />
            <Bar
              dataKey="Perplexity"
              fill="#3B82F6"
              radius={[2, 2, 0, 0]}
              style={{ filter: 'none' }}
            />
            <Bar
              dataKey="Gemini"
              fill="#F59E0B"
              radius={[2, 2, 0, 0]}
              style={{ filter: 'none' }}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default ChannelRevenueChart;

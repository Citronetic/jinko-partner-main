
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {useEffect, useState} from "react";
import {getData} from "@/api/monitoring/analyze.ts";

interface Data {
  name: string;
  value: string;
  color: string;
}
interface CompetitorCategoriesChartProps {
  selectedDateRange: string;
}

const CompetitorCategoriesChart = ({ selectedDateRange }: CompetitorCategoriesChartProps) => {
  // const data = [
  //   { name: "OTA", value: 35.2, color: "#10B981" },
  //   { name: "Metasearch", value: 28.7, color: "#3B82F6" },
  //   { name: "Website", value: 24.1, color: "#F59E0B" },
  //   { name: "Blog", value: 12.0, color: "#EF4444" },
  // ];

  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0];
      return (
        <div className="bg-gray-800 border border-gray-700 rounded-lg p-3 shadow-lg">
          <p className="text-white font-medium mb-1">{data.name}</p>
          <p className="text-sm" style={{ color: data.payload.color }}>
            {data.value}% of competitors
          </p>
        </div>
      );
    }
    return null;
  };
  const [data, setData] = useState<Data[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        let days = 7;
        if (selectedDateRange === "Last 1d") days = 1;
        else if (selectedDateRange === "Last 30d") days = 30;

        const res = await getData<Data[]>(days);
        setData(res.data.data || []);
      } catch (err) {
        console.error("获取数据失败:", err);
      }
    };

    fetchData();
  }, [selectedDateRange]);




  const CustomLegend = ({ payload }: any) => {
    return (
      <div className="flex justify-center mt-4 space-x-4">
        {payload.map((entry: any, index: number) => (
          <div key={index} className="flex items-center space-x-2">
            <div
              className="w-3 h-3 rounded-full"
              style={{ backgroundColor: entry.color }}
            />
            <span className="text-gray-300 text-sm">{entry.value}</span>
          </div>
        ))}
      </div>
    );
  };

  return (
    <Card className="bg-gray-900 border-gray-800">
      <CardHeader>
        <CardTitle className="text-white">Competitor Categories</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                cx="50%"
                cy="45%"
                outerRadius={100}
                innerRadius={40}
                dataKey="value"
                strokeWidth={0}
              >
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip content={<CustomTooltip />} />
              <Legend content={<CustomLegend />} />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
};

export default CompetitorCategoriesChart;


import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

const data7d = [
  { tool: "Search", errorRate: 2.1 },
  { tool: "Quote", errorRate: 3.5 },
  { tool: "Book", errorRate: 1.8 },
  { tool: "Pay", errorRate: 4.2 },
];

const data1d = [
  { tool: "Search", errorRate: 1.8 },
  { tool: "Quote", errorRate: 2.9 },
  { tool: "Book", errorRate: 1.5 },
  { tool: "Pay", errorRate: 3.7 },
];

const data30d = [
  { tool: "Search", errorRate: 2.4 },
  { tool: "Quote", errorRate: 3.8 },
  { tool: "Book", errorRate: 2.1 },
  { tool: "Pay", errorRate: 4.6 },
];

interface ErrorRateByToolsChartProps {
  selectedDateRange?: string;
}

const ErrorRateByToolsChart = ({ selectedDateRange }: ErrorRateByToolsChartProps) => {
  const getData = () => {
    if (selectedDateRange === "Last 1d") return data1d;
    if (selectedDateRange === "Last 30d") return data30d;
    return data7d; // Default for "Last 7d"
  };

  const data = getData();

  return (
    <div className="bg-gray-900 border border-gray-800 rounded-lg p-6">
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-white">Error Rate by Tools</h3>
        <p className="text-gray-400 text-sm mt-1">Percentage of failed requests per tool</p>
      </div>
      
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
            <XAxis dataKey="tool" stroke="#9ca3af" />
            <YAxis stroke="#9ca3af" />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: '#1f2937', 
                border: '1px solid #374151',
                borderRadius: '8px',
                color: '#fff'
              }} 
              formatter={(value) => [`${value}%`, 'Error Rate']}
              cursor={false}
            />
            <Bar 
              dataKey="errorRate" 
              fill="#ef4444"
              radius={[4, 4, 0, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default ErrorRateByToolsChart;

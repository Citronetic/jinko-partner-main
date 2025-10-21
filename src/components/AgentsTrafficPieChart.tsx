import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from "recharts";
const AgentsTrafficPieChart = () => {
  const data = [{
    name: "ChatGPT",
    value: 42.5,
    color: "#10B981"
  }, {
    name: "Perplexity",
    value: 35.8,
    color: "#3B82F6"
  }, {
    name: "Gemini",
    value: 21.7,
    color: "#F59E0B"
  }];
  const CustomTooltip = ({
    active,
    payload
  }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0];
      return <div className="bg-gray-800 border border-gray-700 rounded-lg p-3 shadow-lg">
          <p className="text-white font-medium mb-1">{data.name}</p>
          <p className="text-sm" style={{
          color: data.payload.color
        }}>
            {data.value}% of agent traffic
          </p>
        </div>;
    }
    return null;
  };
  const CustomLegend = ({
    payload
  }: any) => {
    return <div className="flex justify-center mt-4 space-x-6">
        {payload.map((entry: any, index: number) => <div key={index} className="flex items-center space-x-2">
            <div className="w-3 h-3 rounded-full" style={{
          backgroundColor: entry.color
        }} />
            <span className="text-gray-300 text-sm">{entry.value}</span>
          </div>)}
      </div>;
  };
  return <div className="bg-gray-900 border border-gray-800 rounded-lg p-6">
      <div className="mb-6">
        <h3 className="text-xl font-semibold text-white mb-2">Agents Traffic Distribution</h3>
        <p className="text-gray-400 text-sm">Traffic breakdown by AI agent</p>
      </div>
      
      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie data={data} cx="50%" cy="45%" outerRadius={100} innerRadius={40} dataKey="value" strokeWidth={0}>
              {data.map((entry, index) => <Cell key={`cell-${index}`} fill={entry.color} />)}
            </Pie>
            <Tooltip content={<CustomTooltip />} />
            <Legend content={<CustomLegend />} />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>;
};
export default AgentsTrafficPieChart;
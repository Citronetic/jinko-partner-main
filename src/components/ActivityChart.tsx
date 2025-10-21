
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer } from "recharts";

const ActivityChart = () => {
  const data = [
    { name: "Jan", active: 400, inactive: 240 },
    { name: "Feb", active: 300, inactive: 139 },
    { name: "Mar", active: 200, inactive: 980 },
    { name: "Apr", active: 278, inactive: 390 },
    { name: "May", active: 189, inactive: 480 },
    { name: "Jun", active: 239, inactive: 380 },
  ];

  return (
    <div className="bg-gray-900 border border-gray-800 rounded-lg p-6">
      <div className="mb-6">
        <h3 className="text-xl font-semibold text-white mb-2">User Activity</h3>
        <p className="text-gray-400 text-sm">Active vs inactive users by month</p>
      </div>
      
      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data}>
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
              axisLine={false}
              tickLine={false}
            />
            <Bar 
              dataKey="active" 
              fill="#6B7280" 
              fillOpacity={0.6}
              radius={[2, 2, 0, 0]} 
            />
            <Bar 
              dataKey="inactive" 
              fill="#4B5563" 
              fillOpacity={0.4}
              radius={[2, 2, 0, 0]} 
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
      
      <div className="flex items-center justify-center space-x-6 mt-4">
        <div className="flex items-center space-x-2">
          <div className="w-3 h-3 bg-gray-500 rounded opacity-60"></div>
          <span className="text-sm text-gray-400">Active Users</span>
        </div>
        <div className="flex items-center space-x-2">
          <div className="w-3 h-3 bg-gray-600 rounded opacity-40"></div>
          <span className="text-sm text-gray-400">Inactive Users</span>
        </div>
      </div>
    </div>
  );
};

export default ActivityChart;

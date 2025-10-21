
import { FunnelChart, Funnel, Cell, ResponsiveContainer, Tooltip, LabelList } from "recharts";

const UsageFunnelChart = () => {
  const data = [
    { name: "Search", value: 8421, fill: "#10B981" },
    { name: "Quote", value: 3200, fill: "#3B82F6" },
    { name: "Book", value: 1256, fill: "#F59E0B" }
  ];

  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0];
      return (
        <div className="bg-gray-800 border border-gray-700 rounded-lg p-3 shadow-lg">
          <p className="text-white font-medium mb-1">{data.name}</p>
          <p className="text-sm" style={{ color: data.payload.fill }}>
            {data.value.toLocaleString()} requests
          </p>
        </div>
      );
    }
    return null;
  };

  const CustomLabel = (props: any) => {
    const { x, y, width, height, value, name } = props;
    let percentage = "100%";
    
    if (name === "Quote") {
      percentage = ((3200 / 8421) * 100).toFixed(1) + "%";
    } else if (name === "Book") {
      percentage = ((1256 / 3200) * 100).toFixed(1) + "%";
    }

    return (
      <g>
        <text x={x + width / 2} y={y + height / 2 - 10} textAnchor="middle" fill="white" fontSize="14" fontWeight="bold">
          {name}
        </text>
        <text x={x + width / 2} y={y + height / 2 + 6} textAnchor="middle" fill="white" fontSize="12">
          {value.toLocaleString()}
        </text>
        <text x={x + width / 2} y={y + height / 2 + 20} textAnchor="middle" fill="rgba(255,255,255,0.7)" fontSize="10">
          {percentage}
        </text>
      </g>
    );
  };

  return (
    <div className="bg-gray-900 border border-gray-800 rounded-lg p-6">
      <div className="mb-6">
        <h3 className="text-xl font-semibold text-white mb-2">Search to Book Funnel</h3>
        <p className="text-gray-400 text-sm">Conversion funnel from search to bookings</p>
      </div>
      
      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <FunnelChart>
            <Funnel
              dataKey="value"
              data={data}
              isAnimationActive
              stroke="none"
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.fill} />
              ))}
              <LabelList content={<CustomLabel />} />
            </Funnel>
            <Tooltip content={<CustomTooltip />} />
          </FunnelChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default UsageFunnelChart;

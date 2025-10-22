
import { useState } from "react";
import MetricCard from "./MetricCard";
import DateRangeSelector from "./DateRangeSelector";
import RevenueChart from "./RevenueChart";
import TrafficChart from "./TrafficChart";
import TrafficSourcesChart from "./TrafficSourcesChart";
import ChannelRevenueChart from "./ChannelRevenueChart";

interface Metric {
  title: string;
  value: string;
  change: string;
  changeType: "positive" | "negative";
  icon: "percentage" | "users" | "dollar-sign" | "eye" | "trending-up" | "trending-down" | "activity" | "euro";
}

interface DashboardProps {
  selectedDateRange: string;
  setSelectedDateRange: (range: string) => void;
  title: string;
  metrics?: Metric[];
  customContent?: React.ReactNode;
  showDefaultCharts?: boolean;
  filtersComponent?: React.ReactNode;
}

const Dashboard = ({
  selectedDateRange,
  setSelectedDateRange,
  title,
  metrics = [],
  customContent,
  showDefaultCharts = true,
  filtersComponent
}: DashboardProps) => {
  return (
    <div className="p-6 space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-white">{title}</h1>
      </div>

      {filtersComponent && (
        <div>
          {filtersComponent}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {metrics.map((metric, index) => (
          <MetricCard key={index} {...metric} />
        ))}
      </div>

      {/* Charts */}
      {showDefaultCharts && (
        <div className="space-y-6">
          {/* Revenue Charts Row */}
          <div className="grid grid-cols-1 lg:grid-cols-1 gap-6">
            <RevenueChart />

          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

            <ChannelRevenueChart />
          </div>
          {/* Traffic Charts Row */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <TrafficChart />
            <TrafficSourcesChart />
          </div>
        </div>
      )}

      {customContent && customContent}
    </div>
  );
};

export default Dashboard;

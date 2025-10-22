
import {useEffect, useState} from "react";
import Sidebar from "@/components/Sidebar";
import Dashboard from "@/components/Dashboard";
import DateRangeSelector from "@/components/DateRangeSelector";
import {getOverallMetrics, getVisibilityMetrics} from "@/api/monitoring/analyze.ts";
import { useTranslation } from 'react-i18next';

interface OverallMetrics {
    title: string;
    value: string;
    change: string;
    changeType: "positive" | "negative";
    icon: "percentage" | "users" | "dollar-sign" | "eye" | "trending-up" | "trending-down" | "activity" | "euro";
}

const Index = () => {
    const { t } = useTranslation();
    const [selectedDateRange, setSelectedDateRange] = useState("Last 7d");

  // const overallMetrics = [
  //   { title: "Total Revenue", value: "€45,231", change: "+20.1%", changeType: "positive" as const, icon: "euro" as const },
  //   { title: "Active Users", value: "2,350", change: "+180.1%", changeType: "positive" as const, icon: "users" as const },
  //   { title: "Conversion Rate", value: "12.5%", change: "+19%", changeType: "positive" as const, icon: "percentage" as const },
  //   { title: "Average Order Value", value: "€220", change: "+8.5%", changeType: "positive" as const, icon: "euro" as const }
  // ];


    const [overallMetrics, setOverallMetrics] = useState<OverallMetrics[]>([]);

    useEffect(() => {
        const fetchData = async () => {
            try {
                let days = 0; // 默认 7 天
                if(selectedDateRange === "Last 7d") days = 7;
                if (selectedDateRange === "Last 1d") days = 1;
                else if (selectedDateRange === "Last 30d") days = 30;
                const res = await getOverallMetrics<OverallMetrics[]>(days); // 指定泛型为 Intents[]
                setOverallMetrics(res.data.data || []);
            } catch (err) {
                console.error("获取数据失败:", err);
            }
        };
        fetchData();
    }, [selectedDateRange]); //监听selectedDateRange


  const filtersComponent = (
    <div className="flex flex-col sm:flex-row gap-4 mb-6">
      <div className="flex flex-col space-y-2">
        <label className="text-sm font-medium text-gray-300">{t('test')}</label>
        <DateRangeSelector
          selectedRange={selectedDateRange}
          onRangeChange={setSelectedDateRange}
        />
      </div>
    </div>
  );

  return (
    <div className="flex h-screen text-white" style={{ backgroundColor: '#080808' }}>
      <Sidebar />
      <main className="flex-1 overflow-auto">
        <Dashboard
          selectedDateRange={selectedDateRange}
          setSelectedDateRange={setSelectedDateRange}
          title="Overall Metrics"
          metrics={overallMetrics}
          filtersComponent={filtersComponent}
        />
      </main>
    </div>
  );
};

export default Index;

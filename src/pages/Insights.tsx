
import {useEffect, useState} from "react";
import Sidebar from "@/components/Sidebar";
import Dashboard from "@/components/Dashboard";
import IntentsTable from "@/components/IntentsTable";
import IntentTypesTable from "@/components/IntentTypesTable";
import CompetitorsTable from "@/components/CompetitorsTable";
import CompetitorCategoriesChart from "@/components/CompetitorCategoriesChart";
import VisibilityFilters from "@/components/VisibilityFilters";
import {getVisibilityMetrics} from "@/api/monitoring/analyze.ts";

interface VisibilityMetrics {
    title: string;
    value: string;
    change: string;
    changeType: "positive" | "negative";
    icon: "percentage" | "users" | "dollar-sign" | "eye" | "trending-up" | "trending-down" | "activity" | "euro";
}

const Insights = () => {
  const [selectedDateRange, setSelectedDateRange] = useState("Last 7d");

  // const visibilityMetrics = [
  //   { title: "Visibility Score", value: "29.1%", change: "+5.2%", changeType: "positive" as const, icon: "percentage" as const },
  //   { title: "Number of Queries", value: "156", change: "+12", changeType: "positive" as const, icon: "users" as const }
  // ];CompanyName
    const [visibilityMetrics, setVisibilityMetrics] = useState<VisibilityMetrics[]>([]);

    useEffect(() => {
        const fetchData = async () => {
            try {
                let days = 0; // 默认 7 天
                if(selectedDateRange === "Last 7d") days = 7;
                if (selectedDateRange === "Last 1d") days = 1;
                else if (selectedDateRange === "Last 30d") days = 30;
                const res = await getVisibilityMetrics<VisibilityMetrics[]>(days); // 指定泛型为 Intents[]
                setVisibilityMetrics(res.data.data || []);
            } catch (err) {
                console.error("获取数据失败:", err);
            }
        };
        fetchData();
    }, [selectedDateRange]);





  const customContent = (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <IntentsTable selectedDateRange={selectedDateRange} />
        <IntentTypesTable selectedDateRange={selectedDateRange} />
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <CompetitorsTable selectedDateRange={selectedDateRange}/>
        <CompetitorCategoriesChart selectedDateRange={selectedDateRange}/>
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
          title="Insights"
          metrics={visibilityMetrics}
          customContent={customContent}
          showDefaultCharts={false}
          filtersComponent={
            <VisibilityFilters
              selectedDateRange={selectedDateRange}
              setSelectedDateRange={setSelectedDateRange}
            />
          }
        />
      </main>
    </div>
  );
};

export default Insights;

import { useState , useEffect} from "react";
import Sidebar from "@/components/Sidebar";
import Dashboard from "@/components/Dashboard";
import CitationChart from "@/components/CitationChart";
import CitationSourcesTable from "@/components/CitationSourcesTable";
import CitationUrlsTable from "@/components/CitationUrlsTable";
import MissedOpportunitiesTable from "@/components/MissedOpportunitiesTable";
import VisibilityFilters from "@/components/VisibilityFilters";
// 引入封装的 GET 方法
import { getAiParse, ApiResponse } from "@/api/monitoring/analyze.ts";


interface citationMetrics  {
    title: string;
    value: string;
    change: string;
    changeType: "positive" | "negative";
    icon: "percentage" | "users" | "dollar-sign" | "eye" | "trending-up" | "trending-down" | "activity" | "euro";
}
const Citation = () => {
  const [selectedDateRange, setSelectedDateRange] = useState("Last 7d");
    const [aiParseData, setAiParseData] = useState<citationMetrics[]>([]); // 动态 metrics

  // const citationMetrics = [
  //   { title: "Total Citations", value: "3,247", change: "+12.3%", changeType: "positive" as const, icon: "users" as const },
  //   { title: "Earned Citations", value: "2,156", change: "+8.7%", changeType: "positive" as const, icon: "percentage" as const },
  //   { title: "Owned Citations", value: "1,091", change: "+18.2%", changeType: "positive" as const, icon: "percentage" as const }
  // ];

    // 页面初始化时调用 GET 接口
    useEffect(() => {
        const fetchData = async () => {
            try {
                let days = 0; // 默认 7 天
                if(selectedDateRange === "Last 7d") days = 7;
                if (selectedDateRange === "Last 1d") days = 1;
                else if (selectedDateRange === "Last 30d") days = 30;
                const res = await getAiParse<citationMetrics[]>(days); // 假设获取 id=1 的记录
                setAiParseData(res.data.data || []);       // AxiosResponse.data 是业务数据

            } catch (err) {
                console.error("获取 AI Parse 数据失败:", err);
            }
        };

        fetchData();
    }, [selectedDateRange]); // 空依赖数组表示只在组件挂载时执行

  const customContent = (
    <div className="space-y-6">
      {/*<CitationChart />*/}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <CitationSourcesTable selectedDateRange={selectedDateRange}/>
        <CitationUrlsTable selectedDateRange={selectedDateRange} />
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <MissedOpportunitiesTable selectedDateRange={selectedDateRange}/>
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
          title="Citation"
          metrics={aiParseData}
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

export default Citation;

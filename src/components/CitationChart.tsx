import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useEffect, useState } from "react";
import { getAiParseList, getCitation, getCompetitors } from "@/api/monitoring/analyze.ts";

interface Citation {
  earned: number;
  owned: number;
}

const CitationChart = () => {
  const [citation, setCitation] = useState<Citation | null>(null); // 初始化为 null

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await getCitation<Citation>();
        setCitation(res.data.data);
      } catch (err) {
        console.error("获取数据失败:", err);
      }
    };
    fetchData();
  }, []);

  // 这里要检查 citation 是否为空
  if (!citation) {
    return <div>Loading...</div>; // 如果数据为空则显示 loading
  }

  // 计算百分比
  const total = citation.earned + citation.owned;
  const earnedPercentage = ((citation.earned / total) * 100).toFixed(1);
  const ownedPercentage = ((citation.owned / total) * 100).toFixed(1);

  return (
      <Card className="bg-gray-900 border-gray-800">
        <CardHeader>
          <CardTitle className="text-white">Citation Domain Count</CardTitle>
          <p className="text-gray-400 text-sm">Distribution of earned vs owned citations</p>
        </CardHeader>
        <CardContent>
          {/* Citation Breakdown */}
          <div>
            <h3 className="text-white text-sm font-medium mb-4">Citation Breakdown</h3>
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="flex items-center justify-center w-6 h-6 rounded-full bg-gray-800 text-white text-xs font-medium">
                  1
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded bg-blue-500"></div>
                      <span className="text-white text-sm font-medium">Earned</span>
                    </div>
                    <span className="text-gray-400 text-sm">{earnedPercentage}%</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="flex-1 bg-gray-800 rounded-full h-2">
                      <div
                          className="h-2 rounded-full bg-blue-500"
                          style={{ width: `${earnedPercentage}%` }}
                      ></div>
                    </div>
                    <span className="text-white text-sm font-medium">
                    {citation.earned.toLocaleString()}
                  </span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="flex items-center justify-center w-6 h-6 rounded-full bg-gray-800 text-white text-xs font-medium">
                  2
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded bg-green-500"></div>
                      <span className="text-white text-sm font-medium">Owned</span>
                    </div>
                    <span className="text-gray-400 text-sm">{ownedPercentage}%</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="flex-1 bg-gray-800 rounded-full h-2">
                      <div
                          className="h-2 rounded-full bg-green-500"
                          style={{ width: `${ownedPercentage}%` }}
                      ></div>
                    </div>
                    <span className="text-white text-sm font-medium">
                    {citation.owned.toLocaleString()}
                  </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Legend */}
          <div className="flex items-center gap-6 mt-6 text-sm">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-blue-500 rounded"></div>
              <span className="text-white">Earned</span>
              <span className="text-gray-400">
              {citation.earned.toLocaleString()} ({earnedPercentage}%)
            </span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-green-500 rounded"></div>
              <span className="text-white">Owned</span>
              <span className="text-gray-400">
              {citation.owned.toLocaleString()} ({ownedPercentage}%)
            </span>
            </div>
          </div>
        </CardContent>
      </Card>
  );
};

export default CitationChart;

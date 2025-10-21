
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import {useEffect, useState} from "react";
import {getAiParse, getAiParseList} from "@/api/monitoring/analyze.ts";
import { ScrollArea } from "@/components/ui/scroll-area"; // 引入 ScrollArea

interface Source {
  rank: number;
  domain: string;
  mentions: number;
  type: "owned" | "earned";
}
interface CitationSourcesTableProps {
  selectedDateRange: string;
}

const CitationSourcesTable = ({ selectedDateRange }: CitationSourcesTableProps) => {
  const [sources, setSources] = useState<Source[]>([]);


  useEffect(() => {
    const fetchData = async () => {
      try {
        let days = 7; // 默认 7 天
        if (selectedDateRange === "Last 1d") days = 1;
        else if (selectedDateRange === "Last 30d") days = 30;

        const res = await getAiParseList<Source[]>(days); // 假设接口支持传天数
        setSources(res.data.data || []);
      } catch (err) {
        console.error("获取数据失败:", err);
      }
    };
    fetchData();
  }, [selectedDateRange]); // ✅ 依赖 selectedDateRange




  const getTypeIcon = (type: string) => {
    if (type === "owned") {
      return <div className="w-2 h-2 bg-green-500 rounded-full"></div>;
    }
    return <div className="w-2 h-2 bg-blue-500 rounded-full"></div>;
  };

  return (
    <Card className="bg-gray-900 border-gray-800">
      <CardHeader>
        <CardTitle className="text-white">Sources & Mentions</CardTitle>
      </CardHeader>
      <CardContent >
        <ScrollArea className="h-5/6">

        <Table>
          <TableHeader>
            <TableRow className="border-gray-800 hover:bg-gray-800/50">
              <TableHead className="text-gray-300">Rank</TableHead>
              <TableHead className="text-gray-300">Domain</TableHead>
              <TableHead className="text-gray-300">Number of mentions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {sources.map((source) => (
              <TableRow key={source.rank} className="border-gray-800 hover:bg-gray-800/50">
                <TableCell className="text-white">{source.rank}</TableCell>
                <TableCell className="text-white">
                  <div className="flex items-center gap-2">
                    {getTypeIcon(source.type)}
                    {source.domain}
                    {source.type === "owned" && (
                      <span className="text-xs bg-green-500/20 text-green-400 px-2 py-1 rounded">
                        Owned
                      </span>
                    )}
                  </div>
                </TableCell>
                <TableCell className="text-white">
                  <div className="flex items-center gap-2">
                    <span>{source.mentions}</span>
                    <div className="flex-1 bg-gray-800 rounded-full h-2 max-w-[100px]">
                      <div
                        className="bg-gray-600 h-2 rounded-full"
                        style={{ width: `${(source.mentions / 2185) * 100}%` }}
                      ></div>
                    </div>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
          </ScrollArea>
      </CardContent>
    </Card>
  );
};

export default CitationSourcesTable;

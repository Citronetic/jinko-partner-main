
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { ExternalLink } from "lucide-react";
import {useEffect, useState} from "react";
import {getAiParseList, getMissedOpportunitiesTable} from "@/api/monitoring/analyze.ts";

interface MissedUrls {
  rank: number;
  url: string;
  competitorCitations: number;
  title: string;
}
interface MissedOpportunitiesTableProps {
  selectedDateRange: string;
}

const MissedOpportunitiesTable = ({ selectedDateRange }: MissedOpportunitiesTableProps) => {
  const [missedUrls, setMissedUrls] = useState<MissedUrls[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        let days = 7;
        if (selectedDateRange === "Last 1d") days = 1;
        else if (selectedDateRange === "Last 30d") days = 30;

        const res = await getMissedOpportunitiesTable<MissedUrls[]>(days);
        setMissedUrls(res.data.data || []);
      } catch (err) {
        console.error("获取数据失败:", err);
      }
    };
    fetchData();
  }, [selectedDateRange]);


  return (
    <Card className="bg-gray-900 border-gray-800">
      <CardHeader>
        <CardTitle className="text-white">Missed Opportunities</CardTitle>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow className="border-gray-800 hover:bg-gray-800/50">
              <TableHead className="text-gray-300">Rank</TableHead>
              <TableHead className="text-gray-300 ">URL</TableHead>
              <TableHead className="text-gray-300">Competitor Citations</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {missedUrls.map((url) => (
              <TableRow key={url.rank} className="border-gray-800 hover:bg-gray-800/50">
                <TableCell className="text-white">{url.rank}</TableCell>
                <TableCell className="text-white">
                  <div className="flex flex-col gap-1">
                    <div className="flex items-center gap-2">
                      <ExternalLink className="w-3 h-3 text-gray-400" />
                      <span className="text-red-400 text-sm  truncate max-w-[200px]">
                            <a
                                href={url.url.startsWith("http") ? url.url : `https://${url.url}`}
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                        {url.url}
                      </a>
                      </span>

                    </div>
                    <span className="text-gray-300 text-xs  truncate max-w-[200px]">{url.title}</span>
                  </div>
                </TableCell>
                <TableCell className="text-white">
                  <div className="flex items-center gap-2">
                    <span>{url.competitorCitations}</span>
                    <div className="flex-1 bg-gray-800 rounded-full h-2 max-w-[80px]">
                      <div
                        className="bg-red-500 h-2 rounded-full"
                        style={{ width: `${(url.competitorCitations / 312) * 100}%` }}
                      ></div>
                    </div>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
};

export default MissedOpportunitiesTable;

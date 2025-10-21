
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { ExternalLink } from "lucide-react";
import {useEffect, useState} from "react";
import {getAiParseList, getCitationUrlsTable} from "@/api/monitoring/analyze.ts";


interface Urls {
  rank: number;
  url: string;
  mentions: number;
  title: string;
  attribution:string;
}

interface CitationUrlsTableProps {
  selectedDateRange: string;
}

const CitationUrlsTable = ({ selectedDateRange }: CitationUrlsTableProps) => {
  const [urls, setUrls] = useState<Urls[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        let days = 7;
        if (selectedDateRange === "Last 1d") days = 1;
        else if (selectedDateRange === "Last 30d") days = 30;

        const res = await getCitationUrlsTable<Urls[]>(days);
        setUrls(res.data.data || []);
      } catch (err) {
        console.error("获取数据失败:", err);
      }
    };
    fetchData();
  }, [selectedDateRange]);



  return (
    <Card className="bg-gray-900 border-gray-800">
      <CardHeader>
        <CardTitle className="text-white">Top Citation URLs</CardTitle>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow className="border-gray-800 hover:bg-gray-800/50">
              <TableHead className="text-gray-300">Rank</TableHead>
              <TableHead className="text-gray-300">URL</TableHead>
              <TableHead className="text-gray-300">Citations</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {urls.map((url) => (
              <TableRow key={url.rank} className="border-gray-800 hover:bg-gray-800/50">
                <TableCell className="text-white">{url.rank}</TableCell>
                <TableCell className="text-white">
                  <div className="flex flex-col gap-1">
                    <div className="flex items-center gap-2">
                      <ExternalLink className="w-3 h-3 text-gray-400" />
                      <a
                          href={url.url.startsWith("http") ? url.url : `https://${url.url}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-blue-400 text-sm hover:underline"
                      >
                        {url.attribution}
                      </a>
                    </div>
                    <span className="text-gray-300 text-xs">{url.title}</span>
                  </div>
                </TableCell>
                <TableCell className="text-white">
                  <div className="flex items-center gap-2">
                    <span>{url.mentions}</span>
                    <div className="flex-1 bg-gray-800 rounded-full h-2 max-w-[80px]">
                      <div
                        className="bg-blue-500 h-2 rounded-full"
                        style={{ width: `${(url.mentions / 284) * 100}%` }}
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

export default CitationUrlsTable;

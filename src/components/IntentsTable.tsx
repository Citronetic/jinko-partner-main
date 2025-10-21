import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Eye } from "lucide-react";
import { useEffect, useState } from "react";
import { getIntentsTable } from "@/api/monitoring/analyze.ts";

interface Intents {
  intent: string;
  visibilityScore: string;
  monitorCount: number;
  rankings: string[];
}

interface IntentsTableProps {
  selectedDateRange: string;
}

const IntentsTable = ({ selectedDateRange }: IntentsTableProps) => {
  const [expandedIntent, setExpandedIntent] = useState<number | null>(null);
  const [selectedIntent, setSelectedIntent] = useState<number | null>(null);
  const [intents, setIntents] = useState<Intents[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        let days = 7;
        if (selectedDateRange === "Last 1d") days = 1;
        else if (selectedDateRange === "Last 30d") days = 30;

        const res = await getIntentsTable<Intents[]>(days);
        setIntents(res.data.data || []);
      } catch (err) {
        console.error("获取数据失败:", err);
      }
    };

    fetchData();
  }, [selectedDateRange]); // ✅ 每次时间范围变化都会重新请求

  const handleToggleIntent = (index: number) => {
    setExpandedIntent(expandedIntent === index ? null : index);
  };

  const handleShowModal = (index: number) => {
    setSelectedIntent(index);
  };

  const handleCloseModal = () => {
    setSelectedIntent(null);
  };

  return (
      <>
        <Card className="bg-gray-900 border-gray-800">
          <CardHeader>
            <CardTitle className="text-white">Intents</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow className="border-gray-800 hover:bg-gray-800/50">
                  <TableHead className="text-gray-300">Intent</TableHead>
                  <TableHead className="text-gray-300">Visibility Score</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {intents.map((item, index) => (
                    <TableRow
                        key={index}
                        className="border-gray-800 hover:bg-gray-800/50"
                    >
                      <TableCell className="text-white">
                        <div className="flex items-center justify-between">
                      <span
                          className={
                            expandedIntent === index ? "" : "truncate max-w-[200px]"
                          }
                      >
                        {item.intent}
                      </span>
                          <button
                              onClick={() => handleShowModal(index)}
                              className="ml-2 p-1 hover:bg-gray-700 rounded transition-colors"
                          >
                            <Eye className="w-4 h-4 text-gray-400 hover:text-white" />
                          </button>
                        </div>
                      </TableCell>
                      <TableCell className="text-green-500 font-medium">
                        {item.visibilityScore}
                      </TableCell>
                    </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        <Dialog open={selectedIntent !== null} onOpenChange={handleCloseModal}>
          <DialogContent className="bg-gray-900 border-gray-700 text-white max-w-4xl w-full max-h-[80vh] overflow-auto">
            <DialogHeader className="pb-4">
              <DialogTitle className="text-white text-lg font-semibold">
                Intent Details
              </DialogTitle>
            </DialogHeader>

            {selectedIntent !== null && (
                <div className="space-y-6">
                  <div>
                    <h4 className="text-sm font-medium text-gray-300 mb-2">
                      Full Intent
                    </h4>
                    <p className="text-white">{intents[selectedIntent].intent}</p>
                  </div>

                  <div>
                    <h4 className="text-sm font-medium text-gray-300 mb-2">
                      Times Monitored
                    </h4>
                    <p className="text-white">
                      {intents[selectedIntent].monitorCount.toLocaleString()}
                    </p>
                  </div>

                  <div>
                    <h4 className="text-sm font-medium text-gray-300 mb-3">
                      Hotel Rankings (Top 20)
                    </h4>
                    <Table>
                      <TableHeader>
                        <TableRow className="border-gray-800 hover:bg-gray-800/50">
                          <TableHead className="text-gray-300">Rank</TableHead>
                          <TableHead className="text-gray-300">Hotel Name</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {intents[selectedIntent].rankings.map((hotel, index) => (
                            <TableRow
                                key={index}
                                className="border-gray-800 hover:bg-gray-800/50"
                            >
                              <TableCell className="text-white">
                                #{index + 1}
                              </TableCell>
                              <TableCell className="text-white">{hotel}</TableCell>
                            </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>
                </div>
            )}
          </DialogContent>
        </Dialog>
      </>
  );
};

export default IntentsTable;


import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import {useEffect, useState} from "react";
import {getIntentTypes} from "@/api/monitoring/analyze.ts";


interface intentTypes {
  type: string;
  visibilityScore: string;
}
interface IntentsTableProps {
  selectedDateRange: string;
}
const IntentTypesTable = ({ selectedDateRange }: IntentsTableProps) => {
  const [intentTypes, setIntentTypes] = useState<intentTypes[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        let days = 7;
        if (selectedDateRange === "Last 1d") days = 1;
        else if (selectedDateRange === "Last 30d") days = 30;

        const res = await getIntentTypes<intentTypes[]>(days);
        setIntentTypes(res.data.data || []);
      } catch (err) {
        console.error("获取数据失败:", err);
      }
    };

    fetchData();
  }, [selectedDateRange]); // ✅ 依赖 selectedDateRange


  return (
    <Card className="bg-gray-900 border-gray-800">
      <CardHeader>
        <CardTitle className="text-white">Intent Types</CardTitle>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow className="border-gray-800 hover:bg-gray-800/50">
              <TableHead className="text-gray-300">Type of Intent</TableHead>
              <TableHead className="text-gray-300">Visibility Score</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {intentTypes.map((item, index) => (
              <TableRow key={index} className="border-gray-800 hover:bg-gray-800/50">
                <TableCell className="text-white   truncate max-w-[200px] ">{item.type}</TableCell>
                <TableCell className="text-green-500 font-medium">{item.visibilityScore}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
};

export default IntentTypesTable;

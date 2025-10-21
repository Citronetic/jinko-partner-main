
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import {useEffect, useState} from "react";
import {getCompetitors, getIntentTypes} from "@/api/monitoring/analyze.ts";

interface competitors {
  name: string;
  visibilityScore: string;
}
interface CompetitorsTableProps {
  selectedDateRange: string;
}

const CompetitorsTable = ({ selectedDateRange }: CompetitorsTableProps) => {
  // const competitors = [
  //   { name: "Booking.com", visibilityScore: "47.1%" },
  //   { name: "Expedia", visibilityScore: "45.9%" },
  //   { name: "Hotels.com", visibilityScore: "44.8%" },
  //   { name: "Hotel Ritz Paris", visibilityScore: "43.4%" },
  //   { name: "Trivago", visibilityScore: "44.5%" },
  //   { name: "Kayak", visibilityScore: "42.7%" },
  //   { name: "Four Seasons Hotel George V", visibilityScore: "43.6%" },
  //   { name: "Skyscanner", visibilityScore: "45.2%" }
  // ];

  const [competitors, setCompetitors] = useState<competitors[]>([]);



  useEffect(() => {
    const fetchData = async () => {
      try {
        let days = 7;
        if (selectedDateRange === "Last 1d") days = 1;
        else if (selectedDateRange === "Last 30d") days = 30;

        const res = await getCompetitors<competitors[]>(days);
        setCompetitors(res.data.data || []);
      } catch (err) {
        console.error("获取数据失败:", err);
      }
    };

    fetchData();
  }, [selectedDateRange]);
  return (
    <Card className="bg-gray-900 border-gray-800">
      <CardHeader>
        <CardTitle className="text-white">Competitors</CardTitle>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow className="border-gray-800 hover:bg-gray-800/50">
              <TableHead className="text-gray-300">Competitor Name</TableHead>
              <TableHead className="text-gray-300">Visibility Score</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {competitors.map((competitor, index) => (
              <TableRow key={index} className="border-gray-800 hover:bg-gray-800/50">
                <TableCell className="text-white">{competitor.name}</TableCell>
                <TableCell className="text-green-500 font-medium">{competitor.visibilityScore}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
};

export default CompetitorsTable;

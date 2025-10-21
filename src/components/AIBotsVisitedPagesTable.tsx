
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

const AIBotsVisitedPagesTable = () => {
  const visitedPages = [
    { botName: "ChatGPT", page: "/luxury-hotels/paris", visits: 1247 },
    { botName: "Perplexity", page: "/hotels/london", visits: 982 },
    { botName: "Gemini", page: "/boutique-hotels/new-york", visits: 856 },
    { botName: "Claude", page: "/spa-hotels/tokyo", visits: 743 },
    { botName: "ChatGPT", page: "/business-hotels/dubai", visits: 692 },
    { botName: "Perplexity", page: "/romantic-hotels/venice", visits: 634 },
    { botName: "Copilot", page: "/eco-hotels/costa-rica", visits: 587 },
    { botName: "Gemini", page: "/ski-hotels/alps", visits: 523 },
    { botName: "Claude", page: "/beach-hotels/maldives", visits: 478 },
    { botName: "ChatGPT", page: "/city-hotels/barcelona", visits: 445 }
  ];

  return (
    <Card className="bg-gray-900 border-gray-800">
      <CardHeader>
        <CardTitle className="text-white">Pages Most Visited by AI Bots</CardTitle>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow className="border-gray-800 hover:bg-gray-800/50">
              <TableHead className="text-gray-300">Bot Name</TableHead>
              <TableHead className="text-gray-300">Page</TableHead>
              <TableHead className="text-gray-300">Number of Visits</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {visitedPages.map((item, index) => (
              <TableRow key={index} className="border-gray-800 hover:bg-gray-800/50">
                <TableCell className="text-white font-medium">{item.botName}</TableCell>
                <TableCell className="text-gray-300">{item.page}</TableCell>
                <TableCell className="text-green-500 font-medium">{item.visits.toLocaleString()}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
};

export default AIBotsVisitedPagesTable;

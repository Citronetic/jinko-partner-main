import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import Referral from "./pages/Referral";
import Insights from "./pages/Insights";
import Citation from "./pages/Citation";
import AIBots from "./pages/AIBots";
import Overview from "./pages/Overview";
import Usage from "./pages/Usage";
import Intents from "./pages/Intents";
import Logs from "./pages/Logs";
import NotFound from "./pages/NotFound";
import Login from "./pages/Login";
import ProtectedRoute from "./components/ProtectedRoute";
// 引入 i18n 配置
import './i18n';
const queryClient = new QueryClient();

const App = () => (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route path="/login" element={<Login />} />

            {/* 受保护的路由 */}
            <Route path="/" element={<ProtectedRoute><Index /></ProtectedRoute>} />
            {/*<Route path="/referral" element={<ProtectedRoute><Referral /></ProtectedRoute>} />*/}
            <Route path="/insights" element={<ProtectedRoute><Insights /></ProtectedRoute>} />
            <Route path="/citation" element={<ProtectedRoute><Citation /></ProtectedRoute>} />
            {/*<Route path="/ai-bots" element={<ProtectedRoute><AIBots /></ProtectedRoute>} />*/}
            {/*<Route path="/overview" element={<ProtectedRoute><Overview /></ProtectedRoute>} />*/}
            {/*<Route path="/usage" element={<ProtectedRoute><Usage /></ProtectedRoute>} />*/}
            {/*<Route path="/intents" element={<ProtectedRoute><Intents /></ProtectedRoute>} />*/}
            {/*<Route path="/logs" element={<ProtectedRoute><Logs /></ProtectedRoute>} />*/}

            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
);

export default App;

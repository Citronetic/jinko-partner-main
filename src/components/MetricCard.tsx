
import { DollarSign, Users, Percent, ShoppingBag, TrendingUp, TrendingDown, Eye, Activity, Euro } from "lucide-react";

interface MetricCardProps {
  title: string;
  value: string;
  change: string;
  changeType: "positive" | "negative";
  icon: "percentage" | "users" | "dollar-sign" | "eye" | "trending-up" | "trending-down" | "activity" | "euro";
}

const MetricCard = ({ title, value, change, changeType, icon }: MetricCardProps) => {
  const getIcon = () => {
    switch (icon) {
      case "dollar-sign":
        return <DollarSign className="w-6 h-6" />;
      case "users":
        return <Users className="w-6 h-6" />;
      case "percentage":
        return <Percent className="w-6 h-6" />;
      case "eye":
        return <Eye className="w-6 h-6" />;
      case "activity":
        return <Activity className="w-6 h-6" />;
      case "trending-up":
        return <TrendingUp className="w-6 h-6" />;
      case "trending-down":
        return <TrendingDown className="w-6 h-6" />;
      case "euro":
        return <Euro className="w-6 h-6" />;
      default:
        return <DollarSign className="w-6 h-6" />;
    }
  };

  const getTrendIcon = () => {
    return changeType === "positive" ? (
      <TrendingUp className="w-4 h-4" />
    ) : (
      <TrendingDown className="w-4 h-4" />
    );
  };

  return (
    <div className="bg-gray-900 border border-gray-800 rounded-lg p-6 hover:border-gray-700 transition-colors">
      <div className="flex items-center justify-between mb-4">
        <div className="text-gray-400">{getIcon()}</div>
        <div className={`flex items-center space-x-1 text-sm font-medium ${
          changeType === "positive" ? "text-green-500" : "text-red-500"
        }`}>
          {getTrendIcon()}
          <span>{change}</span>
        </div>
      </div>
      
      <div>
        <h3 className="text-2xl font-bold text-white mb-1">{value}</h3>
        <p className="text-gray-400 text-sm">{title}</p>
      </div>
    </div>
  );
};

export default MetricCard;

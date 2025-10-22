import { Home, Eye, AtSign, CreditCard, Users, Bot, Share, TrendingUp, BarChart3, Activity, Target, Database } from "lucide-react";
import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { useTranslation } from "react-i18next"; // 导入 useTranslation 用于语言切换

const Sidebar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { i18n } = useTranslation(); // 获取 i18n 实例

  // Determine active item based on current route
  const getActiveItem = () => {
    if (location.pathname === "/") return "Home";
    // if (location.pathname === "/referral") return "Referral";
    if (location.pathname === "/insights") return "Insights";
    if (location.pathname === "/citation") return "Citation";
    // if (location.pathname === "/ai-bots") return "AI Bots";
    // if (location.pathname === "/overview") return "Overview";
    // if (location.pathname === "/usage") return "Usage";
    // if (location.pathname === "/intents") return "Intents";
    // if (location.pathname === "/logs") return "Logs";
    return "Home";
  };

  const [activeItem, setActiveItem] = useState(getActiveItem());

  const homeItem = { name: "Home", icon: Home, path: "/" };

  // const websiteMenuItems = [
  //   { name: "Referral", icon: TrendingUp, path: "/referral" },
  //   { name: "Insights", icon: Eye, path: "/insights" },
  //   { name: "Citation", icon: AtSign, path: "/citation" },
  //   { name: "AI Bots", icon: Bot, path: "/ai-bots" },
  // ];

  // const mcpMenuItems = [
  //   { name: "Overview", icon: BarChart3, path: "/overview" },
  //   { name: "Usage", icon: Activity, path: "/usage" },
  //   { name: "Intents", icon: Target, path: "/intents" },
  //   { name: "Logs", icon: Database, path: "/logs" },
  // ];

  // 只保留这三个菜单
  const mcpMenuItems = [
    // { name: "Home", icon: Home, path: "/" },
    { name: "Insights", icon: Eye, path: "/insights" },
    { name: "Citation", icon: AtSign, path: "/citation" },
  ];

  const handleMenuClick = (item: any) => {
    setActiveItem(item.name);
    navigate(item.path);
  };

  const renderMenuItem = (item: any) => {
    const Icon = item.icon;
    const isActive = activeItem === item.name;

    return (
      <li key={item.name}>
        <button
          onClick={() => handleMenuClick(item)}
          className={`w-full flex items-center px-4 py-3 rounded-lg transition-colors duration-200 ${
            isActive 
              ? "bg-gray-800 text-white" 
              : "text-gray-400 hover:text-white hover:bg-gray-800"
          }`}
        >
          <Icon className="w-5 h-5 mr-3" />
          <span className="font-medium">{item.name}</span>
        </button>
      </li>
    );
  };
  // 切换语言的处理函数
  const handleLanguageChange = (lang: string) => {
    i18n.changeLanguage(lang); // 切换语言
  };
  return (
    <div className="w-64 border-r border-gray-800 flex flex-col" style={{ backgroundColor: '#080808' }}>
      {/* Logo Section */}
      <div className="p-6 border-b border-gray-800">
        <h1 className="text-2xl font-bold text-white">ACME</h1>
      </div>

      {/* Navigation Menu */}
      <nav className="flex-1 p-4">
        {/* Home Item */}
        <ul className="space-y-2 mb-6">
          {renderMenuItem(homeItem)}
        </ul>

        {/* Website Section */}
        {/*<div className="mb-6">*/}
        {/*  <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3 px-4">*/}
        {/*    Website*/}
        {/*  </h3>*/}
        {/*  <ul className="space-y-2">*/}
        {/*    {websiteMenuItems.map(renderMenuItem)}*/}
        {/*  </ul>*/}
        {/*  <ul className="space-y-2">*/}
        {/*    {mcpMenuItems.map(renderMenuItem)}*/}
        {/*  </ul>*/}
        {/*</div>*/}

        {/* MCP Section */}
        <div>
          <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3 px-4">
            Website
          </h3>
          <ul className="space-y-2">
            {mcpMenuItems.map(renderMenuItem)}
          </ul>
        </div>
      </nav>
      <div className="mt-auto p-4">
        <button
            onClick={() => handleLanguageChange('en')}
            className="w-full px-4 py-2 text-gray-400 hover:text-white hover:bg-gray-800 rounded-lg"
        >
          English
        </button>
        <button
            onClick={() => handleLanguageChange('zh')}
            className="w-full px-4 py-2 text-gray-400 hover:text-white hover:bg-gray-800 rounded-lg mt-2"
        >
          中文
        </button>
      </div>
    </div>
  );
};

export default Sidebar;

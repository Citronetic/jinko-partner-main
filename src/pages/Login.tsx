import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Logo from "@/assets/Citronetic_Logo.jpg";
import { getUser } from "@/api/monitoring/analyze.ts";  // 假设这个 API 已经正确设置

const Login: React.FC = () => {
    const [username, setUsername] = useState<string>("");
    const [password, setPassword] = useState<string>("");
    const [loading, setLoading] = useState<boolean>(false); // 控制加载状态

    const navigate = useNavigate();

    // 获取用户信息的请求
    const fetchData = async () => {
        setLoading(true); // 请求开始时设置为加载中
        try {
            // 传递 username 和 password
            const res = await getUser<string>(username, password);
            console.log(res.data.data);
            // 判断返回结果是否为成功
            if (res.data.data === username) {
                // 登录成功，保存 token 和用户名
                localStorage.setItem("token", "fake-jwt-token"); // 假设这是返回的 token
                localStorage.setItem("username", username); // 保存用户名
                navigate("/"); // 重定向到首页
            } else {
                alert("账号或密码错误，请重试");
            }
        } catch (err) {
            console.error("获取数据失败:", err);
            alert("发生错误，请重试");
        } finally {
            setLoading(false); // 请求结束时设置为加载完成
        }
    };


    // 表单提交
    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        fetchData();
    };

    return (
        <div className="flex items-center justify-center min-h-screen bg-gray-50 px-4">
            <div className="w-full max-w-md bg-white rounded-2xl shadow-md p-8">
                {/* Logo */}
                <div className="flex justify-center mb-6">
                    <img
                        src={Logo}
                        alt="Logo"
                        className="w-16 h-16 sm:w-20 sm:h-20 lg:w-24 lg:h-24 object-contain"
                    />
                </div>

                {/* 标题 */}
                <h2 className="text-2xl font-semibold text-center mb-6 text-gray-800">
                    Sign In
                </h2>

                {/* Login 表单 */}
                <form onSubmit={handleSubmit} className="space-y-5">
                    <div>
                        <label htmlFor="username" className="block text-sm font-medium text-gray-700 mb-1">
                            Username
                        </label>
                        <input
                            id="username"
                            type="text"
                            placeholder="Enter username"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent transition"
                        />
                    </div>

                    <div>
                        <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">
                            Password
                        </label>
                        <input
                            id="password"
                            type="password"
                            placeholder="Enter password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent transition"
                        />
                    </div>

                    <button
                        type="submit"
                        className="w-full py-2 bg-black text-white rounded-lg hover:bg-gray-800 transition-colors text-sm font-medium"
                        disabled={loading} // 如果在加载中禁用按钮
                    >
                        {loading ? "Logging in..." : "Login"}
                    </button>
                </form>

                {/* 忘记密码 */}
                <div className="mt-4 text-center">
                    <a href="#" className="text-sm text-gray-600 hover:underline">
                        Forgot password?
                    </a>
                </div>
            </div>
        </div>
    );
};

export default Login;

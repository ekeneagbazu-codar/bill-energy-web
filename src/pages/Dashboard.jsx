import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import logoImg from "../assets/logo.png";
import logoIcon from "../assets/logo-icon.png";
import api from "../services/api";

// React Icons
import {
  FiBell,
  FiChevronDown,
  FiChevronLeft,
  FiChevronRight,
  FiChevronUp,
  FiClock,
  FiDollarSign,
  FiLogOut,
  FiSettings,
  FiShoppingCart,
  FiStar,
  FiTrendingUp,
  FiUser,
} from "react-icons/fi";

import {
  HiOutlineBellAlert,
  HiOutlineBuildingLibrary,
  HiOutlineGlobeAlt,
  HiOutlineSquares2X2,
  HiOutlineUsers,
} from "react-icons/hi2";

import { TbBox } from "react-icons/tb";

import {
  BadgeDollarSign,
  Banknote,
  BarChart3,
  Briefcase,
  CalendarDays,
  ClipboardList,
  FileText,
  Shield,
  Warehouse,
} from "lucide-react";

// Enum Role (Admin = 1)
const UserRole = { ADMIN: 1 };

// Mapping the enum to the "Admin" text
const UserRoleLabels = { [UserRole.ADMIN]: "Admin" };

const Dashboard = () => {
  const navigate = useNavigate();
  const [isSelfServiceOpen, setIsSelfServiceOpen] = useState(true);
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const mainContentRef = useRef(null);

  // State to hold live pending approvals data
  const [pendingApprovals, setPendingApprovals] = useState([]);

  // State for all 4 top cards metrics
  const [stats, setStats] = useState(null);
  const [loadingStats, setLoadingStats] = useState(true);

  // State for live Recent Activities and Top Categories
  const [recentActivities, setRecentActivities] = useState([]);
  const [topCategories, setTopCategories] = useState([]);

  // Fetching all 4 card metrics on page load
  useEffect(() => {
    const fetchStats = async () => {
      try {
        setLoadingStats(true);
        const res = await api.get("/v1/Dashboard/stats");
        console.log("Dashboard stats response:", res);
        setStats(res?.data || res);
      } catch (err) {
        console.error("Failed to fetch dashboard stats:", err);
      } finally {
        setLoadingStats(false);
      }
    };

    fetchStats();
  }, []);

  // Fetching live pending approvals on page load
  useEffect(() => {
    const fetchPendingApprovals = async () => {
      try {
        const data = await api.get("/v1/Expense/pending-approvals");
        console.log("Pending approvals API response:", data);

        const items = Array.isArray(data)
          ? data
          : data?.data || data?.items || [];
        setPendingApprovals(items);
      } catch (err) {
        console.error("Failed to fetch pending approvals:", err);
      }
    };

    fetchPendingApprovals();
  }, []);

  // Fetching live Recent Activities and Top Categories on page load
  useEffect(() => {
    const fetchActivityData = async () => {
      try {
        const res = await api.get("/v1/Dashboard/activity");
        console.log("Dashboard activity response:", res);

        const activities = res?.data?.recentActivities || [];
        const expenses = res?.data?.topExpenses || [];

        setRecentActivities(
          activities.map((item) => ({
            name: item.userName,
            request: item.action,
            status: item.status,
          })),
        );

        const maxAmount = Math.max(...expenses.map((e) => e.amount), 1);
        setTopCategories(
          expenses.map((cat) => ({
            name: cat.categoryName,
            amount:
              cat.amount >= 1000
                ? `₦${Math.round(cat.amount / 1000)}k`
                : `₦${cat.amount}`,
            percentage: Math.min(
              Math.round((cat.amount / maxAmount) * 95),
              100,
            ),
          })),
        );
      } catch (err) {
        console.error("Failed to fetch dashboard activity:", err);
      }
    };

    fetchActivityData();
  }, []);

  const handleSidebarWheel = (e) => {
    const nav = e.currentTarget;
    const isAtBottom = nav.scrollHeight - nav.scrollTop <= nav.clientHeight + 1;
    const isAtTop = nav.scrollTop <= 0;

    if ((e.deltaY > 0 && isAtBottom) || (e.deltaY < 0 && isAtTop)) {
      if (mainContentRef.current) {
        mainContentRef.current.scrollTop += e.deltaY;
      }
    }
  };

  const user = (() => {
    try {
      const stored = localStorage.getItem("loggedInUser");
      return stored ? JSON.parse(stored) : null;
    } catch {
      return null;
    }
  })();

  const handleLogout = () => {
    localStorage.removeItem("loggedInUser");
    navigate("/login");
  };

  const isActive = (path) => window.location.pathname === path;

  const quickActions = [
    {
      title: "Expense Claims",
      icon: FiDollarSign,
      color: "text-emerald-500",
      path: "/expense-claims",
    },
    {
      title: "Leave",
      icon: CalendarDays,
      color: "text-blue-500",
      path: "/leave",
    },
    {
      title: "Cash Advance",
      icon: Banknote,
      color: "text-amber-500",
      path: "/cash-advance",
    },
    {
      title: "Direct Purchase",
      icon: FiShoppingCart,
      color: "text-rose-400",
      path: "/direct-purchase",
    },
    {
      title: "Inventory",
      icon: TbBox,
      color: "text-purple-500",
      path: "/inventory",
    },
    {
      title: "Appraisals",
      icon: HiOutlineBuildingLibrary,
      color: "text-indigo-400",
      path: "/appraisals",
    },
    {
      title: "Employees",
      icon: HiOutlineUsers,
      color: "text-teal-500",
      path: "/employees",
    },
    {
      title: "WorkBench",
      icon: HiOutlineSquares2X2,
      color: "text-blue-600",
      path: "/workbench",
    },
  ];

  const selfServiceItems = [
    { name: "Expense Claims", icon: FiDollarSign, path: "/expense-claims" },
    { name: "Leave", icon: CalendarDays, path: "/leave" },
    { name: "Cash Advance", icon: Banknote, path: "/cash-advance" },
    { name: "Payslips", icon: BadgeDollarSign, path: "/payslips" },
  ];

  const mainNavItems = [
    {
      name: "Store Requests",
      icon: Warehouse,
      path: "/store-requests",
    },
    {
      name: "Alerts",
      icon: HiOutlineBellAlert,
      path: "/alerts",
      badge: "20",
      dot: "9+",
    },
    { name: "Appraisals", icon: FiStar, path: "/appraisals" },
    { name: "WorkBench", icon: ClipboardList, path: "/workbench" },
    { name: "Employees", icon: HiOutlineUsers, path: "/employees" },
    { name: "Profile Updates", icon: FileText, path: "/profile-updates" },
    { name: "Reports", icon: BarChart3, path: "/reports" },
    { name: "Audit Log", icon: HiOutlineGlobeAlt, path: "/audit-log" },
  ];

  const getStatusBadgeClass = (status) => {
    switch (status) {
      case "Approved":
        return "bg-emerald-50 text-emerald-700 border border-emerald-200";
      case "Pending":
        return "bg-amber-50 text-amber-700 border border-amber-200";
      case "Rejected":
        return "bg-rose-50 text-rose-700 border border-rose-200";
      default:
        return "bg-slate-100 text-slate-700 border border-slate-200";
    }
  };

  return (
    <div className="flex h-screen bg-slate-100 font-sans text-slate-800 antialiased overflow-hidden">
      {/* ================= SIDEBAR ================= */}
      <aside
        className={`relative bg-[#1b1f6e] text-white flex flex-col h-screen transition-all duration-300 z-30 shrink-0 ${
          isSidebarCollapsed ? "w-16" : "w-52 lg:w-56"
        }`}
      >
        {/* Sidebar Header with Brand Logo */}
        <div
          className={`shrink-0 flex items-center relative transition-all duration-300 ${
            isSidebarCollapsed
              ? "h-14 w-16 justify-center"
              : "h-24 px-4 justify-between"
          }`}
        >
          <div
            className={`flex items-center justify-center transition-all ${
              isSidebarCollapsed ? "w-7 h-7" : "w-full px-1 py-0.5"
            }`}
          >
            <img
              src={isSidebarCollapsed ? logoIcon : logoImg}
              alt="Bill Energy"
              className={
                isSidebarCollapsed
                  ? "w-7 h-7 object-contain"
                  : "h-auto w-full max-h-14 object-contain brightness-0 invert"
              }
            />
          </div>

          <button
            onClick={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
            title={isSidebarCollapsed ? "Expand sidebar" : "Collapse sidebar"}
            className={`flex absolute -right-3 w-6 h-6 bg-white border border-gray-300 rounded-full items-center justify-center hover:bg-gray-100 transition-all shadow-sm z-40 cursor-pointer ${
              isSidebarCollapsed ? "top-4" : "top-9"
            }`}
          >
            {isSidebarCollapsed ? (
              <FiChevronRight size={13.5} color="#6b7280" />
            ) : (
              <FiChevronLeft size={13.5} color="#6b7280" />
            )}
          </button>
        </div>

        {/* Sidebar Navigation */}
        <nav
          onWheel={handleSidebarWheel}
          className={`flex-1 min-h-0 text-[14px] font-normal ${
            isSidebarCollapsed ? "overflow-hidden" : "overflow-y-auto"
          }`}
        >
          <div className="space-y-1 pb-4">
            <button
              onClick={() => navigate("/dashboard")}
              className={`w-full flex items-center gap-2.5 py-2 transition-all cursor-pointer ${
                isSidebarCollapsed ? "justify-center px-0" : "px-6"
              } ${
                isActive("/dashboard")
                  ? "bg-white text-[#1B1F6E] font-medium"
                  : "text-white hover:bg-white/10"
              }`}
              title="Dashboard"
            >
              <HiOutlineSquares2X2
                size={18}
                strokeWidth={2}
                className="shrink-0"
              />
              {!isSidebarCollapsed && <span>Dashboard</span>}
            </button>

            {/* Self Service Accordion */}
            <div>
              <button
                onClick={() => setIsSelfServiceOpen(!isSelfServiceOpen)}
                className={`w-full flex items-center justify-between py-2 text-white hover:bg-white/10 transition-colors cursor-pointer ${
                  isSidebarCollapsed ? "justify-center px-0" : "px-6"
                }`}
                title="Self Service"
              >
                <div className="flex items-center gap-3">
                  <Briefcase size={16} strokeWidth={2} className="shrink-0" />
                  {!isSidebarCollapsed && <span>Self Service</span>}
                </div>
                {!isSidebarCollapsed && (
                  <span className="text-white">
                    {isSelfServiceOpen ? (
                      <FiChevronUp size={16} />
                    ) : (
                      <FiChevronDown size={16} />
                    )}
                  </span>
                )}
              </button>

              {isSelfServiceOpen && !isSidebarCollapsed && (
                <div className="text-[13.5px] px-3 space-y-1 mt-1">
                  {selfServiceItems.map((item) => (
                    <button
                      key={item.name}
                      onClick={() => navigate(item.path)}
                      className="w-full flex items-center gap-3 py-2 pl-9 pr-4 text-white font-normal hover:bg-white/10 rounded-md transition-colors text-left cursor-pointer"
                    >
                      <item.icon
                        size={16}
                        strokeWidth={2}
                        className="shrink-0"
                      />
                      <span>{item.name}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {mainNavItems.map((item) => (
              <button
                key={item.name}
                onClick={() => navigate(item.path)}
                className={`w-full flex items-center justify-between py-2 text-white hover:bg-white/10 transition-colors cursor-pointer ${
                  isSidebarCollapsed ? "justify-center px-0" : "px-6"
                }`}
                title={item.name}
              >
                <div className="flex items-center gap-3">
                  <span className="relative shrink-0">
                    <item.icon size={16.5} strokeWidth={2} />
                    {item.dot && (
                      <span className="absolute -top-2 -right-2.5 bg-[#E63946] text-white text-[8px] font-bold leading-none px-1 py-0.5 rounded-full">
                        {item.dot}
                      </span>
                    )}
                  </span>
                  {!isSidebarCollapsed && <span>{item.name}</span>}
                </div>
                {!isSidebarCollapsed && item.badge && (
                  <span className="bg-[#E63946] text-white text-xs font-bold h-5 min-w-5 px-1.5 rounded-full flex items-center justify-center leading-none">
                    {item.badge}
                  </span>
                )}
              </button>
            ))}
          </div>
        </nav>

        {/* Sidebar Footer */}
        <div className="shrink-0 bg-[#1b1f6e] pt-4 pb-3 space-y-1 text-[14px] font-normal border-t border-white/10">
          <button
            onClick={() => navigate("/settings")}
            className={`w-full flex items-center gap-3 py-2 text-white hover:bg-white/10 transition-colors cursor-pointer ${
              isSidebarCollapsed ? "justify-center px-0" : "px-6"
            }`}
            title="Settings"
          >
            <FiSettings size={15} strokeWidth={2} className="shrink-0" />
            {!isSidebarCollapsed && <span>Settings</span>}
          </button>
          <button
            onClick={handleLogout}
            className={`w-full flex items-center gap-3 py-2 text-white hover:bg-white/10 transition-colors cursor-pointer ${
              isSidebarCollapsed ? "justify-center px-0" : "px-6"
            }`}
            title="Logout"
          >
            <FiLogOut size={16} strokeWidth={2} className="shrink-0" />
            {!isSidebarCollapsed && <span>Logout</span>}
          </button>
        </div>
      </aside>

      {/* ================= MAIN CONTENT AREA ================= */}
      <div
        ref={mainContentRef}
        className="flex-1 flex flex-col h-screen min-w-0 overflow-y-auto"
      >
        {/* Top Header */}
        <header className="h-14 bg-white border-b border-slate-200 px-6 flex items-center justify-between shrink-0 z-20">
          <h1 className="text-lg font-semibold md:text-xl text-[#1b1f6e]">
            Dashboard
          </h1>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs font-medium bg-blue-50 text-blue-700 border-blue-200">
              <Shield size={14} className="text-[#2563EB]" />
              <span>{UserRoleLabels[user?.role] || user?.role || "Admin"}</span>
            </div>

            <button
              onClick={() => navigate("/alerts")}
              className="relative p-2 text-slate-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors cursor-pointer"
              title="Notifications"
            >
              <FiBell size={20} />
              <span className="absolute -top-0.5 -right-0.5 bg-red-600 text-white text-[10px] font-semibold px-1.5 py-0.5 min-w-5 text-center rounded-full">
                20
              </span>
            </button>

            <div className="relative">
              <button
                onClick={() => setShowProfileMenu(!showProfileMenu)}
                className="flex items-center gap-2 p-1 pr-2 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer"
              >
                <div className="w-8 h-8 rounded-full bg-[#1b1f6e] flex items-center justify-center text-white text-xs font-semibold">
                  {user?.name
                    ? user.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")
                        .slice(0, 2)
                        .toUpperCase()
                    : "PM"}
                </div>
                <FiChevronDown className="w-4 h-4 text-gray-600" />
              </button>

              {showProfileMenu && (
                <div className="absolute top-full right-0 mt-2 w-64 bg-white rounded-lg shadow-xl border border-gray-200 p-4 z-50">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-[#1b1f6e] text-white flex items-center justify-center font-semibold text-sm shrink-0">
                      {user?.name
                        ? user.name
                            .split(" ")
                            .map((n) => n[0])
                            .join("")
                            .slice(0, 2)
                            .toUpperCase()
                        : "PM"}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-gray-900 text-sm truncate">
                        {user?.name || "Palmer Mathias"}
                      </p>
                      <p className="text-xs text-gray-500 truncate">
                        {user?.email || "palmer@mailinator.com"}
                      </p>
                    </div>
                  </div>

                  <div className="mt-2.5">
                    <span className="inline-flex items-center px-2 py-0.5 bg-green-50 text-green-700 text-xs font-medium rounded">
                      {UserRoleLabels[user?.role] || user?.role || "Admin"}
                    </span>
                  </div>

                  <div className="-mx-4 my-3 border-t border-gray-200" />

                  <div className="space-y-1">
                    <button
                      onClick={() => {
                        setShowProfileMenu(false);
                        navigate("/profile");
                      }}
                      className="w-full flex items-center gap-3 px-1 py-2 text-gray-700 hover:bg-gray-50 rounded text-sm text-left transition-colors cursor-pointer"
                    >
                      <FiUser size={15} className="text-gray-500" />
                      <span>View Profile</span>
                    </button>

                    <button
                      onClick={() => {
                        setShowProfileMenu(false);
                        navigate("/settings");
                      }}
                      className="w-full flex items-center gap-3 px-1 py-2 text-gray-700 hover:bg-gray-50 rounded text-sm text-left transition-colors cursor-pointer"
                    >
                      <FiSettings size={15} className="text-gray-500" />
                      <span>Settings</span>
                    </button>

                    <div className="-mx-4 my-2 border-t border-gray-200" />

                    <button
                      onClick={handleLogout}
                      className="w-full flex items-center gap-3 px-1 py-2 text-red-600 hover:bg-red-50 rounded text-sm text-left transition-colors cursor-pointer"
                    >
                      <FiLogOut size={16} className="text-rose-500" />
                      <span>Logout</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Dashboard Main Scroll Area */}
        <main className="p-4 md:p-5 max-w-[1600px] w-full mx-auto">
          <div className="space-y-4">
            {/* ================= 4 METRICS CARDS (Wider & Shorter) ================= */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-stretch">
              {/* Card 1: Pending Approvals */}
              <div className="bg-[#1b1f6e] rounded-xl py-2.5 px-4 text-white flex flex-col justify-between shadow-sm">
                <div className="flex items-center justify-between text-blue-100 text-xs font-medium">
                  <span>Pending Approvals</span>
                  <FiClock size={14} className="text-blue-200 shrink-0" />
                </div>
                <p className="text-xl font-bold text-white my-0.5 leading-snug">
                  {loadingStats
                    ? "..."
                    : (stats?.pendingApprovalsCount ??
                      pendingApprovals.length ??
                      8)}
                </p>
                <p className="text-[10px] text-blue-200/80 leading-tight">
                  {stats?.pendingApprovalsDescription ||
                    "Across all departments"}
                </p>
              </div>

              {/* Card 2: Total Employees */}
              <div className="bg-white border border-gray-200 rounded-xl py-2.5 px-4 flex flex-col justify-between shadow-2xs">
                <div className="flex items-center justify-between text-gray-500 text-xs font-medium">
                  <span>Total Employees</span>
                  <HiOutlineUsers
                    size={15}
                    className="text-blue-500 shrink-0"
                  />
                </div>
                <p className="text-xl font-bold text-gray-900 my-0.5 leading-snug">
                  {loadingStats ? "..." : (stats?.totalUsersCount ?? 331)}
                </p>
                <p className="text-[10px] text-gray-500 leading-tight">
                  {stats?.totalDepartmentsCount
                    ? `${stats.totalDepartmentsCount} departments`
                    : "9 departments"}
                </p>
              </div>

              {/* Card 3: On Leave */}
              <div className="bg-white border border-gray-200 rounded-xl py-2.5 px-4 flex flex-col justify-between shadow-2xs">
                <div className="flex items-center justify-between text-gray-500 text-xs font-medium">
                  <span>On Leave</span>
                  <CalendarDays
                    size={15}
                    className="text-purple-500 shrink-0"
                  />
                </div>
                <p className="text-xl font-semibold text-gray-900 my-0.5 leading-snug">
                  {loadingStats ? "..." : (stats?.onLeaveCount ?? 0)}
                </p>
                <p className="text-[10px] text-gray-500 leading-tight">
                  Currently away
                </p>
              </div>

              {/* Card 4: Monthly Spend */}
              <div className="bg-white border border-gray-200 rounded-xl py-2.5 px-4 flex flex-col justify-between shadow-2xs">
                <div className="flex items-center justify-between text-gray-500 text-xs font-medium">
                  <span>Monthly Spend</span>
                  <FiTrendingUp size={15} className="text-green-600 shrink-0" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 my-0.5 leading-snug">
                  {loadingStats
                    ? "₦0"
                    : `₦${((stats?.thisMonthExpenses ?? 0) / 1000000).toFixed(1)}M`}
                </h3>
                <p
                  className={`text-[11px] font-medium leading-tight ${
                    (stats?.percentageChangeFromLastMonth ?? 0) < 0
                      ? "text-rose-600"
                      : "text-green-600"
                  }`}
                >
                  {stats?.percentageChangeFromLastMonth != null
                    ? `${stats.percentageChangeFromLastMonth > 0 ? "+" : ""}${stats.percentageChangeFromLastMonth.toFixed(1)}% vs last month`
                    : "+0% vs last month"}
                </p>
              </div>
            </div>

            {/* ================= QUICK ACTIONS (Wider & Shorter) ================= */}
            <div>
              <h3 className="text-sm font-semibold text-gray-900 mb-2">
                Quick Actions
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3">
                {quickActions.map((action) => (
                  <button
                    key={action.title}
                    onClick={() => navigate(action.path)}
                    className="flex flex-col items-center gap-1 py-2 px-3 bg-white border border-gray-200 rounded-xl hover:border-[#1b1f6e] hover:shadow-sm transition-all group cursor-pointer"
                  >
                    <div className="w-7 h-7 rounded-lg flex items-center justify-center bg-slate-100">
                      <action.icon
                        size={16}
                        className={`${action.color} group-hover:scale-105 transition-transform`}
                      />
                    </div>
                    <span className="text-[11px] font-medium text-gray-700 group-hover:text-[#1b1f6e] text-center leading-tight">
                      {action.title}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* ================= LOWER SECTION ================= */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 items-stretch">
              {/* Left Column: Pending Approvals (Stretches down to bottom) */}
              <div className="lg:col-span-2 bg-white border border-gray-200 rounded-xl shadow-2xs flex flex-col h-full">
                <div className="px-4 py-3 border-b border-gray-100 flex items-center justify-between shrink-0">
                  <h3 className="text-sm font-semibold text-gray-900">
                    Pending Approvals
                  </h3>

                  <button
                    onClick={() => navigate("/approvals")}
                    className="text-xs text-[#1b1f6e] font-medium hover:underline cursor-pointer"
                  >
                    View all
                  </button>
                </div>

                <div className="divide-y divide-gray-100 flex-1 flex flex-col justify-center">
                  {pendingApprovals.length > 0 ? (
                    pendingApprovals.slice(0, 6).map((item, idx) => (
                      <div
                        key={item.id ?? idx}
                        className="px-4 py-2.5 flex items-center justify-between gap-3 hover:bg-slate-50/70 transition-colors"
                      >
                        <div className="min-w-0">
                          <p className="text-sm font-medium text-gray-900 truncate">
                            {item.title ||
                              item.description ||
                              item.requestType ||
                              "Approval Request"}
                          </p>
                          <p className="text-xs text-gray-500 truncate">
                            {item.requesterName || item.userName || "Employee"}
                            {item.department ? ` • ${item.department}` : ""}
                          </p>
                        </div>

                        <div className="text-right shrink-0">
                          {item.amount != null && (
                            <p className="text-sm font-semibold text-gray-900">
                              ₦{Number(item.amount).toLocaleString()}
                            </p>
                          )}
                          <span className="inline-block mt-0.5 px-2 py-0.5 rounded-full text-[11px] font-medium bg-amber-50 text-amber-700 border border-amber-200">
                            {item.status || "Pending"}
                          </span>
                        </div>
                      </div>
                    ))
                  ) : (
                    <p className="text-sm text-gray-500 text-center py-10">
                      No pending approvals
                    </p>
                  )}
                </div>
              </div>

              {/* Right Column: Compact Recent Activity + Compact Top Categories */}
              <div className="space-y-3 flex flex-col justify-between">
                {/* Recent Activity Card (Slightly more compact) */}
                <div className="bg-white border border-gray-200 rounded-xl shadow-2xs p-3">
                  <h3 className="text-xs font-semibold text-gray-900 mb-2">
                    Recent Activity
                  </h3>

                  {recentActivities.length > 0 ? (
                    <div className="divide-y divide-gray-100">
                      {recentActivities.slice(0, 5).map((item, idx) => (
                        <div
                          key={idx}
                          className="flex items-center justify-between gap-2 py-1.5 first:pt-0 last:pb-0"
                        >
                          <div className="min-w-0">
                            <p className="text-xs font-medium text-gray-900 leading-tight truncate">
                              {item.name}
                            </p>
                            <p className="text-[11px] text-gray-500 leading-tight truncate">
                              {item.request}
                            </p>
                          </div>
                          <span
                            className={`shrink-0 px-2 py-0.5 rounded-full text-[10px] font-medium whitespace-nowrap ${getStatusBadgeClass(
                              item.status,
                            )}`}
                          >
                            {item.status}
                          </span>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-xs text-gray-500 text-center py-3">
                      No recent activity
                    </p>
                  )}
                </div>

                {/* Top Categories Card (Slightly more compact) */}
                <div className="bg-white border border-gray-200 rounded-xl shadow-2xs p-3">
                  <h3 className="text-xs font-semibold text-gray-900 mb-2">
                    Top Categories
                  </h3>

                  {topCategories.length > 0 ? (
                    <div className="space-y-2">
                      {topCategories.map((cat, idx) => (
                        <div key={idx} className="space-y-1">
                          <div className="flex items-center justify-between text-[11px]">
                            <span className="font-medium text-gray-700">
                              {cat.name}
                            </span>
                            <span className="text-gray-500 font-medium">
                              {cat.amount}
                            </span>
                          </div>
                          <div className="w-full bg-gray-100 h-1.5 rounded-full overflow-hidden">
                            <div
                              className="bg-[#1B1F6E] h-full rounded-full transition-all duration-500"
                              style={{ width: `${cat.percentage}%` }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-xs text-gray-500 text-center py-3">
                      No category data available
                    </p>
                  )}
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default Dashboard;

"use client";

import Link from "next/link";
import { useState } from "react";

// Mock data for connected mode
const mockUser = {
  name: "สมชาย",
  email: "somchai@email.com",
  plan: "Pro",
  connectedAccounts: 2,
};

const mockStats = {
  totalMonthly: 2547,
  totalYearly: 30564,
  potentialSavings: 10188,
  subscriptionCount: 8,
  changeFromLastMonth: 200,
  newThisMonth: 1,
};

const mockSubscriptions = [
  {
    id: 1,
    name: "Netflix",
    icon: "N",
    gradient: "from-red-500 to-red-600",
    amount: 419,
    billingCycle: "monthly",
    nextBilling: "15 ม.ค. 2025",
    status: "active",
    category: "Streaming",
    lastCharged: "15 ธ.ค. 2024",
    usageScore: 85,
  },
  {
    id: 2,
    name: "Spotify Premium",
    icon: "S",
    gradient: "from-green-500 to-green-600",
    amount: 129,
    billingCycle: "monthly",
    nextBilling: "20 ม.ค. 2025",
    status: "active",
    category: "Music",
    lastCharged: "20 ธ.ค. 2024",
    usageScore: 92,
  },
  {
    id: 3,
    name: "YouTube Premium",
    icon: "Y",
    gradient: "from-red-600 to-red-700",
    amount: 359,
    billingCycle: "monthly",
    nextBilling: "5 ม.ค. 2025",
    status: "warning",
    category: "Streaming",
    lastCharged: "5 ธ.ค. 2024",
    usageScore: 25,
    warning: "ใช้งานน้อย อาจซ้ำซ้อนกับ Netflix",
  },
  {
    id: 4,
    name: "iCloud+ 200GB",
    icon: "i",
    gradient: "from-blue-400 to-blue-500",
    amount: 99,
    billingCycle: "monthly",
    nextBilling: "1 ม.ค. 2025",
    status: "active",
    category: "Cloud Storage",
    lastCharged: "1 ธ.ค. 2024",
    usageScore: 78,
  },
  {
    id: 5,
    name: "Adobe Creative Cloud",
    icon: "A",
    gradient: "from-purple-500 to-pink-500",
    amount: 599,
    billingCycle: "monthly",
    nextBilling: "10 ม.ค. 2025",
    status: "danger",
    category: "Software",
    lastCharged: "10 ธ.ค. 2024",
    usageScore: 5,
    warning: "ไม่ได้ใช้งานมา 3 เดือน",
  },
  {
    id: 6,
    name: "Microsoft 365",
    icon: "M",
    gradient: "from-blue-500 to-blue-600",
    amount: 242,
    billingCycle: "monthly",
    nextBilling: "25 ม.ค. 2025",
    status: "warning",
    category: "Software",
    lastCharged: "25 ธ.ค. 2024",
    usageScore: 35,
    warning: "ใช้แค่ Word อาจใช้ Google Docs แทนได้",
  },
  {
    id: 7,
    name: "ChatGPT Plus",
    icon: "G",
    gradient: "from-emerald-500 to-teal-500",
    amount: 700,
    billingCycle: "monthly",
    nextBilling: "28 ม.ค. 2025",
    status: "new",
    category: "AI Tools",
    lastCharged: "28 ธ.ค. 2024",
    usageScore: 90,
    isNew: true,
  },
  {
    id: 8,
    name: "Canva Pro",
    icon: "C",
    gradient: "from-cyan-500 to-blue-500",
    amount: 0,
    billingCycle: "yearly",
    nextBilling: "15 มี.ค. 2025",
    status: "active",
    category: "Design",
    lastCharged: "15 มี.ค. 2024",
    usageScore: 65,
    yearlyAmount: 3290,
  },
];

const mockAlerts = [
  {
    id: 1,
    type: "new",
    title: "พบ Subscription ใหม่",
    message: "ChatGPT Plus - 700 บาท/เดือน",
    time: "2 วันที่แล้ว",
    isRead: false,
  },
  {
    id: 2,
    type: "warning",
    title: "ตรวจพบการใช้งานต่ำ",
    message: "Adobe Creative Cloud ไม่ได้ใช้งานมา 3 เดือน",
    time: "1 สัปดาห์ที่แล้ว",
    isRead: false,
  },
  {
    id: 3,
    type: "info",
    title: "Sync สำเร็จ",
    message: "อัปเดตข้อมูลจาก SCB เรียบร้อย",
    time: "วันนี้ 06:00",
    isRead: true,
  },
];

const mockConnectedAccounts = [
  {
    id: 1,
    bank: "SCB",
    name: "ธนาคารไทยพาณิชย์",
    accountType: "บัตรเครดิต",
    lastSync: "วันนี้ 06:00",
    status: "connected",
  },
  {
    id: 2,
    bank: "KBank",
    name: "ธนาคารกสิกรไทย",
    accountType: "บัตรเครดิต",
    lastSync: "วันนี้ 06:00",
    status: "connected",
  },
];

export default function DashboardPage() {
  const [selectedPeriod, setSelectedPeriod] = useState<"month" | "year">("month");
  const [showAlerts, setShowAlerts] = useState(false);

  const getStatusConfig = (status: string) => {
    switch (status) {
      case "active":
        return { bg: "bg-emerald-50", text: "text-emerald-700", label: "ใช้งานปกติ" };
      case "warning":
        return { bg: "bg-amber-50", text: "text-amber-700", label: "ควรพิจารณา" };
      case "danger":
        return { bg: "bg-red-50", text: "text-red-700", label: "แนะนำยกเลิก" };
      case "new":
        return { bg: "bg-blue-50", text: "text-blue-700", label: "ใหม่" };
      default:
        return { bg: "bg-gray-50", text: "text-gray-700", label: status };
    }
  };

  const unreadAlerts = mockAlerts.filter((a) => !a.isRead).length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-indigo-50">
      {/* Dashboard Header */}
      <div className="bg-white/80 backdrop-blur-xl border-b border-gray-100 sticky top-16 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h1 className="text-2xl font-bold text-gray-800">
                สวัสดี, {mockUser.name} 👋
              </h1>
              <p className="text-gray-500 text-sm mt-1">
                อัปเดตล่าสุด: วันนี้ 06:00 น.
              </p>
            </div>
            <div className="flex items-center gap-3">
              {/* Alert Button */}
              <button
                onClick={() => setShowAlerts(!showAlerts)}
                className="relative p-2.5 bg-white rounded-xl border border-gray-200 hover:bg-gray-50 transition-all"
              >
                <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                </svg>
                {unreadAlerts > 0 && (
                  <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
                    {unreadAlerts}
                  </span>
                )}
              </button>

              {/* Add Account Button */}
              <Link
                href="/dashboard/connect"
                className="px-4 py-2.5 bg-white rounded-xl border border-gray-200 hover:bg-gray-50 transition-all text-sm font-medium text-gray-700 flex items-center gap-2"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
                เชื่อมบัญชี
              </Link>

              {/* Quick Scan Button */}
              <Link
                href="/upload"
                className="px-4 py-2.5 btn-primary text-white rounded-xl text-sm font-medium flex items-center gap-2"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
                </svg>
                Quick Scan
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Alerts Dropdown */}
      {showAlerts && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-4 animate-slide-up">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-gray-800">การแจ้งเตือน</h3>
              <button className="text-sm text-indigo-600 hover:text-indigo-700">
                ทำเครื่องหมายอ่านแล้วทั้งหมด
              </button>
            </div>
            <div className="space-y-3">
              {mockAlerts.map((alert) => (
                <div
                  key={alert.id}
                  className={`p-3 rounded-xl flex items-start gap-3 ${
                    alert.isRead ? "bg-gray-50" : "bg-indigo-50"
                  }`}
                >
                  <div
                    className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${
                      alert.type === "new"
                        ? "bg-blue-100 text-blue-600"
                        : alert.type === "warning"
                        ? "bg-amber-100 text-amber-600"
                        : "bg-gray-100 text-gray-600"
                    }`}
                  >
                    {alert.type === "new" && (
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                      </svg>
                    )}
                    {alert.type === "warning" && (
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                      </svg>
                    )}
                    {alert.type === "info" && (
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    )}
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-gray-800 text-sm">{alert.title}</p>
                    <p className="text-gray-500 text-sm">{alert.message}</p>
                    <p className="text-gray-400 text-xs mt-1">{alert.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
          {/* Total Monthly */}
          <div className="bg-white/80 backdrop-blur-xl rounded-2xl p-6 border border-white/50 shadow-lg hover:shadow-xl transition-all">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-gradient-to-br from-indigo-500 to-purple-500 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-200">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <span className={`text-sm font-medium flex items-center gap-1 ${mockStats.changeFromLastMonth > 0 ? "text-red-500" : "text-emerald-500"}`}>
                {mockStats.changeFromLastMonth > 0 ? "+" : ""}{mockStats.changeFromLastMonth}
                <svg className={`w-4 h-4 ${mockStats.changeFromLastMonth > 0 ? "" : "rotate-180"}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
                </svg>
              </span>
            </div>
            <div className="text-3xl font-bold text-gray-800">
              {mockStats.totalMonthly.toLocaleString()}
              <span className="text-lg font-normal text-gray-400 ml-1">บาท</span>
            </div>
            <p className="text-sm text-gray-500 mt-1">ค่าใช้จ่ายเดือนนี้</p>
          </div>

          {/* Total Subscriptions */}
          <div className="bg-white/80 backdrop-blur-xl rounded-2xl p-6 border border-white/50 shadow-lg hover:shadow-xl transition-all">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center shadow-lg shadow-blue-200">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                </svg>
              </div>
              {mockStats.newThisMonth > 0 && (
                <span className="text-sm font-medium text-blue-500 flex items-center gap-1">
                  +{mockStats.newThisMonth} ใหม่
                </span>
              )}
            </div>
            <div className="text-3xl font-bold text-gray-800">
              {mockStats.subscriptionCount}
              <span className="text-lg font-normal text-gray-400 ml-1">รายการ</span>
            </div>
            <p className="text-sm text-gray-500 mt-1">Subscription ทั้งหมด</p>
          </div>

          {/* Potential Savings */}
          <div className="bg-gradient-to-br from-emerald-500 to-teal-500 rounded-2xl p-6 shadow-lg shadow-emerald-200 hover:shadow-xl transition-all relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2"></div>
            <div className="relative z-10">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                  </svg>
                </div>
              </div>
              <div className="text-3xl font-bold text-white">
                {mockStats.potentialSavings.toLocaleString()}
                <span className="text-lg font-normal text-white/80 ml-1">บาท</span>
              </div>
              <p className="text-sm text-white/80 mt-1">ประหยัดได้ต่อปี</p>
            </div>
          </div>

          {/* Connected Accounts */}
          <div className="bg-white/80 backdrop-blur-xl rounded-2xl p-6 border border-white/50 shadow-lg hover:shadow-xl transition-all">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-gradient-to-br from-amber-400 to-orange-500 rounded-xl flex items-center justify-center shadow-lg shadow-amber-200">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
                </svg>
              </div>
              <span className="text-sm font-medium text-emerald-500">Synced</span>
            </div>
            <div className="text-3xl font-bold text-gray-800">
              {mockUser.connectedAccounts}
              <span className="text-lg font-normal text-gray-400 ml-1">บัญชี</span>
            </div>
            <p className="text-sm text-gray-500 mt-1">เชื่อมต่อแล้ว</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Subscription List */}
          <div className="lg:col-span-2">
            <div className="bg-white/80 backdrop-blur-xl rounded-2xl border border-white/50 shadow-lg overflow-hidden">
              <div className="p-6 border-b border-gray-100">
                <div className="flex items-center justify-between">
                  <h2 className="text-xl font-bold text-gray-800">Subscriptions ของคุณ</h2>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setSelectedPeriod("month")}
                      className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
                        selectedPeriod === "month"
                          ? "bg-gray-800 text-white"
                          : "text-gray-500 hover:bg-gray-100"
                      }`}
                    >
                      รายเดือน
                    </button>
                    <button
                      onClick={() => setSelectedPeriod("year")}
                      className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
                        selectedPeriod === "year"
                          ? "bg-gray-800 text-white"
                          : "text-gray-500 hover:bg-gray-100"
                      }`}
                    >
                      รายปี
                    </button>
                  </div>
                </div>
              </div>

              <div className="divide-y divide-gray-100">
                {mockSubscriptions.map((sub) => {
                  const statusConfig = getStatusConfig(sub.status);
                  return (
                    <Link
                      key={sub.id}
                      href={`/dashboard/subscription/${sub.id}`}
                      className="p-5 flex items-center justify-between hover:bg-gray-50/50 transition-all group"
                    >
                      <div className="flex items-center gap-4">
                        <div className={`w-12 h-12 bg-gradient-to-br ${sub.gradient} rounded-xl flex items-center justify-center shadow-lg relative`}>
                          <span className="text-lg font-bold text-white">{sub.icon}</span>
                          {sub.isNew && (
                            <span className="absolute -top-1 -right-1 w-4 h-4 bg-blue-500 rounded-full border-2 border-white"></span>
                          )}
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="font-semibold text-gray-800">{sub.name}</span>
                            <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${statusConfig.bg} ${statusConfig.text}`}>
                              {statusConfig.label}
                            </span>
                          </div>
                          <div className="flex items-center gap-3 mt-1">
                            <span className="text-sm text-gray-500">{sub.category}</span>
                            <span className="text-gray-300">•</span>
                            <span className="text-sm text-gray-500">ถัดไป: {sub.nextBilling}</span>
                          </div>
                          {sub.warning && (
                            <p className="text-xs text-amber-600 mt-1 flex items-center gap-1">
                              <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                              </svg>
                              {sub.warning}
                            </p>
                          )}
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        <div className="text-right">
                          <div className="font-bold text-gray-800">
                            {sub.billingCycle === "yearly"
                              ? `${sub.yearlyAmount?.toLocaleString()} บาท`
                              : `${sub.amount.toLocaleString()} บาท`}
                          </div>
                          <div className="text-xs text-gray-400">
                            {sub.billingCycle === "yearly" ? "ต่อปี" : "ต่อเดือน"}
                          </div>
                        </div>
                        {/* Usage Score */}
                        <div className="w-12 h-12 relative">
                          <svg className="w-12 h-12 transform -rotate-90">
                            <circle
                              cx="24"
                              cy="24"
                              r="20"
                              stroke="#e5e7eb"
                              strokeWidth="4"
                              fill="none"
                            />
                            <circle
                              cx="24"
                              cy="24"
                              r="20"
                              stroke={sub.usageScore >= 70 ? "#10b981" : sub.usageScore >= 40 ? "#f59e0b" : "#ef4444"}
                              strokeWidth="4"
                              fill="none"
                              strokeDasharray={`${(sub.usageScore / 100) * 125.6} 125.6`}
                            />
                          </svg>
                          <span className="absolute inset-0 flex items-center justify-center text-xs font-medium text-gray-600">
                            {sub.usageScore}%
                          </span>
                        </div>
                        <svg className="w-5 h-5 text-gray-300 group-hover:text-gray-400 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Connected Accounts */}
            <div className="bg-white/80 backdrop-blur-xl rounded-2xl border border-white/50 shadow-lg p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-bold text-gray-800">บัญชีที่เชื่อมต่อ</h3>
                <Link href="/dashboard/connect" className="text-sm text-indigo-600 hover:text-indigo-700">
                  จัดการ
                </Link>
              </div>
              <div className="space-y-3">
                {mockConnectedAccounts.map((account) => (
                  <div key={account.id} className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
                    <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center shadow-sm">
                      <span className="text-sm font-bold text-gray-600">{account.bank}</span>
                    </div>
                    <div className="flex-1">
                      <p className="font-medium text-gray-800 text-sm">{account.name}</p>
                      <p className="text-xs text-gray-500">{account.accountType}</p>
                    </div>
                    <div className="flex items-center gap-1 text-emerald-500">
                      <span className="w-2 h-2 bg-emerald-500 rounded-full"></span>
                      <span className="text-xs">Synced</span>
                    </div>
                  </div>
                ))}
                <Link
                  href="/dashboard/connect"
                  className="flex items-center justify-center gap-2 p-3 border-2 border-dashed border-gray-200 rounded-xl text-gray-500 hover:text-indigo-600 hover:border-indigo-300 transition-all"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                  </svg>
                  <span className="text-sm font-medium">เพิ่มบัญชีใหม่</span>
                </Link>
              </div>
            </div>

            {/* Upcoming Charges */}
            <div className="bg-white/80 backdrop-blur-xl rounded-2xl border border-white/50 shadow-lg p-6">
              <h3 className="font-bold text-gray-800 mb-4">การเรียกเก็บเงินที่จะถึง</h3>
              <div className="space-y-3">
                {mockSubscriptions
                  .filter((s) => s.billingCycle === "monthly")
                  .slice(0, 4)
                  .sort((a, b) => new Date(a.nextBilling).getTime() - new Date(b.nextBilling).getTime())
                  .map((sub) => (
                    <div key={sub.id} className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className={`w-8 h-8 bg-gradient-to-br ${sub.gradient} rounded-lg flex items-center justify-center`}>
                          <span className="text-xs font-bold text-white">{sub.icon}</span>
                        </div>
                        <div>
                          <p className="text-sm font-medium text-gray-800">{sub.name}</p>
                          <p className="text-xs text-gray-500">{sub.nextBilling}</p>
                        </div>
                      </div>
                      <span className="text-sm font-medium text-gray-800">{sub.amount} บาท</span>
                    </div>
                  ))}
              </div>
            </div>

            {/* Tips */}
            <div className="bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl p-6 text-white relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2"></div>
              <div className="relative z-10">
                <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center mb-4">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                  </svg>
                </div>
                <h4 className="font-bold mb-2">เคล็ดลับประหยัดเงิน</h4>
                <p className="text-sm text-white/80 mb-4">
                  Adobe Creative Cloud ไม่ได้ใช้มา 3 เดือน ยกเลิกเพื่อประหยัด 7,188 บาท/ปี
                </p>
                <button className="text-sm font-medium bg-white/20 hover:bg-white/30 px-4 py-2 rounded-lg transition-all">
                  ดูวิธียกเลิก
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

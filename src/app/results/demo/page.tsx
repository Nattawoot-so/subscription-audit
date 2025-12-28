"use client";

import Link from "next/link";
import { useState, useEffect } from "react";

const mockData = {
  summary: {
    totalMonthly: 1847,
    totalYearly: 22164,
    potentialSavings: 7188,
    subscriptionCount: 5,
  },
  subscriptions: [
    {
      id: 1,
      name: "Netflix",
      category: "Streaming",
      amount: 419,
      status: "keep",
      icon: "N",
      gradient: "from-red-500 to-red-600",
    },
    {
      id: 2,
      name: "Spotify Premium",
      category: "Music",
      amount: 129,
      status: "keep",
      icon: "S",
      gradient: "from-green-500 to-green-600",
    },
    {
      id: 3,
      name: "YouTube Premium",
      category: "Streaming",
      amount: 359,
      status: "consider",
      reason: "ซ้ำซ้อนกับ Netflix อาจไม่จำเป็น",
      icon: "Y",
      gradient: "from-red-600 to-red-700",
    },
    {
      id: 4,
      name: "iCloud+ 200GB",
      category: "Cloud Storage",
      amount: 99,
      status: "keep",
      icon: "i",
      gradient: "from-blue-400 to-blue-500",
    },
    {
      id: 5,
      name: "Adobe Creative Cloud",
      category: "Software",
      amount: 599,
      status: "cancel",
      reason: "ไม่ได้ใช้งานมา 3 เดือนแล้ว",
      icon: "A",
      gradient: "from-purple-500 to-pink-500",
    },
    {
      id: 6,
      name: "Microsoft 365",
      category: "Software",
      amount: 242,
      status: "consider",
      reason: "ใช้แค่ Word อาจใช้ Google Docs แทนได้",
      icon: "M",
      gradient: "from-blue-500 to-blue-600",
    },
  ],
};

const statusConfig = {
  keep: {
    bg: "bg-emerald-50",
    border: "border-emerald-200",
    text: "text-emerald-700",
    label: "เก็บไว้",
    icon: (
      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
        <path
          fillRule="evenodd"
          d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
          clipRule="evenodd"
        />
      </svg>
    ),
  },
  consider: {
    bg: "bg-amber-50",
    border: "border-amber-200",
    text: "text-amber-700",
    label: "พิจารณา",
    icon: (
      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
        <path
          fillRule="evenodd"
          d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z"
          clipRule="evenodd"
        />
      </svg>
    ),
  },
  cancel: {
    bg: "bg-red-50",
    border: "border-red-200",
    text: "text-red-700",
    label: "ควรยกเลิก",
    icon: (
      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
        <path
          fillRule="evenodd"
          d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
          clipRule="evenodd"
        />
      </svg>
    ),
  },
};

export default function ResultsPage() {
  const [filter, setFilter] = useState("all");
  const [showContent, setShowContent] = useState(false);
  const [expandedCard, setExpandedCard] = useState<number | null>(null);

  useEffect(() => {
    setShowContent(true);
  }, []);

  const filteredSubs =
    filter === "all"
      ? mockData.subscriptions
      : mockData.subscriptions.filter((s) => s.status === filter);

  const cancelCount = mockData.subscriptions.filter(
    (s) => s.status === "cancel"
  ).length;
  const considerCount = mockData.subscriptions.filter(
    (s) => s.status === "consider"
  ).length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-indigo-50 py-8 px-4 relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-20 right-20 w-96 h-96 bg-emerald-100 rounded-full mix-blend-multiply filter blur-3xl opacity-40 animate-float"></div>
      <div className="absolute bottom-40 left-20 w-96 h-96 bg-indigo-100 rounded-full mix-blend-multiply filter blur-3xl opacity-40 animate-float-delay"></div>

      <div className="max-w-5xl mx-auto relative z-10">
        {/* Header */}
        <div
          className={`text-center mb-10 transition-all duration-700 ${
            showContent
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-4"
          }`}
        >
          <div className="inline-flex items-center gap-2 bg-emerald-100 text-emerald-700 px-4 py-2 rounded-full text-sm font-medium mb-4">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
              <path
                fillRule="evenodd"
                d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                clipRule="evenodd"
              />
            </svg>
            วิเคราะห์เสร็จสิ้น
          </div>
          <h1 className="text-4xl font-bold text-gray-800 mb-3">
            ผลการวิเคราะห์ Statement
          </h1>
          <p className="text-gray-500 text-lg">
            พบ{" "}
            <span className="font-semibold text-indigo-600">
              {mockData.subscriptions.length}
            </span>{" "}
            subscription ใน statement ของคุณ
          </p>
        </div>

        {/* Summary Cards */}
        <div
          className={`grid grid-cols-1 md:grid-cols-3 gap-5 mb-10 transition-all duration-700 delay-100 ${
            showContent
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-4"
          }`}
        >
          {/* Monthly Total */}
          <div className="bg-white/80 backdrop-blur-xl rounded-2xl p-6 border border-white/50 shadow-lg hover:shadow-xl transition-shadow">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-gradient-to-br from-indigo-500 to-purple-500 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-200">
                <svg
                  className="w-6 h-6 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                  />
                </svg>
              </div>
              <span className="text-xs font-medium text-gray-400 uppercase tracking-wider">
                ต่อเดือน
              </span>
            </div>
            <div className="text-3xl font-bold text-gray-800">
              {mockData.summary.totalMonthly.toLocaleString()}
              <span className="text-lg font-normal text-gray-400 ml-1">
                บาท
              </span>
            </div>
            <p className="text-sm text-gray-500 mt-2">
              ค่าใช้จ่าย subscription ทั้งหมด
            </p>
          </div>

          {/* Yearly Total */}
          <div className="bg-white/80 backdrop-blur-xl rounded-2xl p-6 border border-white/50 shadow-lg hover:shadow-xl transition-shadow">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-gradient-to-br from-amber-400 to-orange-500 rounded-xl flex items-center justify-center shadow-lg shadow-amber-200">
                <svg
                  className="w-6 h-6 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
                  />
                </svg>
              </div>
              <span className="text-xs font-medium text-gray-400 uppercase tracking-wider">
                ต่อปี
              </span>
            </div>
            <div className="text-3xl font-bold text-gray-800">
              {mockData.summary.totalYearly.toLocaleString()}
              <span className="text-lg font-normal text-gray-400 ml-1">
                บาท
              </span>
            </div>
            <p className="text-sm text-gray-500 mt-2">
              รวมทั้งปีประมาณ{" "}
              {Math.round(mockData.summary.totalYearly / 12).toLocaleString()}{" "}
              บาท x 12
            </p>
          </div>

          {/* Potential Savings */}
          <div className="bg-gradient-to-br from-emerald-500 to-teal-500 rounded-2xl p-6 shadow-lg shadow-emerald-200 hover:shadow-xl transition-shadow relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2"></div>
            <div className="relative z-10">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
                  <svg
                    className="w-6 h-6 text-white"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                </div>
                <span className="text-xs font-medium text-white/80 uppercase tracking-wider">
                  ประหยัดได้
                </span>
              </div>
              <div className="text-3xl font-bold text-white">
                {mockData.summary.potentialSavings.toLocaleString()}
                <span className="text-lg font-normal text-white/80 ml-1">
                  บาท/ปี
                </span>
              </div>
              <p className="text-sm text-white/80 mt-2">
                หากยกเลิก {cancelCount + considerCount} รายการที่แนะนำ
              </p>
            </div>
          </div>
        </div>

        {/* Alert Banner */}
        {cancelCount > 0 && (
          <div
            className={`bg-gradient-to-r from-red-50 to-orange-50 border border-red-100 rounded-2xl p-5 mb-8 flex items-center gap-4 transition-all duration-700 delay-200 ${
              showContent
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-4"
            }`}
          >
            <div className="w-12 h-12 bg-red-100 rounded-xl flex items-center justify-center flex-shrink-0">
              <svg
                className="w-6 h-6 text-red-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
                />
              </svg>
            </div>
            <div>
              <p className="font-semibold text-red-800">
                พบ {cancelCount} subscription ที่ควรยกเลิก
              </p>
              <p className="text-sm text-red-600">
                เราตรวจพบว่าคุณอาจไม่ได้ใช้งาน subscription เหล่านี้แล้ว
                สามารถประหยัดเงินได้ถึง{" "}
                {mockData.subscriptions
                  .filter((s) => s.status === "cancel")
                  .reduce((a, b) => a + b.amount, 0) * 12}{" "}
                บาท/ปี
              </p>
            </div>
          </div>
        )}

        {/* Filter Buttons */}
        <div
          className={`flex gap-3 mb-6 flex-wrap transition-all duration-700 delay-300 ${
            showContent
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-4"
          }`}
        >
          <button
            onClick={() => setFilter("all")}
            className={`px-5 py-2.5 rounded-xl font-medium transition-all ${
              filter === "all"
                ? "bg-gray-800 text-white shadow-lg"
                : "bg-white/80 text-gray-600 hover:bg-white border border-gray-200"
            }`}
          >
            ทั้งหมด ({mockData.subscriptions.length})
          </button>
          <button
            onClick={() => setFilter("keep")}
            className={`px-5 py-2.5 rounded-xl font-medium transition-all flex items-center gap-2 ${
              filter === "keep"
                ? "bg-emerald-500 text-white shadow-lg shadow-emerald-200"
                : "bg-white/80 text-gray-600 hover:bg-white border border-gray-200"
            }`}
          >
            <span
              className={`w-2 h-2 rounded-full ${
                filter === "keep" ? "bg-white" : "bg-emerald-500"
              }`}
            ></span>
            เก็บไว้ (
            {mockData.subscriptions.filter((s) => s.status === "keep").length})
          </button>
          <button
            onClick={() => setFilter("consider")}
            className={`px-5 py-2.5 rounded-xl font-medium transition-all flex items-center gap-2 ${
              filter === "consider"
                ? "bg-amber-500 text-white shadow-lg shadow-amber-200"
                : "bg-white/80 text-gray-600 hover:bg-white border border-gray-200"
            }`}
          >
            <span
              className={`w-2 h-2 rounded-full ${
                filter === "consider" ? "bg-white" : "bg-amber-500"
              }`}
            ></span>
            พิจารณา ({considerCount})
          </button>
          <button
            onClick={() => setFilter("cancel")}
            className={`px-5 py-2.5 rounded-xl font-medium transition-all flex items-center gap-2 ${
              filter === "cancel"
                ? "bg-red-500 text-white shadow-lg shadow-red-200"
                : "bg-white/80 text-gray-600 hover:bg-white border border-gray-200"
            }`}
          >
            <span
              className={`w-2 h-2 rounded-full ${
                filter === "cancel" ? "bg-white" : "bg-red-500"
              }`}
            ></span>
            ควรยกเลิก ({cancelCount})
          </button>
        </div>

        {/* Subscription List */}
        <div
          className={`space-y-4 transition-all duration-700 delay-400 ${
            showContent
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-4"
          }`}
        >
          {filteredSubs.map((sub, index) => {
            const config = statusConfig[sub.status as keyof typeof statusConfig];
            const isExpanded = expandedCard === sub.id;

            return (
              <div
                key={sub.id}
                className={`bg-white/80 backdrop-blur-xl rounded-2xl border ${
                  config.border
                } shadow-sm hover:shadow-lg transition-all duration-300 overflow-hidden`}
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div
                  className="p-5 cursor-pointer"
                  onClick={() =>
                    setExpandedCard(isExpanded ? null : sub.id)
                  }
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div
                        className={`w-14 h-14 bg-gradient-to-br ${sub.gradient} rounded-xl flex items-center justify-center shadow-lg`}
                      >
                        <span className="text-xl font-bold text-white">
                          {sub.icon}
                        </span>
                      </div>
                      <div>
                        <div className="font-semibold text-gray-800 text-lg">
                          {sub.name}
                        </div>
                        <div className="text-sm text-gray-500">
                          {sub.category}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-6">
                      <div className="text-right">
                        <div className="text-xl font-bold text-gray-800">
                          {sub.amount.toLocaleString()}{" "}
                          <span className="text-sm font-normal text-gray-400">
                            บาท
                          </span>
                        </div>
                        <div className="text-xs text-gray-400">ต่อเดือน</div>
                      </div>
                      <div
                        className={`flex items-center gap-1.5 px-4 py-2 rounded-xl ${config.bg} ${config.text} font-medium`}
                      >
                        {config.icon}
                        <span>{config.label}</span>
                      </div>
                      <svg
                        className={`w-5 h-5 text-gray-400 transition-transform ${
                          isExpanded ? "rotate-180" : ""
                        }`}
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M19 9l-7 7-7-7"
                        />
                      </svg>
                    </div>
                  </div>
                </div>

                {/* Expanded content */}
                {isExpanded && (
                  <div className="px-5 pb-5 border-t border-gray-100 pt-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <h4 className="text-sm font-medium text-gray-500 mb-2">
                          การวิเคราะห์
                        </h4>
                        {sub.reason ? (
                          <p className="text-gray-700">{sub.reason}</p>
                        ) : (
                          <p className="text-gray-700">
                            Subscription นี้มีการใช้งานอย่างสม่ำเสมอ
                            แนะนำให้เก็บไว้
                          </p>
                        )}
                        <div className="mt-3 flex items-center gap-2 text-sm text-gray-500">
                          <svg
                            className="w-4 h-4"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                            />
                          </svg>
                          <span>
                            ค่าใช้จ่ายต่อปี: {(sub.amount * 12).toLocaleString()}{" "}
                            บาท
                          </span>
                        </div>
                      </div>
                      {sub.status !== "keep" && (
                        <div className="flex items-end justify-end">
                          <button className="px-6 py-3 bg-gradient-to-r from-indigo-500 to-purple-500 text-white rounded-xl font-medium hover:shadow-lg hover:shadow-indigo-200 transition-all flex items-center gap-2">
                            <svg
                              className="w-5 h-5"
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                              />
                            </svg>
                            ดูวิธียกเลิก
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Action Buttons */}
        <div
          className={`flex flex-col sm:flex-row gap-4 mt-10 justify-center transition-all duration-700 delay-500 ${
            showContent
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-4"
          }`}
        >
          <Link
            href="/upload"
            className="px-8 py-4 bg-white/80 backdrop-blur-sm border border-gray-200 rounded-xl text-gray-700 hover:bg-white hover:shadow-lg transition-all font-medium text-center flex items-center justify-center gap-2"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12"
              />
            </svg>
            สแกน Statement ใหม่
          </Link>
          <button className="px-8 py-4 btn-primary text-white rounded-xl font-medium flex items-center justify-center gap-2">
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
              />
            </svg>
            ดาวน์โหลดรายงาน PDF
          </button>
        </div>

        {/* Pro upgrade banner */}
        <div
          className={`mt-10 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 rounded-2xl p-6 text-white relative overflow-hidden transition-all duration-700 delay-600 ${
            showContent
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-4"
          }`}
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2"></div>
          <div className="absolute bottom-0 left-0 w-32 h-32 bg-white/10 rounded-full translate-y-1/2 -translate-x-1/2"></div>
          <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-4">
            <div>
              <h3 className="text-xl font-bold mb-1">
                อัปเกรดเป็น Pro เพื่อสแกนไม่จำกัด
              </h3>
              <p className="text-white/80">
                สแกน statement ได้ทุกเดือน พร้อมรับการแจ้งเตือนอัตโนมัติ
              </p>
            </div>
            <Link
              href="/pricing"
              className="px-6 py-3 bg-white text-indigo-600 rounded-xl font-semibold hover:shadow-lg transition-all flex-shrink-0"
            >
              เริ่มต้น 99 บาท/เดือน
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

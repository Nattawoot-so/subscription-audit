"use client";

import Link from "next/link";

// Mock data
const subscriptionData: Record<string, {
  id: number;
  name: string;
  icon: string;
  gradient: string;
  amount: number;
  billingCycle: string;
  nextBilling: string;
  status: string;
  category: string;
  lastCharged: string;
  usageScore: number;
  description: string;
  website: string;
  cancelUrl: string;
  history: { date: string; amount: number; status: string }[];
  aiAnalysis: string;
  recommendation: string;
}> = {
  "1": {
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
    description: "บริการสตรีมมิ่งภาพยนตร์และซีรีส์",
    website: "https://netflix.com",
    cancelUrl: "https://netflix.com/cancelplan",
    history: [
      { date: "15 ธ.ค. 2024", amount: 419, status: "paid" },
      { date: "15 พ.ย. 2024", amount: 419, status: "paid" },
      { date: "15 ต.ค. 2024", amount: 419, status: "paid" },
      { date: "15 ก.ย. 2024", amount: 419, status: "paid" },
      { date: "15 ส.ค. 2024", amount: 419, status: "paid" },
      { date: "15 ก.ค. 2024", amount: 349, status: "paid" },
    ],
    aiAnalysis: "คุณใช้งาน Netflix อย่างสม่ำเสมอ โดยเฉลี่ยดูประมาณ 20 ชั่วโมง/สัปดาห์ มีการใช้งานทุกสัปดาห์ในช่วง 3 เดือนที่ผ่านมา",
    recommendation: "แนะนำให้เก็บ subscription นี้ไว้ เนื่องจากมีการใช้งานอย่างคุ้มค่า",
  },
  "5": {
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
    description: "ซอฟต์แวร์สำหรับงานออกแบบกราฟิก",
    website: "https://adobe.com",
    cancelUrl: "https://account.adobe.com/plans",
    history: [
      { date: "10 ธ.ค. 2024", amount: 599, status: "paid" },
      { date: "10 พ.ย. 2024", amount: 599, status: "paid" },
      { date: "10 ต.ค. 2024", amount: 599, status: "paid" },
      { date: "10 ก.ย. 2024", amount: 599, status: "paid" },
      { date: "10 ส.ค. 2024", amount: 599, status: "paid" },
      { date: "10 ก.ค. 2024", amount: 599, status: "paid" },
    ],
    aiAnalysis: "ไม่พบการใช้งาน Adobe Creative Cloud ในช่วง 3 เดือนที่ผ่านมา คุณได้จ่ายไปแล้ว 1,797 บาท โดยไม่ได้ใช้งาน",
    recommendation: "แนะนำให้ยกเลิก subscription นี้ เพื่อประหยัดเงิน 7,188 บาท/ปี หากต้องการใช้งานในอนาคต สามารถสมัครใหม่ได้ตลอดเวลา",
  },
};

export default function SubscriptionDetail({ id }: { id: string }) {
  const sub = subscriptionData[id] || subscriptionData["1"];

  const getStatusConfig = (status: string) => {
    switch (status) {
      case "active":
        return { bg: "bg-emerald-50", text: "text-emerald-700", border: "border-emerald-200", label: "ใช้งานปกติ" };
      case "warning":
        return { bg: "bg-amber-50", text: "text-amber-700", border: "border-amber-200", label: "ควรพิจารณา" };
      case "danger":
        return { bg: "bg-red-50", text: "text-red-700", border: "border-red-200", label: "แนะนำยกเลิก" };
      default:
        return { bg: "bg-gray-50", text: "text-gray-700", border: "border-gray-200", label: status };
    }
  };

  const statusConfig = getStatusConfig(sub.status);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-indigo-50 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Back Button */}
        <Link
          href="/dashboard"
          className="inline-flex items-center gap-2 text-gray-500 hover:text-gray-700 mb-6"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          กลับไป Dashboard
        </Link>

        {/* Header Card */}
        <div className={`bg-white/80 backdrop-blur-xl rounded-2xl border ${statusConfig.border} shadow-lg p-6 mb-6`}>
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div className="flex items-center gap-4">
              <div className={`w-16 h-16 bg-gradient-to-br ${sub.gradient} rounded-2xl flex items-center justify-center shadow-lg`}>
                <span className="text-2xl font-bold text-white">{sub.icon}</span>
              </div>
              <div>
                <div className="flex items-center gap-3">
                  <h1 className="text-2xl font-bold text-gray-800">{sub.name}</h1>
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${statusConfig.bg} ${statusConfig.text}`}>
                    {statusConfig.label}
                  </span>
                </div>
                <p className="text-gray-500">{sub.description}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <a
                href={sub.website}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2.5 bg-white border border-gray-200 rounded-xl text-gray-700 hover:bg-gray-50 transition-all text-sm font-medium"
              >
                เปิดเว็บไซต์
              </a>
              {sub.status === "danger" || sub.status === "warning" ? (
                <a
                  href={sub.cancelUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2.5 bg-red-500 text-white rounded-xl hover:bg-red-600 transition-all text-sm font-medium"
                >
                  ยกเลิก Subscription
                </a>
              ) : (
                <button className="px-4 py-2.5 btn-primary text-white rounded-xl text-sm font-medium">
                  จัดการ
                </button>
              )}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Stats */}
            <div className="grid grid-cols-3 gap-4">
              <div className="bg-white/80 backdrop-blur-xl rounded-xl p-4 border border-white/50 shadow-lg text-center">
                <div className="text-2xl font-bold text-gray-800">{sub.amount}</div>
                <div className="text-sm text-gray-500">บาท/{sub.billingCycle === "monthly" ? "เดือน" : "ปี"}</div>
              </div>
              <div className="bg-white/80 backdrop-blur-xl rounded-xl p-4 border border-white/50 shadow-lg text-center">
                <div className="text-2xl font-bold text-gray-800">{sub.amount * 12}</div>
                <div className="text-sm text-gray-500">บาท/ปี</div>
              </div>
              <div className="bg-white/80 backdrop-blur-xl rounded-xl p-4 border border-white/50 shadow-lg text-center">
                <div className={`text-2xl font-bold ${sub.usageScore >= 70 ? "text-emerald-600" : sub.usageScore >= 40 ? "text-amber-600" : "text-red-600"}`}>
                  {sub.usageScore}%
                </div>
                <div className="text-sm text-gray-500">การใช้งาน</div>
              </div>
            </div>

            {/* AI Analysis */}
            <div className={`${statusConfig.bg} rounded-2xl p-6 border ${statusConfig.border}`}>
              <div className="flex items-start gap-4">
                <div className={`w-12 h-12 ${sub.status === "danger" ? "bg-red-100" : sub.status === "warning" ? "bg-amber-100" : "bg-emerald-100"} rounded-xl flex items-center justify-center flex-shrink-0`}>
                  <svg className={`w-6 h-6 ${sub.status === "danger" ? "text-red-600" : sub.status === "warning" ? "text-amber-600" : "text-emerald-600"}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                  </svg>
                </div>
                <div>
                  <h3 className={`font-bold ${statusConfig.text} mb-2`}>AI Analysis</h3>
                  <p className="text-gray-700 mb-3">{sub.aiAnalysis}</p>
                  <p className={`font-medium ${statusConfig.text}`}>{sub.recommendation}</p>
                </div>
              </div>
            </div>

            {/* Payment History */}
            <div className="bg-white/80 backdrop-blur-xl rounded-2xl border border-white/50 shadow-lg overflow-hidden">
              <div className="p-6 border-b border-gray-100">
                <h2 className="text-lg font-bold text-gray-800">ประวัติการชำระเงิน</h2>
              </div>
              <div className="divide-y divide-gray-100">
                {sub.history.map((item, index) => (
                  <div key={index} className="p-4 flex items-center justify-between hover:bg-gray-50/50">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center">
                        <svg className="w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                        </svg>
                      </div>
                      <div>
                        <p className="font-medium text-gray-800">{item.date}</p>
                        <p className="text-sm text-gray-500">{sub.name}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <span className="font-bold text-gray-800">{item.amount} บาท</span>
                      <span className="px-2 py-1 bg-emerald-50 text-emerald-700 rounded-lg text-xs font-medium">
                        ชำระแล้ว
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Details */}
            <div className="bg-white/80 backdrop-blur-xl rounded-2xl border border-white/50 shadow-lg p-6">
              <h3 className="font-bold text-gray-800 mb-4">รายละเอียด</h3>
              <div className="space-y-4">
                <div className="flex justify-between">
                  <span className="text-gray-500">หมวดหมู่</span>
                  <span className="font-medium text-gray-800">{sub.category}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">รอบบิล</span>
                  <span className="font-medium text-gray-800">{sub.billingCycle === "monthly" ? "รายเดือน" : "รายปี"}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">บิลถัดไป</span>
                  <span className="font-medium text-gray-800">{sub.nextBilling}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">ชำระล่าสุด</span>
                  <span className="font-medium text-gray-800">{sub.lastCharged}</span>
                </div>
              </div>
            </div>

            {/* Usage Score */}
            <div className="bg-white/80 backdrop-blur-xl rounded-2xl border border-white/50 shadow-lg p-6">
              <h3 className="font-bold text-gray-800 mb-4">คะแนนการใช้งาน</h3>
              <div className="flex items-center justify-center mb-4">
                <div className="relative w-32 h-32">
                  <svg className="w-32 h-32 transform -rotate-90">
                    <circle
                      cx="64"
                      cy="64"
                      r="56"
                      stroke="#e5e7eb"
                      strokeWidth="12"
                      fill="none"
                    />
                    <circle
                      cx="64"
                      cy="64"
                      r="56"
                      stroke={sub.usageScore >= 70 ? "#10b981" : sub.usageScore >= 40 ? "#f59e0b" : "#ef4444"}
                      strokeWidth="12"
                      fill="none"
                      strokeDasharray={`${(sub.usageScore / 100) * 351.86} 351.86`}
                      strokeLinecap="round"
                    />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className={`text-3xl font-bold ${sub.usageScore >= 70 ? "text-emerald-600" : sub.usageScore >= 40 ? "text-amber-600" : "text-red-600"}`}>
                      {sub.usageScore}%
                    </span>
                    <span className="text-sm text-gray-500">Usage</span>
                  </div>
                </div>
              </div>
              <p className="text-sm text-gray-500 text-center">
                {sub.usageScore >= 70
                  ? "ใช้งานอย่างคุ้มค่า"
                  : sub.usageScore >= 40
                  ? "ใช้งานปานกลาง"
                  : "ใช้งานน้อยมาก"}
              </p>
            </div>

            {/* Cancel Guide */}
            {(sub.status === "danger" || sub.status === "warning") && (
              <div className="bg-gradient-to-br from-red-500 to-orange-500 rounded-2xl p-6 text-white relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2"></div>
                <div className="relative z-10">
                  <h4 className="font-bold mb-2">วิธียกเลิก {sub.name}</h4>
                  <ol className="text-sm text-white/90 space-y-2 mb-4">
                    <li>1. ไปที่ {sub.website}</li>
                    <li>2. เข้าสู่ระบบบัญชีของคุณ</li>
                    <li>3. ไปที่ Account Settings</li>
                    <li>4. เลือก Cancel Subscription</li>
                  </ol>
                  <a
                    href={sub.cancelUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block w-full text-center py-3 bg-white text-red-600 rounded-xl font-semibold hover:shadow-lg transition-all"
                  >
                    ไปยังหน้ายกเลิก
                  </a>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

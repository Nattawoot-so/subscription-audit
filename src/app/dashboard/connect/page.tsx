"use client";

import Link from "next/link";
import { useState } from "react";

const banks = [
  {
    id: "scb",
    name: "ธนาคารไทยพาณิชย์",
    shortName: "SCB",
    color: "from-purple-600 to-purple-700",
    logo: "SCB",
    supported: true,
  },
  {
    id: "kbank",
    name: "ธนาคารกสิกรไทย",
    shortName: "KBank",
    color: "from-green-600 to-green-700",
    logo: "K",
    supported: true,
  },
  {
    id: "bbl",
    name: "ธนาคารกรุงเทพ",
    shortName: "BBL",
    color: "from-blue-700 to-blue-800",
    logo: "BBL",
    supported: true,
  },
  {
    id: "ktb",
    name: "ธนาคารกรุงไทย",
    shortName: "KTB",
    color: "from-cyan-600 to-cyan-700",
    logo: "KTB",
    supported: true,
  },
  {
    id: "ttb",
    name: "ธนาคารทหารไทยธนชาต",
    shortName: "TTB",
    color: "from-orange-500 to-orange-600",
    logo: "TTB",
    supported: true,
  },
  {
    id: "bay",
    name: "ธนาคารกรุงศรีอยุธยา",
    shortName: "BAY",
    color: "from-yellow-500 to-yellow-600",
    logo: "BAY",
    supported: false,
    comingSoon: true,
  },
];

const connectedAccounts = [
  {
    id: 1,
    bank: "scb",
    bankName: "ธนาคารไทยพาณิชย์",
    accountType: "บัตรเครดิต",
    accountNumber: "****1234",
    lastSync: "วันนี้ 06:00",
    status: "connected",
  },
  {
    id: 2,
    bank: "kbank",
    bankName: "ธนาคารกสิกรไทย",
    accountType: "บัตรเครดิต",
    accountNumber: "****5678",
    lastSync: "วันนี้ 06:00",
    status: "connected",
  },
];

export default function ConnectPage() {
  const [selectedBank, setSelectedBank] = useState<string | null>(null);
  const [isConnecting, setIsConnecting] = useState(false);
  const [connectStep, setConnectStep] = useState(0);

  const handleConnect = async (bankId: string) => {
    setSelectedBank(bankId);
    setIsConnecting(true);
    setConnectStep(1);

    // Simulate connection process
    await new Promise((r) => setTimeout(r, 1500));
    setConnectStep(2);
    await new Promise((r) => setTimeout(r, 1500));
    setConnectStep(3);
    await new Promise((r) => setTimeout(r, 1000));

    setIsConnecting(false);
    setSelectedBank(null);
    setConnectStep(0);
  };

  const getBank = (bankId: string) => banks.find((b) => b.id === bankId);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-indigo-50 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <Link
            href="/dashboard"
            className="inline-flex items-center gap-2 text-gray-500 hover:text-gray-700 mb-4"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            กลับไป Dashboard
          </Link>
          <h1 className="text-3xl font-bold text-gray-800 mb-2">เชื่อมต่อบัญชีธนาคาร</h1>
          <p className="text-gray-500">
            เชื่อมต่อบัญชีธนาคารเพื่อให้ระบบตรวจจับ subscription อัตโนมัติ
          </p>
        </div>

        {/* Connected Accounts */}
        {connectedAccounts.length > 0 && (
          <div className="bg-white/80 backdrop-blur-xl rounded-2xl border border-white/50 shadow-lg p-6 mb-8">
            <h2 className="text-lg font-bold text-gray-800 mb-4">บัญชีที่เชื่อมต่อแล้ว</h2>
            <div className="space-y-3">
              {connectedAccounts.map((account) => {
                const bank = getBank(account.bank);
                return (
                  <div
                    key={account.id}
                    className="flex items-center justify-between p-4 bg-gray-50 rounded-xl"
                  >
                    <div className="flex items-center gap-4">
                      <div
                        className={`w-12 h-12 bg-gradient-to-br ${bank?.color} rounded-xl flex items-center justify-center shadow-lg`}
                      >
                        <span className="text-sm font-bold text-white">{bank?.logo}</span>
                      </div>
                      <div>
                        <p className="font-semibold text-gray-800">{account.bankName}</p>
                        <p className="text-sm text-gray-500">
                          {account.accountType} • {account.accountNumber}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="text-right">
                        <div className="flex items-center gap-1 text-emerald-600 text-sm">
                          <span className="w-2 h-2 bg-emerald-500 rounded-full"></span>
                          เชื่อมต่อแล้ว
                        </div>
                        <p className="text-xs text-gray-400">Sync: {account.lastSync}</p>
                      </div>
                      <button className="p-2 text-gray-400 hover:text-red-500 transition-colors">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Available Banks */}
        <div className="bg-white/80 backdrop-blur-xl rounded-2xl border border-white/50 shadow-lg p-6 mb-8">
          <h2 className="text-lg font-bold text-gray-800 mb-4">เพิ่มบัญชีใหม่</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {banks.map((bank) => {
              const isConnected = connectedAccounts.some((a) => a.bank === bank.id);
              return (
                <button
                  key={bank.id}
                  onClick={() => bank.supported && !isConnected && handleConnect(bank.id)}
                  disabled={!bank.supported || isConnected}
                  className={`p-4 rounded-xl border-2 transition-all text-left ${
                    isConnected
                      ? "border-emerald-200 bg-emerald-50 cursor-default"
                      : bank.supported
                      ? "border-gray-200 hover:border-indigo-300 hover:bg-indigo-50 cursor-pointer"
                      : "border-gray-100 bg-gray-50 cursor-not-allowed opacity-60"
                  }`}
                >
                  <div className="flex items-center gap-3 mb-3">
                    <div
                      className={`w-10 h-10 bg-gradient-to-br ${bank.color} rounded-lg flex items-center justify-center`}
                    >
                      <span className="text-xs font-bold text-white">{bank.logo}</span>
                    </div>
                    <div>
                      <p className="font-semibold text-gray-800 text-sm">{bank.shortName}</p>
                      <p className="text-xs text-gray-500">{bank.name}</p>
                    </div>
                  </div>
                  {isConnected ? (
                    <span className="text-xs text-emerald-600 font-medium flex items-center gap-1">
                      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                      เชื่อมต่อแล้ว
                    </span>
                  ) : bank.comingSoon ? (
                    <span className="text-xs text-gray-400">เร็วๆ นี้</span>
                  ) : (
                    <span className="text-xs text-indigo-600 font-medium">คลิกเพื่อเชื่อมต่อ</span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Other Options */}
        <div className="bg-white/80 backdrop-blur-xl rounded-2xl border border-white/50 shadow-lg p-6">
          <h2 className="text-lg font-bold text-gray-800 mb-4">ตัวเลือกอื่น</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Email Connection */}
            <div className="p-4 border-2 border-gray-200 rounded-xl hover:border-indigo-300 hover:bg-indigo-50 transition-all cursor-pointer">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 bg-gradient-to-br from-red-500 to-red-600 rounded-lg flex items-center justify-center">
                  <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M24 5.457v13.909c0 .904-.732 1.636-1.636 1.636h-3.819V11.73L12 16.64l-6.545-4.91v9.273H1.636A1.636 1.636 0 0 1 0 19.366V5.457c0-2.023 2.309-3.178 3.927-1.964L5.455 4.64 12 9.548l6.545-4.91 1.528-1.145C21.69 2.28 24 3.434 24 5.457z"/>
                  </svg>
                </div>
                <div>
                  <p className="font-semibold text-gray-800 text-sm">Gmail</p>
                  <p className="text-xs text-gray-500">เชื่อมต่อ Email</p>
                </div>
              </div>
              <p className="text-xs text-gray-500">
                สแกนหา subscription จาก email receipts
              </p>
            </div>

            {/* Manual Upload */}
            <Link
              href="/upload"
              className="p-4 border-2 border-gray-200 rounded-xl hover:border-indigo-300 hover:bg-indigo-50 transition-all"
            >
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 bg-gradient-to-br from-gray-500 to-gray-600 rounded-lg flex items-center justify-center">
                  <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
                  </svg>
                </div>
                <div>
                  <p className="font-semibold text-gray-800 text-sm">Upload Statement</p>
                  <p className="text-xs text-gray-500">Quick Scan</p>
                </div>
              </div>
              <p className="text-xs text-gray-500">
                อัปโหลด statement แบบ manual
              </p>
            </Link>
          </div>
        </div>

        {/* Security Notice */}
        <div className="mt-8 p-4 bg-emerald-50 rounded-xl border border-emerald-100 flex items-start gap-3">
          <div className="w-10 h-10 bg-emerald-100 rounded-lg flex items-center justify-center flex-shrink-0">
            <svg className="w-5 h-5 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
            </svg>
          </div>
          <div>
            <p className="font-semibold text-emerald-800">ปลอดภัย 100%</p>
            <p className="text-sm text-emerald-700">
              เราใช้ Open Banking API มาตรฐาน ข้อมูลของคุณถูกเข้ารหัสและไม่มีการเก็บรหัสผ่าน
              คุณสามารถยกเลิกการเชื่อมต่อได้ตลอดเวลา
            </p>
          </div>
        </div>
      </div>

      {/* Connection Modal */}
      {isConnecting && selectedBank && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl p-8 max-w-md w-full animate-slide-up">
            <div className="text-center">
              {/* Bank Icon */}
              <div
                className={`w-16 h-16 bg-gradient-to-br ${getBank(selectedBank)?.color} rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg`}
              >
                <span className="text-xl font-bold text-white">{getBank(selectedBank)?.logo}</span>
              </div>

              <h3 className="text-xl font-bold text-gray-800 mb-2">
                กำลังเชื่อมต่อ {getBank(selectedBank)?.name}
              </h3>

              {/* Progress Steps */}
              <div className="space-y-4 my-8">
                <div className={`flex items-center gap-3 ${connectStep >= 1 ? "text-gray-800" : "text-gray-400"}`}>
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                    connectStep > 1 ? "bg-emerald-500 text-white" : connectStep === 1 ? "bg-indigo-500 text-white" : "bg-gray-200"
                  }`}>
                    {connectStep > 1 ? (
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    ) : (
                      <span>1</span>
                    )}
                  </div>
                  <span className="font-medium">กำลังยืนยันตัวตน...</span>
                  {connectStep === 1 && <div className="w-4 h-4 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin ml-auto"></div>}
                </div>

                <div className={`flex items-center gap-3 ${connectStep >= 2 ? "text-gray-800" : "text-gray-400"}`}>
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                    connectStep > 2 ? "bg-emerald-500 text-white" : connectStep === 2 ? "bg-indigo-500 text-white" : "bg-gray-200"
                  }`}>
                    {connectStep > 2 ? (
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    ) : (
                      <span>2</span>
                    )}
                  </div>
                  <span className="font-medium">กำลังดึงข้อมูล...</span>
                  {connectStep === 2 && <div className="w-4 h-4 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin ml-auto"></div>}
                </div>

                <div className={`flex items-center gap-3 ${connectStep >= 3 ? "text-gray-800" : "text-gray-400"}`}>
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                    connectStep >= 3 ? "bg-emerald-500 text-white" : "bg-gray-200"
                  }`}>
                    {connectStep >= 3 ? (
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    ) : (
                      <span>3</span>
                    )}
                  </div>
                  <span className="font-medium">เชื่อมต่อสำเร็จ!</span>
                </div>
              </div>

              <p className="text-sm text-gray-500">
                กรุณารอสักครู่...
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

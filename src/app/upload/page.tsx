"use client";

import { useState, useCallback } from "react";
import { useRouter } from "next/navigation";

export default function UploadPage() {
  const router = useRouter();
  const [isDragging, setIsDragging] = useState(false);
  const [file, setFile] = useState<File | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [processingStep, setProcessingStep] = useState(0);

  const processingSteps = [
    "กำลังอ่านไฟล์...",
    "กำลังวิเคราะห์ด้วย OCR...",
    "กำลังตรวจจับรายการ Subscription...",
    "กำลังคำนวณและสรุปผล...",
  ];

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const droppedFile = e.dataTransfer.files[0];
    if (droppedFile && (droppedFile.type === "application/pdf" || droppedFile.type.startsWith("image/"))) {
      setFile(droppedFile);
    }
  }, []);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      setFile(selectedFile);
    }
  };

  const handleUpload = async () => {
    if (!file) return;

    setIsProcessing(true);

    // Simulate processing steps
    for (let i = 0; i < processingSteps.length; i++) {
      setProcessingStep(i);
      await new Promise((resolve) => setTimeout(resolve, 1500));
    }

    // Navigate to results page
    router.push("/results/demo");
  };

  const removeFile = () => {
    setFile(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-indigo-50 py-8 px-4 relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-indigo-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-float"></div>
      <div className="absolute bottom-20 right-10 w-72 h-72 bg-purple-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-float-delay"></div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-pink-100 rounded-full mix-blend-multiply filter blur-3xl opacity-20"></div>

      <div className="max-w-2xl mx-auto relative z-10">
        {/* Step indicator */}
        <div className="text-center mb-8 animate-fade-in">
          <div className="inline-flex items-center gap-2 bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full shadow-sm border border-indigo-100">
            <div className="w-6 h-6 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full flex items-center justify-center text-white text-sm font-bold">
              1
            </div>
            <span className="text-sm text-gray-600">อัปโหลด Statement</span>
            <div className="w-8 h-0.5 bg-gray-200"></div>
            <div className="w-6 h-6 bg-gray-200 rounded-full flex items-center justify-center text-gray-400 text-sm">
              2
            </div>
            <span className="text-sm text-gray-400">วิเคราะห์</span>
            <div className="w-8 h-0.5 bg-gray-200"></div>
            <div className="w-6 h-6 bg-gray-200 rounded-full flex items-center justify-center text-gray-400 text-sm">
              3
            </div>
            <span className="text-sm text-gray-400">ดูผลลัพธ์</span>
          </div>
        </div>

        {/* Main card */}
        <div className="bg-white/80 backdrop-blur-xl rounded-3xl shadow-xl border border-white/50 p-8 animate-slide-up">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-gray-800 mb-3">
              อัปโหลด Statement บัตรเครดิต
            </h1>
            <p className="text-gray-500">
              อัปโหลดไฟล์ PDF หรือรูปภาพของ Statement เพื่อเริ่มการวิเคราะห์
            </p>
          </div>

          {/* Upload area */}
          {!isProcessing ? (
            <>
              <div
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
                className={`relative border-2 border-dashed rounded-2xl p-12 text-center transition-all duration-300 ${
                  isDragging
                    ? "border-indigo-500 bg-indigo-50/50 scale-[1.02]"
                    : file
                    ? "border-emerald-400 bg-emerald-50/50"
                    : "border-gray-200 hover:border-indigo-300 hover:bg-indigo-50/30"
                }`}
              >
                {/* Decorative corner accents */}
                <div className="absolute top-3 left-3 w-8 h-8 border-t-2 border-l-2 border-indigo-200 rounded-tl-lg"></div>
                <div className="absolute top-3 right-3 w-8 h-8 border-t-2 border-r-2 border-indigo-200 rounded-tr-lg"></div>
                <div className="absolute bottom-3 left-3 w-8 h-8 border-b-2 border-l-2 border-indigo-200 rounded-bl-lg"></div>
                <div className="absolute bottom-3 right-3 w-8 h-8 border-b-2 border-r-2 border-indigo-200 rounded-br-lg"></div>

                {file ? (
                  <div className="space-y-4">
                    <div className="w-20 h-20 mx-auto bg-gradient-to-br from-emerald-400 to-teal-500 rounded-2xl flex items-center justify-center shadow-lg shadow-emerald-200">
                      <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-lg font-semibold text-gray-800">{file.name}</p>
                      <p className="text-sm text-gray-500">
                        {(file.size / 1024 / 1024).toFixed(2)} MB
                      </p>
                    </div>
                    <button
                      onClick={removeFile}
                      className="text-sm text-red-500 hover:text-red-600 underline"
                    >
                      เลือกไฟล์อื่น
                    </button>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <div className="w-20 h-20 mx-auto bg-gradient-to-br from-indigo-100 to-purple-100 rounded-2xl flex items-center justify-center">
                      <svg
                        className={`w-10 h-10 transition-transform duration-300 ${
                          isDragging ? "scale-110 text-indigo-600" : "text-indigo-400"
                        }`}
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={1.5}
                          d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
                        />
                      </svg>
                    </div>
                    <div>
                      <p className="text-lg font-medium text-gray-700">
                        ลากไฟล์มาวางที่นี่
                      </p>
                      <p className="text-sm text-gray-400 mt-1">หรือ</p>
                    </div>
                    <label className="inline-block">
                      <input
                        type="file"
                        accept=".pdf,image/*"
                        onChange={handleFileSelect}
                        className="hidden"
                      />
                      <span className="px-6 py-2.5 bg-gradient-to-r from-indigo-500 to-purple-500 text-white rounded-xl cursor-pointer hover:shadow-lg hover:shadow-indigo-200 transition-all duration-300 inline-block font-medium">
                        เลือกไฟล์
                      </span>
                    </label>
                    <p className="text-xs text-gray-400 mt-4">
                      รองรับไฟล์ PDF และรูปภาพ (JPG, PNG) ขนาดไม่เกิน 10MB
                    </p>
                  </div>
                )}
              </div>

              {/* Upload button */}
              {file && (
                <button
                  onClick={handleUpload}
                  className="w-full mt-6 py-4 btn-primary text-white rounded-xl font-semibold text-lg"
                >
                  เริ่มวิเคราะห์
                </button>
              )}
            </>
          ) : (
            /* Processing state */
            <div className="py-12 text-center">
              <div className="relative w-24 h-24 mx-auto mb-8">
                {/* Outer spinning ring */}
                <div className="absolute inset-0 border-4 border-indigo-100 rounded-full"></div>
                <div className="absolute inset-0 border-4 border-transparent border-t-indigo-500 rounded-full animate-spin"></div>
                {/* Inner icon */}
                <div className="absolute inset-3 bg-gradient-to-br from-indigo-500 to-purple-500 rounded-full flex items-center justify-center shadow-lg">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                  </svg>
                </div>
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">
                กำลังประมวลผล...
              </h3>
              <p className="text-indigo-600 font-medium mb-6">
                {processingSteps[processingStep]}
              </p>
              {/* Progress dots */}
              <div className="flex justify-center gap-2">
                {processingSteps.map((_, index) => (
                  <div
                    key={index}
                    className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                      index <= processingStep
                        ? "bg-indigo-500 scale-110"
                        : "bg-gray-200"
                    }`}
                  ></div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Info cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6 animate-fade-in" style={{ animationDelay: "0.2s" }}>
          <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-5 border border-white/50 flex items-start gap-4">
            <div className="w-12 h-12 bg-gradient-to-br from-emerald-400 to-teal-500 rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg shadow-emerald-100">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
            </div>
            <div>
              <h4 className="font-semibold text-gray-800">ปลอดภัย 100%</h4>
              <p className="text-sm text-gray-500 mt-1">
                ไฟล์จะถูกลบทันทีหลังวิเคราะห์เสร็จ
              </p>
            </div>
          </div>

          <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-5 border border-white/50 flex items-start gap-4">
            <div className="w-12 h-12 bg-gradient-to-br from-amber-400 to-orange-500 rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg shadow-amber-100">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <div>
              <h4 className="font-semibold text-gray-800">วิเคราะห์เร็ว</h4>
              <p className="text-sm text-gray-500 mt-1">
                ใช้เวลาไม่เกิน 30 วินาที
              </p>
            </div>
          </div>
        </div>

        {/* Supported banks */}
        <div className="mt-8 text-center animate-fade-in" style={{ animationDelay: "0.3s" }}>
          <p className="text-sm text-gray-400 mb-4">รองรับ Statement จากธนาคารชั้นนำ</p>
          <div className="flex justify-center gap-6 flex-wrap">
            {["SCB", "KBank", "BBL", "KTB", "TMB"].map((bank, index) => (
              <div
                key={bank}
                className="w-12 h-12 bg-white/80 rounded-xl flex items-center justify-center shadow-sm border border-gray-100"
              >
                <span className="text-xs font-bold text-gray-400">{bank}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

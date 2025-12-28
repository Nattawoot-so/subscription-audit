"use client";

import Link from "next/link";
import { useState } from "react";

const plans = [
  {
    name: "Free",
    price: 0,
    period: "",
    description: "เริ่มต้นใช้งานฟรี",
    features: [
      { text: "สแกน Statement 1 ครั้ง/เดือน", included: true },
      { text: "วิเคราะห์ subscription พื้นฐาน", included: true },
      { text: "แนะนำการยกเลิก", included: true },
      { text: "รายงาน PDF", included: false },
      { text: "ประวัติการสแกน", included: false },
      { text: "แจ้งเตือนรายเดือน", included: false },
    ],
    cta: "เริ่มต้นใช้งาน",
    popular: false,
    gradient: "from-gray-100 to-gray-200",
    buttonStyle: "bg-gray-800 text-white hover:bg-gray-900",
  },
  {
    name: "Pro",
    price: 99,
    period: "/เดือน",
    description: "สำหรับผู้ที่ต้องการดูแลการเงินอย่างจริงจัง",
    features: [
      { text: "สแกน Statement ไม่จำกัด", included: true },
      { text: "วิเคราะห์ subscription แบบละเอียด", included: true },
      { text: "แนะนำการยกเลิก + วิธีทำ", included: true },
      { text: "รายงาน PDF แบบละเอียด", included: true },
      { text: "ประวัติการสแกนย้อนหลัง 12 เดือน", included: true },
      { text: "แจ้งเตือนรายเดือนทาง Email", included: true },
    ],
    cta: "เริ่มต้นทดลองฟรี 7 วัน",
    popular: true,
    gradient: "from-indigo-500 to-purple-500",
    buttonStyle: "btn-primary text-white",
  },
  {
    name: "Business",
    price: 499,
    period: "/เดือน",
    description: "สำหรับทีมหรือธุรกิจขนาดเล็ก",
    features: [
      { text: "ทุกอย่างใน Pro", included: true },
      { text: "รองรับผู้ใช้ 5 คน", included: true },
      { text: "Dashboard สรุปค่าใช้จ่ายทีม", included: true },
      { text: "Export ข้อมูลเป็น Excel/CSV", included: true },
      { text: "API Access", included: true },
      { text: "Priority Support", included: true },
    ],
    cta: "ติดต่อทีมขาย",
    popular: false,
    gradient: "from-amber-400 to-orange-500",
    buttonStyle: "bg-gradient-to-r from-amber-400 to-orange-500 text-white hover:shadow-lg hover:shadow-amber-200",
  },
];

const faqs = [
  {
    question: "ใช้งานฟรีได้กี่ครั้ง?",
    answer: "แพ็คเกจฟรีสามารถสแกน Statement ได้ 1 ครั้งต่อเดือน เหมาะสำหรับผู้ที่ต้องการลองใช้งานก่อนตัดสินใจ",
  },
  {
    question: "ยกเลิก Pro ได้ตลอดเวลาไหม?",
    answer: "ได้เลยครับ สามารถยกเลิกได้ทุกเมื่อผ่านหน้า Settings โดยจะยังใช้งานได้จนครบรอบบิลถัดไป",
  },
  {
    question: "รองรับ Statement จากธนาคารอะไรบ้าง?",
    answer: "ปัจจุบันรองรับ Statement จาก SCB, KBank, BBL, KTB, TMBThanachart และกำลังเพิ่มธนาคารอื่นๆ เร็วๆ นี้",
  },
  {
    question: "ข้อมูล Statement ปลอดภัยไหม?",
    answer: "ปลอดภัย 100% ครับ เราใช้การเข้ารหัสระดับธนาคาร และไฟล์จะถูกลบทันทีหลังวิเคราะห์เสร็จ ไม่เก็บข้อมูลใดๆ บน server",
  },
];

export default function PricingPage() {
  const [billingPeriod, setBillingPeriod] = useState<"monthly" | "yearly">("monthly");
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const getPrice = (basePrice: number) => {
    if (billingPeriod === "yearly" && basePrice > 0) {
      return Math.round(basePrice * 10); // 2 months free
    }
    return basePrice;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-indigo-50 py-12 px-4 relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-20 left-20 w-96 h-96 bg-indigo-100 rounded-full mix-blend-multiply filter blur-3xl opacity-40 animate-float"></div>
      <div className="absolute bottom-40 right-20 w-96 h-96 bg-purple-100 rounded-full mix-blend-multiply filter blur-3xl opacity-40 animate-float-delay"></div>

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Header */}
        <div className="text-center mb-12 animate-fade-in">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            เลือกแพ็คเกจที่เหมาะกับคุณ
          </h1>
          <p className="text-xl text-gray-500 mb-8">
            เริ่มต้นฟรี ไม่ต้องใช้บัตรเครดิต
          </p>

          {/* Billing toggle */}
          <div className="inline-flex items-center bg-white/80 backdrop-blur-sm rounded-xl p-1.5 shadow-sm border border-gray-200">
            <button
              onClick={() => setBillingPeriod("monthly")}
              className={`px-6 py-2.5 rounded-lg font-medium transition-all ${
                billingPeriod === "monthly"
                  ? "bg-gray-800 text-white shadow"
                  : "text-gray-600 hover:text-gray-800"
              }`}
            >
              รายเดือน
            </button>
            <button
              onClick={() => setBillingPeriod("yearly")}
              className={`px-6 py-2.5 rounded-lg font-medium transition-all flex items-center gap-2 ${
                billingPeriod === "yearly"
                  ? "bg-gray-800 text-white shadow"
                  : "text-gray-600 hover:text-gray-800"
              }`}
            >
              รายปี
              <span className="bg-emerald-100 text-emerald-700 text-xs px-2 py-0.5 rounded-full">
                ประหยัด 17%
              </span>
            </button>
          </div>
        </div>

        {/* Pricing cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {plans.map((plan, index) => (
            <div
              key={plan.name}
              className={`relative bg-white/80 backdrop-blur-xl rounded-3xl border shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden animate-slide-up ${
                plan.popular
                  ? "border-indigo-200 scale-105 md:scale-110 z-10"
                  : "border-white/50"
              }`}
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Popular badge */}
              {plan.popular && (
                <div className="absolute top-0 left-0 right-0 bg-gradient-to-r from-indigo-500 to-purple-500 text-white text-center py-2 text-sm font-medium">
                  แนะนำ
                </div>
              )}

              <div className={`p-8 ${plan.popular ? "pt-14" : ""}`}>
                {/* Plan icon */}
                <div
                  className={`w-14 h-14 bg-gradient-to-br ${plan.gradient} rounded-2xl flex items-center justify-center mb-6 shadow-lg`}
                >
                  {plan.name === "Free" && (
                    <svg className="w-7 h-7 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v13m0-13V6a2 2 0 112 2h-2zm0 0V5.5A2.5 2.5 0 109.5 8H12zm-7 4h14M5 12a2 2 0 110-4h14a2 2 0 110 4M5 12v7a2 2 0 002 2h10a2 2 0 002-2v-7" />
                    </svg>
                  )}
                  {plan.name === "Pro" && (
                    <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                  )}
                  {plan.name === "Business" && (
                    <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                    </svg>
                  )}
                </div>

                {/* Plan name & description */}
                <h3 className="text-2xl font-bold text-gray-800 mb-2">{plan.name}</h3>
                <p className="text-gray-500 mb-6">{plan.description}</p>

                {/* Price */}
                <div className="mb-8">
                  <span className="text-5xl font-bold text-gray-800">
                    {getPrice(plan.price).toLocaleString()}
                  </span>
                  <span className="text-gray-400 ml-1">
                    {plan.price > 0
                      ? billingPeriod === "yearly"
                        ? "บาท/ปี"
                        : "บาท/เดือน"
                      : "บาท"}
                  </span>
                  {billingPeriod === "yearly" && plan.price > 0 && (
                    <p className="text-sm text-emerald-600 mt-2">
                      ประหยัด {(plan.price * 2).toLocaleString()} บาท/ปี
                    </p>
                  )}
                </div>

                {/* CTA Button */}
                <Link
                  href={plan.name === "Business" ? "/contact" : "/signup"}
                  className={`block w-full py-4 rounded-xl font-semibold text-center transition-all ${plan.buttonStyle}`}
                >
                  {plan.cta}
                </Link>

                {/* Features */}
                <ul className="mt-8 space-y-4">
                  {plan.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      {feature.included ? (
                        <svg className="w-5 h-5 text-emerald-500 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                      ) : (
                        <svg className="w-5 h-5 text-gray-300 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                        </svg>
                      )}
                      <span className={feature.included ? "text-gray-700" : "text-gray-400"}>
                        {feature.text}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        {/* Features comparison */}
        <div className="bg-white/80 backdrop-blur-xl rounded-3xl p-8 md:p-12 border border-white/50 shadow-lg mb-16 animate-fade-in">
          <h2 className="text-3xl font-bold text-gray-800 text-center mb-8">
            ทำไมต้องเลือก SubCheck?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-indigo-100 to-purple-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">ปลอดภัย 100%</h3>
              <p className="text-gray-500">
                เข้ารหัสระดับธนาคาร ไม่เก็บข้อมูลบน server
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-emerald-100 to-teal-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">ประหยัดเงิน</h3>
              <p className="text-gray-500">
                ผู้ใช้ประหยัดเงินเฉลี่ย 2,500 บาท/เดือน
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-amber-100 to-orange-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">รวดเร็วทันใจ</h3>
              <p className="text-gray-500">
                วิเคราะห์เสร็จภายใน 30 วินาที
              </p>
            </div>
          </div>
        </div>

        {/* FAQ */}
        <div className="mb-16 animate-fade-in">
          <h2 className="text-3xl font-bold text-gray-800 text-center mb-8">
            คำถามที่พบบ่อย
          </h2>
          <div className="max-w-3xl mx-auto space-y-4">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="bg-white/80 backdrop-blur-xl rounded-2xl border border-white/50 shadow-sm overflow-hidden"
              >
                <button
                  onClick={() => setOpenFaq(openFaq === index ? null : index)}
                  className="w-full px-6 py-5 flex items-center justify-between text-left"
                >
                  <span className="font-semibold text-gray-800">{faq.question}</span>
                  <svg
                    className={`w-5 h-5 text-gray-400 transition-transform ${
                      openFaq === index ? "rotate-180" : ""
                    }`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                {openFaq === index && (
                  <div className="px-6 pb-5">
                    <p className="text-gray-600">{faq.answer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <div className="bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 rounded-3xl p-8 md:p-12 text-white text-center relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2"></div>
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/10 rounded-full translate-y-1/2 -translate-x-1/2"></div>
          <div className="relative z-10">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              พร้อมเริ่มประหยัดเงินแล้วหรือยัง?
            </h2>
            <p className="text-xl text-white/80 mb-8">
              เริ่มต้นฟรี ไม่ต้องใช้บัตรเครดิต
            </p>
            <Link
              href="/upload"
              className="inline-block px-8 py-4 bg-white text-indigo-600 rounded-xl font-semibold text-lg hover:shadow-xl transition-all"
            >
              เริ่มสแกน Statement ฟรี
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

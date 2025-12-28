import Link from "next/link";

export default function Home() {
  return (
    <div className="bg-white overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center">
        {/* Background decorations */}
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-50 via-white to-purple-50"></div>
        <div className="absolute top-20 left-10 w-72 h-72 bg-purple-300 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-float"></div>
        <div className="absolute top-40 right-10 w-72 h-72 bg-indigo-300 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-float-delay"></div>
        <div className="absolute bottom-20 left-1/2 w-72 h-72 bg-pink-300 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-float"></div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32 w-full">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left content */}
            <div className="text-center lg:text-left">
              <div className="inline-flex items-center gap-2 bg-indigo-100 text-indigo-700 px-4 py-2 rounded-full text-sm font-medium mb-6">
                <span className="w-2 h-2 bg-indigo-500 rounded-full animate-pulse"></span>
                ใช้งานฟรี ไม่มีค่าใช้จ่าย
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
                ค้นหา
                <span className="gradient-text"> Subscription </span>
                <br className="hidden sm:block" />
                ที่คุณลืมไป
              </h1>

              <p className="text-lg sm:text-xl text-gray-600 mb-8 max-w-lg mx-auto lg:mx-0">
                อัปโหลด statement บัตรเครดิต ระบบ AI จะช่วยวิเคราะห์และแนะนำ subscription ที่ควรยกเลิกเพื่อประหยัดเงิน
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Link href="/upload" className="btn-primary text-white px-8 py-4 rounded-xl text-lg font-semibold inline-flex items-center justify-center gap-2">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                  </svg>
                  สแกน Statement ฟรี
                </Link>
                <Link href="#how-it-works" className="bg-white text-gray-700 px-8 py-4 rounded-xl text-lg font-semibold border-2 border-gray-200 hover:border-indigo-300 hover:bg-gray-50 transition-all inline-flex items-center justify-center gap-2">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  ดูวิธีการทำงาน
                </Link>
              </div>

              {/* Stats */}
              <div className="mt-12 grid grid-cols-3 gap-4 sm:gap-8 max-w-lg mx-auto lg:mx-0">
                <div className="text-center lg:text-left">
                  <div className="text-2xl sm:text-3xl font-bold gradient-text">10K+</div>
                  <div className="text-gray-500 text-sm sm:text-base">ผู้ใช้งาน</div>
                </div>
                <div className="text-center lg:text-left">
                  <div className="text-2xl sm:text-3xl font-bold gradient-text">5M+</div>
                  <div className="text-gray-500 text-sm sm:text-base">บาทที่ประหยัด</div>
                </div>
                <div className="text-center lg:text-left">
                  <div className="text-2xl sm:text-3xl font-bold gradient-text">50+</div>
                  <div className="text-gray-500 text-sm sm:text-base">Services</div>
                </div>
              </div>
            </div>

            {/* Right content - Preview Card */}
            <div className="hidden lg:block">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-3xl transform rotate-3 opacity-20"></div>
                <div className="relative glass rounded-3xl p-6 shadow-2xl border border-white/20">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-3 h-3 rounded-full bg-red-400"></div>
                    <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                    <div className="w-3 h-3 rounded-full bg-green-400"></div>
                    <span className="text-gray-400 text-sm ml-2">ผลการวิเคราะห์</span>
                  </div>

                  <div className="space-y-4">
                    <div className="bg-gradient-to-r from-indigo-500 to-purple-600 rounded-2xl p-5 text-white glow">
                      <div className="text-sm opacity-80">ยอดรวมต่อเดือน</div>
                      <div className="text-3xl font-bold">1,847 บาท</div>
                    </div>

                    <div className="space-y-3">
                      {[
                        { name: "Netflix", price: 419, status: "keep", color: "bg-red-500" },
                        { name: "Spotify", price: 129, status: "keep", color: "bg-green-500" },
                        { name: "YouTube Premium", price: 359, status: "consider", color: "bg-red-600" },
                        { name: "Adobe CC", price: 599, status: "cancel", color: "bg-red-700" },
                      ].map((item, i) => (
                        <div key={i} className="flex items-center justify-between p-3 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors">
                          <div className="flex items-center gap-3">
                            <div className={`w-10 h-10 ${item.color} rounded-lg flex items-center justify-center`}>
                              <span className="text-white font-bold">{item.name[0]}</span>
                            </div>
                            <span className="font-medium text-gray-900">{item.name}</span>
                          </div>
                          <div className="flex items-center gap-3">
                            <span className="font-semibold">{item.price}฿</span>
                            <span className={`text-xs px-2 py-1 rounded-full ${
                              item.status === 'keep' ? 'bg-green-100 text-green-700' :
                              item.status === 'consider' ? 'bg-amber-100 text-amber-700' :
                              'bg-red-100 text-red-700'
                            }`}>
                              {item.status === 'keep' ? 'เก็บไว้' : item.status === 'consider' ? 'พิจารณา' : 'ยกเลิก'}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <svg className="w-6 h-6 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="bg-indigo-100 text-indigo-700 px-4 py-2 rounded-full text-sm font-medium">ทำไมต้องใช้ SubCheck</span>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mt-6 mb-4">ประหยัดเงินได้ง่ายๆ</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">หลายคนไม่รู้ว่าจ่าย subscription อะไรบ้าง เราช่วยคุณค้นหาและแนะนำ</p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: "M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z",
                title: "ปลอดภัย 100%",
                desc: "เราไม่เก็บ statement ของคุณ ข้อมูลจะถูกลบทันทีหลังวิเคราะห์เสร็จ"
              },
              {
                icon: "M13 10V3L4 14h7v7l9-11h-7z",
                title: "วิเคราะห์เร็ว",
                desc: "AI วิเคราะห์ statement ของคุณภายในไม่กี่วินาที พร้อมคำแนะนำ"
              },
              {
                icon: "M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z",
                title: "ประหยัดจริง",
                desc: "ผู้ใช้งานประหยัดได้เฉลี่ย 500-3,000 บาทต่อเดือน"
              },
              {
                icon: "M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01",
                title: "รายงานละเอียด",
                desc: "ดูรายละเอียด subscription ทั้งหมดพร้อมแนะนำวิธียกเลิก"
              },
              {
                icon: "M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z",
                title: "รองรับทุกธนาคาร",
                desc: "SCB, KBANK, KTB, BBL, Krungsri และอื่นๆ"
              },
              {
                icon: "M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z",
                title: "ใช้งานบนมือถือ",
                desc: "ใช้งานได้ทุกที่ทุกเวลาบน smartphone"
              },
            ].map((feature, i) => (
              <div key={i} className="card-hover bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
                <div className="w-14 h-14 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl flex items-center justify-center mb-6">
                  <svg className="w-7 h-7 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={feature.icon} />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
                <p className="text-gray-600">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="bg-indigo-100 text-indigo-700 px-4 py-2 rounded-full text-sm font-medium">วิธีใช้งาน</span>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mt-6 mb-4">ง่ายใน 3 ขั้นตอน</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8 relative">
            {/* Connection line */}
            <div className="hidden md:block absolute top-1/2 left-1/4 right-1/4 h-0.5 bg-gradient-to-r from-indigo-200 via-purple-200 to-indigo-200 -translate-y-1/2"></div>

            {[
              { step: 1, title: "อัปโหลด Statement", desc: "ลาก PDF หรือรูปภาพ statement บัตรเครดิตมาวาง รองรับทุกธนาคารหลัก", icon: "M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" },
              { step: 2, title: "AI วิเคราะห์", desc: "ระบบ AI อ่านและวิเคราะห์หา subscription ทั้งหมดอัตโนมัติ", icon: "M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" },
              { step: 3, title: "รับคำแนะนำ", desc: "ดูรายงานสรุปพร้อมคำแนะนำและวิธียกเลิก subscription", icon: "M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" },
            ].map((item, i) => (
              <div key={i} className="relative card-hover text-center p-8 bg-white rounded-3xl shadow-lg border border-gray-100">
                <div className="w-20 h-20 bg-gradient-to-br from-indigo-100 to-purple-100 rounded-3xl flex items-center justify-center mx-auto mb-6">
                  <svg className="w-10 h-10 text-indigo-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d={item.icon} />
                  </svg>
                </div>
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-full flex items-center justify-center text-white font-bold shadow-lg">
                  {item.step}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3 mt-2">{item.title}</h3>
                <p className="text-gray-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Banks Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">รองรับ Statement จากธนาคารชั้นนำ</h2>
          </div>
          <div className="flex flex-wrap justify-center items-center gap-6 md:gap-12">
            {[
              { name: "SCB", color: "from-purple-600 to-purple-700" },
              { name: "KBANK", color: "from-green-600 to-green-700" },
              { name: "KTB", color: "from-blue-600 to-blue-700" },
              { name: "BBL", color: "from-blue-800 to-blue-900" },
              { name: "Krungsri", color: "from-yellow-500 to-yellow-600" },
            ].map((bank, i) => (
              <div key={i} className={`bg-gradient-to-r ${bank.color} px-8 py-4 rounded-xl text-white font-bold text-xl shadow-lg card-hover`}>
                {bank.name}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="bg-indigo-100 text-indigo-700 px-4 py-2 rounded-full text-sm font-medium">รีวิวจากผู้ใช้</span>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mt-6 mb-4">ผู้ใช้งานพูดถึงเรา</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { quote: "เพิ่งรู้ว่าจ่าย subscription ที่ไม่ได้ใช้มา 8 เดือน ประหยัดไปได้เกือบ 3,000 บาท!", name: "คุณนิด", role: "พนักงานบริษัท", avatar: "N" },
              { quote: "ใช้งานง่ายมาก แค่อัปโหลดแล้วรอแป๊บเดียวก็เห็นผลเลย ชอบมาก", name: "คุณต้น", role: "Freelancer", avatar: "T" },
              { quote: "ตอนแรกไม่คิดว่าจะมี subscription เยอะขนาดนี้ พอเห็นยอดรวมแล้วตกใจเลย", name: "คุณแอน", role: "เจ้าของธุรกิจ", avatar: "A" },
            ].map((item, i) => (
              <div key={i} className="card-hover bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
                <div className="flex gap-1 text-amber-400 mb-4">
                  {[...Array(5)].map((_, j) => (
                    <svg key={j} className="w-5 h-5 fill-current" viewBox="0 0 20 20">
                      <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                    </svg>
                  ))}
                </div>
                <p className="text-gray-700 mb-6 text-lg">{item.quote}</p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-full flex items-center justify-center text-white font-bold">
                    {item.avatar}
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900">{item.name}</div>
                    <div className="text-sm text-gray-500">{item.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Preview */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="bg-indigo-100 text-indigo-700 px-4 py-2 rounded-full text-sm font-medium">ราคา</span>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mt-6 mb-4">เริ่มต้นใช้งานฟรี</h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <div className="card-hover bg-white rounded-3xl p-8 shadow-sm border border-gray-100">
              <div className="text-lg font-semibold text-gray-500 mb-2">Free</div>
              <div className="text-4xl font-bold text-gray-900 mb-6">ฟรี</div>
              <ul className="space-y-4 mb-8">
                {["สแกน 1 ครั้ง/เดือน", "วิเคราะห์ subscription ทั้งหมด", "คำแนะนำเบื้องต้น"].map((item, i) => (
                  <li key={i} className="flex items-center gap-3">
                    <svg className="w-5 h-5 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span className="text-gray-600">{item}</span>
                  </li>
                ))}
              </ul>
              <Link href="/upload" className="block w-full text-center bg-gray-100 text-gray-700 px-6 py-3 rounded-xl font-semibold hover:bg-gray-200 transition-colors">
                เริ่มต้นใช้งาน
              </Link>
            </div>

            <div className="card-hover relative bg-gradient-to-br from-indigo-500 to-purple-600 rounded-3xl p-8 shadow-xl text-white">
              <div className="absolute -top-4 right-8 bg-amber-400 text-amber-900 px-4 py-1 rounded-full text-sm font-bold">
                แนะนำ
              </div>
              <div className="text-lg font-semibold text-indigo-100 mb-2">Pro</div>
              <div className="text-4xl font-bold mb-6">99 บาท<span className="text-lg font-normal text-indigo-200">/เดือน</span></div>
              <ul className="space-y-4 mb-8">
                {["สแกนไม่จำกัด", "วิเคราะห์ subscription ทั้งหมด", "คำแนะนำละเอียด", "วิธียกเลิก step-by-step", "แจ้งเตือนก่อนต่ออายุ", "ดาวน์โหลดรายงาน PDF"].map((item, i) => (
                  <li key={i} className="flex items-center gap-3">
                    <svg className="w-5 h-5 text-indigo-200" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span className="text-indigo-50">{item}</span>
                  </li>
                ))}
              </ul>
              <Link href="/pricing" className="block w-full text-center bg-white text-indigo-600 px-6 py-3 rounded-xl font-semibold hover:bg-indigo-50 transition-colors">
                อัพเกรดเป็น Pro
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-indigo-600 to-purple-600"></div>
        <div className="absolute top-0 left-0 w-96 h-96 bg-white/10 rounded-full -translate-x-1/2 -translate-y-1/2"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-white/10 rounded-full translate-x-1/2 translate-y-1/2"></div>

        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6">
            พร้อมที่จะประหยัดเงินหรือยัง?
          </h2>
          <p className="text-xl text-indigo-100 mb-8 max-w-2xl mx-auto">
            เริ่มสแกน statement ของคุณวันนี้ ฟรี! ไม่มีค่าใช้จ่าย ไม่ต้องสมัครสมาชิก
          </p>
          <Link href="/upload" className="inline-flex items-center gap-2 bg-white text-indigo-600 px-8 py-4 rounded-xl text-lg font-semibold hover:bg-indigo-50 transition-all shadow-lg hover:shadow-xl">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
            เริ่มสแกนเลย
          </Link>
        </div>
      </section>
    </div>
  );
}

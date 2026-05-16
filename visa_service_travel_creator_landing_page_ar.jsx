import { Upload, Calendar } from "lucide-react"

const whatsappNumber = "966558476107" // ضع رقم الواتساب هنا بدون + أو مسافات

export default function VisaServiceLandingPage() {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-900" dir="rtl">
      {/* Hero Section */}
      <section className="bg-gradient-to-b from-yellow-500 to-amber-400 text-white px-6 py-20">

        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center">
          <div>
            <h1 className="text-5xl font-bold leading-tight mb-6">
              خدمات استخراج فيزا إندونيسيا بكل سهولة
            </h1>
            <p className="text-lg text-yellow-50 mb-8 leading-8">
              نساعدك في تجهيز وتقديم طلب فيزا إندونيسيا بسرعة واحترافية مع متابعة كاملة حتى صدور التأشيرة.
            </p>

            <div className="flex flex-wrap gap-4">
              <a
                href={`https://wa.me/${whatsappNumber}`}
                className="bg-white text-yellow-700 px-6 py-3 rounded-2xl font-semibold shadow-lg hover:scale-105 transition"
              >
                تواصل واتساب
              </a>

              <a
                href="#services"
                className="border border-white px-6 py-3 rounded-2xl hover:bg-white hover:text-yellow-700 transition"
              >
                خدماتنا
              </a>
            </div>
          </div>

          <div className="bg-white/10 backdrop-blur rounded-3xl p-8 shadow-2xl">
            <div className="grid grid-cols-2 gap-4 text-center">
              <div className="bg-white/10 rounded-2xl p-6">
                <h3 className="text-3xl font-bold">100+</h3>
                <p className="text-yellow-50 mt-2">طلب فيزا</p>
              </div>

              <div className="bg-white/10 rounded-2xl p-6">
                <h3 className="text-3xl font-bold">24/7</h3>
                <p className="text-yellow-50 mt-2">دعم العملاء</p>
              </div>

              <div className="bg-white/10 rounded-2xl p-6 col-span-2">
                <h3 className="text-3xl font-bold">خدمات إندونيسيا</h3>
                <p className="text-yellow-50 mt-2">
                  فيزا سياحية لإندونيسيا
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-4xl font-bold mb-4">خدمات فيزا إندونيسيا</h2>
            <p className="text-gray-600 text-lg">
              خدمة متخصصة لتسهيل إجراءات السفر إلى إندونيسيا.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: 'تقديم فيزا إندونيسيا',
                desc: 'مساعدتك في تعبئة الطلبات وتجهيز المستندات المطلوبة.',
              },
              {
                title: 'مراجعة المستندات',
                desc: 'التأكد من اكتمال جميع الأوراق المطلوبة قبل التقديم.',
              },
              {
                title: 'متابعة حالة الطلب',
                desc: 'متابعة حالة التأشيرة والتحديثات أول بأول.',
              },
            ].map((item, index) => (
              <div
                key={index}
                className="bg-white rounded-3xl p-8 shadow-md hover:shadow-xl transition"
              >
                <h3 className="text-2xl font-bold mb-4 text-yellow-700">
                  {item.title}
                </h3>
                <p className="text-gray-600 leading-8">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Countries */}
      <section className="bg-white py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-4xl font-bold mb-4">أنواع التأشيرات</h2>
            <p className="text-gray-600">
              الخدمات المتوفرة حاليًا لإندونيسيا.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {['فيزا سياحية'].map(
              (country, index) => (
                <div
                  key={index}
                  className="bg-gray-100 rounded-2xl py-6 text-center font-semibold hover:bg-yellow-100 transition"
                >
                  {country}
                </div>
              )
            )}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section className="py-20 px-6 bg-yellow-500 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6">
            طلب فيزا إندونيسيا (نموذج احترافي)
          </h2>

          <p className="text-yellow-50 text-lg mb-8 leading-8">
            عبّ البيانات التالية وسيتم إرسال طلبك عبر واتساب
          </p>

          <form
            onSubmit={(e) => {
              e.preventDefault()
              const form = e.target

              const name = form.name.value
              const phone = form.phone.value
              const nationality = form.nationality.value
              const date = form.date.value
              const returnDate = form.returnDate.value
              const visaType = form.visaType.value
              const notes = form.notes.value
              const passportFile = form.passport.files?.[0]
              const confirmed = form.confirm.checked

              if (!passportFile) {
                alert('يرجى رفع أو تصوير صورة الجواز قبل الإرسال')
                return
              }

              if (!confirmed) {
                alert('يرجى تأكيد صحة البيانات قبل الإرسال')
                return
              }

              const fileName = passportFile.name

              const message = encodeURIComponent(
`طلب فيزا إندونيسيا
الاسم: ${name}
رقم الجوال: ${phone}
الجنسية: ${nationality}
تاريخ السفر: ${date}
تاريخ العودة: ${returnDate}
نوع الفيزا: ${visaType}
ملف الجواز: ${fileName}

---
تعليمات الدفع:
سيتم التواصل معك عبر واتساب لإرسال تفاصيل الدفع بعد مراجعة الطلب
يرجى عدم الدفع قبل التأكيد`
              )

              const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${message}`

              window.open(whatsappUrl, '_blank')
            }}
            className="bg-white text-gray-900 rounded-3xl p-8 grid gap-4"
          >
            <input
              name="name"
              placeholder="الاسم الكامل باللغة الانجليزية"
              required
              className="p-3 rounded-xl border"
            />

            <input
              name="phone"
              placeholder="رقم الجوال"
              required
              className="p-3 rounded-xl border"
            />

            <select
              name="nationality"
              className="p-3 rounded-xl border"
              defaultValue=""
            >
              <option value="" disabled>اختر الجنسية</option>
              <option value="السعودية">السعودية</option>
              <option value="الإمارات">الإمارات</option>
              <option value="الكويت">الكويت</option>
              <option value="قطر">قطر</option>
              <option value="البحرين">البحرين</option>
              <option value="عُمان">عُمان</option>
              <option value="الأردن">الأردن</option>
              <option value="العراق">العراق</option>
              <option value="لبنان">لبنان</option>
              <option value="سوريا">سوريا</option>
              <option value="فلسطين">فلسطين</option>
              <option value="مصر">مصر</option>
              <option value="السودان">السودان</option>
              <option value="المغرب">المغرب</option>
              <option value="الجزائر">الجزائر</option>
              <option value="تونس">تونس</option>
              <option value="ليبيا">ليبيا</option>
              <option value="اليمن">اليمن</option>
              <option value="الصومال">الصومال</option>
              <option value="جيبوتي">جيبوتي</option>
              <option value="جزر القمر">جزر القمر</option>
              <option value="موريتانيا">موريتانيا</option>
            </select>

            <div className="relative">
              <Calendar className="absolute right-3 top-3 text-gray-400" />
              <input
                name="date"
                type="date"
                className="p-3 pr-10 rounded-xl border w-full"
              />
            </div>
            <p className="text-right text-sm text-gray-500 mt-1">تاريخ السفر</p>

            <div className="relative">
              <Calendar className="absolute right-3 top-3 text-gray-400" />
              <input
                name="returnDate"
                type="date"
                className="p-3 pr-10 rounded-xl border w-full"
              />
            </div>
            <p className="text-right text-sm text-gray-500 mt-1">تاريخ العودة</p>

            <select
              name="visaType"
              className="p-3 rounded-xl border"
              defaultValue="30 يوم"
            >
              <option value="30 يوم">فيزا 30 يوم</option>
            </select>

            <div className="relative">
              <Upload className="absolute right-3 top-3 text-gray-400" />
              <input
                name="passport"
                type="file"
                accept="image/*,.pdf"
                capture="environment"
                className="p-3 pr-10 rounded-xl border w-full"
              />
            </div>
            <p className="text-right text-sm text-gray-500 mt-1">صورة الجواز (رفع أو تصوير مباشر)</p>

            <textarea
              name="notes"
              placeholder="ملاحظات إضافية (اختياري)"
              className="p-3 rounded-xl border h-28"
            />

            <label className="flex items-center gap-2 text-sm">
              <input name="confirm" type="checkbox" />
              أؤكد أن جميع البيانات صحيحة
            </label>

            <button
              type="submit"
              className="bg-yellow-500 text-white font-bold py-3 rounded-2xl hover:scale-105 transition"
            >
              إرسال الطلب
            </button>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-950 text-gray-400 text-center py-6 text-sm">
        جميع الحقوق محفوظة © 2026
      </footer>
    </div>

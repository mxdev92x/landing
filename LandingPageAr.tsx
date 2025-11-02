import React from 'react'
import { motion } from 'framer-motion'
import { Rocket, Shield, Clock, Check, Star, Mail, Phone, ArrowRight } from 'lucide-react'
import Button from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import Input from '@/components/ui/input'
import Textarea from '@/components/ui/textarea'

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6 } },
}

export default function LandingPageAr() {
  return (
    <div dir="rtl" className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 text-white">
      <header className="sticky top-0 z-40 backdrop-blur supports-[backdrop-filter]:bg-slate-950/60 border-b border-white/10">
        <nav className="mx-auto max-w-6xl px-4 sm:px-6 py-3 flex items-center justify-between">
          <a href="#" className="flex items-center gap-2">
            <div className="h-9 w-9 rounded-xl bg-white/10 grid place-items-center shadow-inner">
              <Rocket className="h-5 w-5" />
            </div>
            <span className="text-lg font-semibold tracking-wide">اسم العلامة</span>
          </a>
          <div className="hidden md:flex items-center gap-6 text-sm text-white/80">
            <a href="#features" className="hover:text-white">المزايا</a>
            <a href="#pricing" className="hover:text-white">الأسعار</a>
            <a href="#testimonials" className="hover:text-white">الآراء</a>
            <a href="#faq" className="hover:text-white">الأسئلة الشائعة</a>
          </div>
          <div className="hidden md:block">
            <Button className="rounded-2xl px-5">ابدأ الآن</Button>
          </div>
        </nav>
      </header>

      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute -top-40 left-1/2 h-96 w-[60rem] -translate-x-1/2 rounded-full bg-gradient-to-tr from-indigo-500/20 via-fuchsia-500/20 to-cyan-500/20 blur-3xl" />
        </div>

        <div className="mx-auto max-w-6xl px-4 sm:px-6 py-24 lg:py-28">
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            variants={fadeUp}
            className="text-center"
          >
            <span className="inline-block rounded-full border border-white/20 bg-white/5 px-3 py-1 text-xs text-white/80">إطلاق منتجك أسرع</span>
            <h1 className="mt-6 text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight">
              عنوان جذاب لصفحة الهبوط الخاصة بك
            </h1>
            <p className="mt-4 text-white/80 max-w-2xl mx-auto">
              سطر توصيفي قصير يشرح القيمة الأساسية لعرضك. ركّز على الفائدة المباشرة للمستخدم بلغة واضحة ومقنعة.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
              <Button className="rounded-2xl px-6 h-12 text-base">
                جرِّب مجانًا
                <ArrowRight className="mr-2 h-5 w-5 rotate-180" />
              </Button>
              <a href="#features" className="h-12 inline-flex items-center justify-center rounded-2xl border border-white/15 px-6 text-base text-white/90 hover:bg-white/10">
                تعرّف أكثر
              </a>
            </div>
            <div className="mt-14 grid grid-cols-2 sm:grid-cols-4 gap-6 opacity-80">
              {["+120 شركة", "+15K مستخدم", "99.9% موثوقية", "دعم 24/7"].map((item) => (
                <div key={item} className="rounded-2xl border border-white/10 bg-white/5 py-3 text-sm">
                  {item}
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      <section id="features" className="mx-auto max-w-6xl px-4 sm:px-6 py-20">
        <motion.h2 initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }} variants={fadeUp}
          className="text-3xl sm:text-4xl font-bold text-center">لماذا يختارنا العملاء؟</motion.h2>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {[
            { icon: <Rocket className="h-6 w-6" />, title: "سرعة في الإطلاق", desc: "قوالب جاهزة وتكاملات فورية تقلل وقت الوصول إلى السوق." },
            { icon: <Shield className="h-6 w-6" />, title: "أمان وثقة", desc: "بنية موثوقة ومعايير أمان حديثة لحماية بياناتك." },
            { icon: <Clock className="h-6 w-6" />, title: "توفير الوقت", desc: "أتمتة ذكية ومهام مكررة تُدار بنقرة واحدة." },
          ].map((f, i) => (
            <motion.div key={i} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }} variants={fadeUp}>
              <Card>
                <CardHeader className="flex flex-row items-center gap-3 pb-2">
                  <div className="h-10 w-10 rounded-xl bg-white/10 grid place-items-center">{f.icon}</div>
                  <CardTitle className="text-xl">{f.title}</CardTitle>
                </CardHeader>
                <CardContent className="text-white/80">{f.desc}</CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 sm:px-6 py-4">
        <div className="grid sm:grid-cols-3 gap-4">
          {["زيادة التحويلات 3x", "انخفاض تكلفة الاكتساب 42%", "رضا عملاء 4.9/5"].map((kpi) => (
            <div key={kpi} className="rounded-2xl border border-white/10 bg-white/5 px-5 py-4 text-center text-sm sm:text-base">
              {kpi}
            </div>
          ))}
        </div>
      </section>

      <section id="pricing" className="mx-auto max-w-6xl px-4 sm:px-6 py-20">
        <motion.h2 initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }} variants={fadeUp}
          className="text-3xl sm:text-4xl font-bold text-center">خطط أسعار مرنة</motion.h2>
        <p className="mt-2 text-center text-white/70">اختر الخطة المناسبة لمرحلة عملك، ويمكنك الترقية في أي وقت.</p>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {[
            { name: "أساسي", price: "$0", sub: "مثالي للبدايات", features: ["نشر فوري", "تصاميم جاهزة", "نطاق فرعي"], cta: "ابدأ مجانًا", highlighted: false },
            { name: "احترافي", price: "$19", sub: "للنمو السريع", features: ["نطاق مخصص", "تكاملات API", "تقارير أسبوعية"], cta: "اشترك الآن", highlighted: true },
            { name: "شركات", price: "تواصل", sub: "حلول مخصّصة", features: ["أمان متقدّم", "SLA", "مدير نجاح"], cta: "تحدث معنا", highlighted: false },
          ].map((p, i) => (
            <motion.div key={i} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }} variants={fadeUp}>
              <Card className={p.highlighted ? "bg-gradient-to-b from-white/15 to-white/5" : ""}>
                <CardHeader>
                  <CardTitle className="text-2xl flex items-baseline justify-between">
                    <span>{p.name}</span>
                    <span className="text-xl text-white/80">{p.price}<span className="text-sm ml-1">{p.price === "$0" ? "/شهري" : p.price.toString().startsWith("$") ? "/شهري" : ""}</span></span>
                  </CardTitle>
                  <p className="text-white/70">{p.sub}</p>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3 text-white/85">
                    {p.features.map((f) => (
                      <li key={f} className="flex items-start gap-2">
                        <Check className="mt-0.5 h-5 w-5" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                  <Button className="w-full mt-6 rounded-2xl">{p.cta}</Button>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>

      <section id="testimonials" className="mx-auto max-w-6xl px-4 sm:px-6 py-20">
        <motion.h2 initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }} variants={fadeUp}
          className="text-3xl sm:text-4xl font-bold text-center">ماذا يقول عملاؤنا؟</motion.h2>
        <div className="mt-10 grid gap-6 sm:grid-cols-2">
          {[1,2].map((i) => (
            <motion.div key={i} initial="hidden" whileInView="show" viewport={{ once: true }} variants={fadeUp}>
              <Card>
                <CardContent className="pt-6">
                  <div className="flex items-center gap-2 text-amber-400">
                    {Array.from({ length: 5 }).map((_, idx) => (
                      <Star key={idx} className="h-5 w-5 fill-current" />
                    ))}
                  </div>
                  <p className="mt-4 text-white/85">
                    "من أفضل الأدوات التي استخدمناها لإطلاق الحملات بسرعة وجودة. فريق الدعم مذهل!"
                  </p>
                  <div className="mt-4 text-sm text-white/70">أحمد – مدير تسويق</div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>

      <section id="faq" className="mx-auto max-w-5xl px-4 sm:px-6 py-20">
        <motion.h2 initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }} variants={fadeUp}
          className="text-3xl sm:text-4xl font-bold text-center">الأسئلة الشائعة</motion.h2>
        <div className="mt-8 space-y-4">
          {[
            { q: "هل يوجد فترة تجريبية؟", a: "نعم، يمكنك استخدام الخطة الأساسية مجانًا دون الحاجة لبطاقة." },
            { q: "هل يمكن الإلغاء في أي وقت؟", a: "بالتأكيد، يمكنك إدارة اشتراكك بسهولة من لوحة التحكم." },
            { q: "هل تدعمون اللغة العربية؟", a: "نعم، الواجهة تدعم العربية واللغات من اليمين إلى اليسار." },
          ].map((item, idx) => (
            <Card key={idx}>
              <CardHeader>
                <CardTitle className="text-lg">{item.q}</CardTitle>
              </CardHeader>
              <CardContent className="text-white/80">{item.a}</CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section id="contact" className="mx-auto max-w-4xl px-4 sm:px-6 pb-24">
        <Card>
          <CardHeader>
            <CardTitle className="text-2xl">تواصل معنا</CardTitle>
          </CardHeader>
          <CardContent>
            <form className="grid gap-4 md:grid-cols-2" onSubmit={(e) => e.preventDefault()}>
              <div>
                <label className="text-sm text-white/70">الاسم</label>
                <Input placeholder="اكتب اسمك" className="mt-1" />
              </div>
              <div>
                <label className="text-sm text-white/70">البريد الإلكتروني</label>
                <Input type="email" placeholder="you@email.com" className="mt-1" />
              </div>
              <div className="md:col-span-2">
                <label className="text-sm text-white/70">الرسالة</label>
                <Textarea placeholder="كيف يمكننا مساعدتك؟" className="mt-1 min-h-[120px]" />
              </div>
              <div className="md:col-span-2 flex flex-wrap items-center gap-3">
                <Button className="rounded-2xl">إرسال</Button>
                <div className="flex items-center gap-3 text-sm text-white/75">
                  <span className="inline-flex items-center gap-1"><Mail className="h-4 w-4" /> support@example.com</span>
                  <span className="inline-flex items-center gap-1"><Phone className="h-4 w-4" /> +966 555 555 555</span>
                </div>
              </div>
            </form>
          </CardContent>
        </Card>
      </section>

      <footer className="border-t border-white/10 bg-black/20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 py-8 text-sm text-white/70 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div>© {new Date().getFullYear()} اسم العلامة. جميع الحقوق محفوظة.</div>
          <div className="flex items-center gap-4">
            <a href="#" className="hover:text-white">سياسة الخصوصية</a>
            <a href="#" className="hover:text-white">الشروط</a>
          </div>
        </div>
      </footer>
    </div>
  )
}

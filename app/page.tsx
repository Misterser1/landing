'use client'

import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white text-slate-900">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/70 backdrop-blur border-b">
        <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
          <div className="text-xl font-semibold tracking-tight">SolutionSoft</div>
          <a
            href="https://t.me/prog_uslugi"
            className="inline-flex items-center gap-2 rounded-xl bg-[#2AABEE] px-4 py-2 text-white font-medium hover:opacity-90 transition"
          >
            Telegram
            <ArrowRight size={16} />
          </a>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 py-28 grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-4xl md:text-6xl font-bold leading-tight">
              Разрабатываем цифровые продукты под ключ
            </h1>
            <p className="mt-6 text-lg text-slate-600 max-w-xl">
              Проектируем и создаём сайты, сервисы и интерфейсы для бизнеса и стартапов
            </p>
            <div className="mt-10 flex gap-4">
              <a
                href="https://t.me/prog_uslugi"
                className="inline-flex items-center gap-2 rounded-2xl bg-[#2AABEE] px-6 py-3 text-white font-medium hover:opacity-90 transition"
              >
                Написать в Telegram
                <ArrowRight size={18} />
              </a>
              {/* <a
                href="#cases"
                className="inline-flex items-center gap-2 rounded-2xl border px-6 py-3 font-medium hover:bg-slate-50 transition"
              >
                Кейсы
              </a> */}
            </div>
          </motion.div>

          {/* Visual */}
          <div className="relative">
            <div className="absolute -top-20 -left-20 h-72 w-72 rounded-full bg-[#2AABEE]/20 blur-3xl" />
            <div className="absolute top-40 left-40 h-72 w-72 rounded-full bg-indigo-400/20 blur-3xl" />
            <div className="relative rounded-3xl border bg-white p-8 shadow-sm">
            <img
                src="/images/develop.avif"
                alt="Project screenshot"
                className="h-40 w-full rounded-xl object-cover"
            />
            <h3 className="mt-4 text-xl font-semibold">20+ довольных клиентов😎</h3>
            <p className="mt-2 text-slate-600">Решаем ваши задачи с помощью технологий</p>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="bg-slate-50 border-t">
        <div className="max-w-7xl mx-auto px-6 py-24">
          <h2 className="text-3xl md:text-4xl font-semibold">Что мы делаем</h2>
          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                title: "Веб-разработка",
                text: "Лендинги, сайты, сервисы с современным стеком",
              },
              {
                title: "UI / UX",
                text: "Проектируем интерфейсы под пользователей и бизнес",
              },
              {
                title: "Интеграции",
                text: "API, CRM, Telegram-боты, платежи",
              },
              {
                title: "Парсинг данных",
                text: "Сбор и обработка данных с сайтов, маркетплейсов и сервисов",
              },
              {
                title: "Telegram-боты",
                text: "Боты для продаж, поддержки, автоматизации и воронок",
              },
              {
                title: "Автоматизация",
                text: "Оптимизация бизнес-процессов и рутинных задач",
              },
              {
                title: "Другое",
                text: "Нестандартные задачи и индивидуальные решения под бизнес",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-3xl bg-white p-8 border hover:shadow-md transition"
              >
                <h3 className="text-xl font-semibold">{item.title}</h3>
                <p className="mt-3 text-slate-600">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="border-t">
        <div className="max-w-7xl mx-auto px-6 py-24 text-center">
          <h2 className="text-3xl md:text-4xl font-semibold">
            Готовы обсудить ваш проект
          </h2>
          <p className="mt-4 text-slate-600">
            Напишите нам в Telegram — ответим быстро
          </p>
          <a
            href="https://t.me/prog_uslugi"
            className="mt-8 inline-flex items-center gap-2 rounded-2xl bg-[#2AABEE] px-8 py-4 text-white font-medium hover:opacity-90 transition"
          >
            Перейти в Telegram
            <ArrowRight size={18} />
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t bg-slate-50">
        <div className="max-w-7xl mx-auto px-6 py-8 text-sm text-slate-500">
          © {new Date().getFullYear()} SolutionSoft. Все права защищены.
        </div>
      </footer>
    </div>
  );
}

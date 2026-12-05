"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X } from "lucide-react";

const menuItems = [
  { title: "نمای کلی", href: "/dashboard", icon: "🏠" },
  { title: "همبستگی", href: "/dashboard/correlation", icon: "⛓️‍💥" },
  { title: "تحلیل PCA", href: "/dashboard/pca", icon: "🤝" },
  { title: "تحلیل SVD", href: "/dashboard/svd", icon: "🪄" },
  { title: "پیشنهاد محصولات", href: "/dashboard/recommendations", icon: "🥳" },
  { title: "فرصت ها", href: "/dashboard/opportunities", icon: "🤭" },
  { title: "ارزیابی نتایج", href: "/dashboard/evaluation", icon: "🧐" },
];

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <div dir="rtl" className="min-h-screen bg-background ">
      <aside
        className={`overflow-y-auto fixed right-0 top-0 z-50 flex h-screen w-64 flex-col border-l border-border bg-white p-5 shadow-xl transition-transform duration-300 ${
          isSidebarOpen ? "translate-x-0" : "translate-x-full"
        } lg:translate-x-0`}
      >
        <div className="mb-10 px-2">
          <button
            onClick={() => setIsSidebarOpen(false)}
            className="rounded-lg p-2 transition-colors hover:bg-primary-light lg:hidden"
          >
            <X size={24} />
          </button>
          <div className="flex items-center justify-between">
            <h1 className="text-lg font-bold text-primary-dark">
              Purchase Analysis
            </h1>

            <video
              src="/videos/performance.mp4"
              autoPlay
              loop
              muted
              playsInline
              className="h-10 w-10 object-contain"
            />
          </div>

          <p className="mt-2 text-xs text-text-secondary">
            تحلیل الگوهای خرید مشتریان
          </p>
        </div>

        <nav className="flex flex-col gap-2">
          {menuItems.map((item) => {
            const active = pathname === item.href;

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 rounded-xl px-4 py-3 text-sm transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-lg ${
                  active
                    ? "active-sidebar"
                    : "text-text-secondary hover:bg-primary-light hover:text-primary"
                }`}
              >
                <span className="text-lg">{item.icon}</span>
                <span>{item.title}</span>
              </Link>
            );
          })}
        </nav>
      </aside>

      <main className="min-h-screen p-4 pt-16 md:p-8 lg:mr-64">
        <div className="mb-10">
          <button
            onClick={() => setIsSidebarOpen(true)}
            className="fixed right-4 top-4 z-40 rounded-lg bg-white p-2 shadow-md transition-colors hover:bg-primary-light lg:hidden"
          >
            <Menu size={24} />
          </button>
        </div>

        {children}
      </main>
    </div>
  );
}

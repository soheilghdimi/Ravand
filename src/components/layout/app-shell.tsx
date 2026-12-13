"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Activity,
  Bot,
  Boxes,
  ChartNoAxesCombined,
  ClipboardList,
  Mic,
  Users,
  LayoutDashboard,
  Package,
  Wifi,
  WifiOff,
} from "lucide-react";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import Header from "./header";
import Image from "next/image";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH;

const items = [
  { href: "/", label: "داشبورد", icon: LayoutDashboard },
  { href: "/products/", label: "محصولات", icon: Package },
  { href: "/invoices/", label: "فاکتورها", icon: ClipboardList },
  { href: "/service-announcements/", label: "اعلام خدمات", icon: Mic },
  { href: "/customers/", label: "مشتریان", icon: Users },
  { href: "/inventory/", label: "موجودی انبار", icon: Boxes },
  { href: "/reports/", label: "گزارش‌ها", icon: ChartNoAxesCombined },
  { href: "/assistant/", label: "دستیار هوشمند", icon: Bot },
];

export function AppShell({ children }: { children: React.ReactNode }) {
  const path = usePathname();
  const [online, setOnline] = useState(true);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [path]);

  const handleNavigation = (href: string) => {
    setOpen(false);
  };

  useEffect(() => {
    const update = () => setOnline(navigator.onLine);
    update();
    window.addEventListener("online", update);
    window.addEventListener("offline", update);
    return () => {
      window.removeEventListener("online", update);
      window.removeEventListener("offline", update);
    };
  }, []);

  const nav = () => (
    <nav className="space-y-1">
      {items.map(({ href, label, icon: Icon }) => (
        <Link
          key={href}
          href={href}
          prefetch={false}
          onClick={(event) => {
            if (
              event.defaultPrevented ||
              event.metaKey ||
              event.ctrlKey ||
              event.shiftKey ||
              event.altKey ||
              event.button !== 0
            )
              return;
            handleNavigation(href);
          }}
          className={cn(
            "flex items-center gap-3 rounded-xl px-3 py-3 text-sm transition",
            path === href
              ? "bg-[#304453] font-semibold text-[#69e0d8] shadow-inner"
              : "text-sidebar-muted hover:bg-white/5 hover:text-white",
          )}
        >
          <Icon size={18} />
          <span>{label}</span>
        </Link>
      ))}
    </nav>
  );
  return (
    <div className="min-h-screen">
      <aside className="fixed inset-y-0 right-0 z-30 hidden w-64 flex-col border-l border-white/10 bg-sidebar p-4 text-white lg:flex">
        <Link href="/" className="mb-6 flex items-center gap-3 px-2">
          <Image
            src={`${basePath}/images/singleLogo.png`}
            alt="logo"
            width={50}
            height={20}
          />
          <span>
            <strong className="block text-base tracking-tight text-white">
              روند
            </strong>
            <small className="mt-1 block text-xs text-sidebar-muted">
              مدیریت کسب‌وکار
            </small>
          </span>
        </Link>
        <p className="mb-3 px-3 text-[11px] font-semibold text-[#8293a2]">
          فضای کاری
        </p>
        {nav()}
        <div className="mt-auto rounded-2xl border border-white/10 bg-white/5 p-3 text-white">
          <div className="flex items-center gap-2 text-xs font-semibold">
            <Activity size={15} />
            وضعیت برنامه
          </div>
          <p className="mt-2 flex items-center gap-2 text-xs text-sidebar-muted">
            {online ? (
              <Wifi size={14} className="text-emerald-600" />
            ) : (
              <WifiOff size={14} className="text-amber-600" />
            )}
            {online ? "اتصال اینترنت برقرار است" : "حالت آفلاین"}
          </p>
          <p className="mt-2 text-[10px] leading-5 text-[#8293a2]">
            اطلاعات این فضای کاری در همین مرورگر ذخیره می‌شود.
          </p>
        </div>
      </aside>
      {open ? (
        <button
          aria-label="بستن منو"
          onClick={() => setOpen(false)}
          className="fixed inset-0 z-40 bg-black/30 lg:hidden"
        />
      ) : null}
      <Header setOpen={setOpen}>{children}</Header>
      <aside
        className={cn(
          "fixed inset-y-0 right-0 z-50 w-72 bg-sidebar p-4 text-white transition-transform lg:hidden",
          open ? "translate-x-0" : "translate-x-full",
        )}
      >
        <div className="mb-6 flex justify-between">
          <div className="flex items-center">
            <Image
              src={`${basePath}/images/singleLogo.png`}
              alt="logo"
              width={50}
              height={20}
            />
            <strong className="block text-base tracking-tight text-white">
              روند
            </strong>
          </div>
          <button onClick={() => setOpen(false)} aria-label="بستن منو">
            ✕
          </button>
        </div>
        {nav()}
      </aside>

      <nav className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-5 border-t border-border bg-white px-1 py-2 lg:hidden">
        {[items[0], items[1], items[2], items[3], items[5]].map(
          ({ href, label, icon: Icon }) => (
            <Link
              key={href}
              href={href}
              prefetch={false}
              onClick={(event) => {
                if (
                  event.defaultPrevented ||
                  event.metaKey ||
                  event.ctrlKey ||
                  event.shiftKey ||
                  event.altKey ||
                  event.button !== 0
                )
                  return;
                handleNavigation(href);
              }}
              className={cn(
                "flex flex-col items-center gap-1 rounded-lg py-1 text-[10px]",
                path === href ? "text-primary" : "text-slate-400",
              )}
            >
              <Icon size={18} />
              <span>{label}</span>
            </Link>
          ),
        )}
      </nav>
    </div>
  );
}

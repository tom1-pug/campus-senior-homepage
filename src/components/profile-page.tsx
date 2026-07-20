"use client";

import Image from "next/image";
import {
  BookOpen,
  CalendarDays,
  ChevronRight,
  ExternalLink,
  Heart,
  Link2,
  Mail,
  MapPinned,
  MessageCircle,
  QrCode,
  School,
  Sparkles,
  UsersRound,
  X,
} from "lucide-react";
import { useEffect, useId, useState } from "react";
import { siteConfig, type ProfileButton } from "@/config";

const iconMap = {
  book: BookOpen,
  map: MapPinned,
  users: UsersRound,
  sparkles: Sparkles,
  calendar: CalendarDays,
  heart: Heart,
  link: Link2,
  message: MessageCircle,
};

type ModalState =
  | { kind: "content"; item: Extract<ProfileButton, { type: "modal" }> }
  | { kind: "qr" }
  | null;

export function ProfilePage() {
  const [modal, setModal] = useState<ModalState>(null);
  const modalTitleId = useId();

  useEffect(() => {
    if (!modal) return;

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setModal(null);
    };

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", closeOnEscape);

    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [modal]);

  return (
    <main className="min-h-dvh overflow-x-hidden bg-[#f7fafe] text-slate-800">
      <header className="sticky top-0 z-30 border-b border-white/15 bg-[#2878e3]/95 text-white shadow-[0_8px_30px_rgba(38,103,193,0.16)] backdrop-blur">
        <div className="mx-auto flex h-[72px] max-w-5xl items-center justify-between px-4 sm:h-20 sm:px-8">
          <div className="flex min-w-0 items-center gap-3">
            <Image
              src={siteConfig.avatar}
              width={44}
              height={44}
              alt={`${siteConfig.nickname}头像`}
              className="size-11 shrink-0 rounded-full border-2 border-white/90 bg-[#fff4c6] object-cover"
              priority
            />
            <div className="min-w-0">
              <p className="truncate text-base font-bold tracking-wide sm:text-lg">
                {siteConfig.nickname}
              </p>
              <p className="truncate text-xs text-blue-100 sm:text-sm">
                {siteConfig.tagline}
              </p>
            </div>
          </div>
          <a
            href={`mailto:${siteConfig.contact.email}`}
            aria-label="发送邮件"
            className="grid size-10 shrink-0 place-items-center rounded-full bg-white/12 transition hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <Mail className="size-[18px]" />
          </a>
        </div>
      </header>

      <div className="relative isolate overflow-hidden">
        <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[440px] bg-[radial-gradient(circle_at_50%_-15%,rgba(91,170,255,0.22),transparent_62%)]" />
        <div className="pointer-events-none absolute left-[8%] top-24 -z-10 size-40 rounded-full bg-yellow-200/20 blur-3xl" />
        <div className="pointer-events-none absolute right-[7%] top-48 -z-10 size-48 rounded-full bg-blue-200/25 blur-3xl" />

        <section className="mx-auto max-w-3xl px-4 pb-12 pt-10 sm:px-8 sm:pb-16 sm:pt-14">
          <div className="text-center">
            <div className="relative mx-auto w-fit">
              <div className="absolute -inset-2 rounded-full bg-gradient-to-br from-blue-100 to-yellow-100 opacity-90" />
              <Image
                src={siteConfig.avatar}
                width={132}
                height={132}
                alt={`${siteConfig.nickname}的个人头像`}
                className="relative size-28 rounded-full border-[5px] border-white bg-[#fff4c6] object-cover shadow-[0_14px_38px_rgba(51,93,143,0.17)] sm:size-[132px]"
                priority
              />
              <span
                className="absolute bottom-2 right-1 size-5 rounded-full border-[3px] border-white bg-emerald-400 sm:bottom-3 sm:size-6"
                aria-label={siteConfig.statusText}
                title={siteConfig.statusText}
              />
            </div>

            <h1 className="mt-6 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-[34px]">
              {siteConfig.nickname}
            </h1>
            <div className="mt-3 flex items-center justify-center gap-1.5 text-sm font-medium text-blue-700">
              <School className="size-4" />
              <span>{siteConfig.school.name}</span>
            </div>
            <p className="mt-2 text-sm text-slate-500">{siteConfig.school.role}</p>
            <p className="mx-auto mt-4 max-w-xl text-[15px] leading-7 text-slate-600 sm:text-base">
              {siteConfig.school.description}
            </p>

            <div className="mt-5 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs text-slate-400 sm:text-sm">
              <span className="inline-flex items-center gap-1.5">
                <MessageCircle className="size-3.5" />
                微信：{siteConfig.contact.wechat}
              </span>
              <span>QQ：{siteConfig.contact.qq}</span>
            </div>
          </div>

          <div className="mt-9 flex items-center gap-3 sm:mt-11">
            <span className="h-px flex-1 bg-gradient-to-r from-transparent to-slate-200" />
            <p className="text-xs font-semibold tracking-[0.2em] text-slate-400">
              快速了解
            </p>
            <span className="h-px flex-1 bg-gradient-to-l from-transparent to-slate-200" />
          </div>

          <div className="mt-5 grid grid-cols-2 gap-3 sm:gap-4">
            {siteConfig.buttons.map((item) => {
              const Icon = iconMap[item.icon];
              const content = (
                <>
                  <span className="grid size-8 shrink-0 place-items-center rounded-xl bg-white/70 text-amber-700 shadow-sm sm:size-9">
                    <Icon className="size-4 sm:size-[18px]" strokeWidth={2} />
                  </span>
                  <span className="min-w-0 flex-1 break-all text-left text-[13px] font-semibold leading-5 text-slate-700 sm:text-[15px]">
                    {item.label}
                  </span>
                  {item.type === "link" ? (
                    <ExternalLink className="size-3.5 shrink-0 text-amber-700/55" />
                  ) : (
                    <ChevronRight className="size-4 shrink-0 text-amber-700/55" />
                  )}
                </>
              );

              const className =
                "group flex min-h-[68px] min-w-0 items-center gap-2 rounded-2xl border border-amber-200/60 bg-[#fff7d9] px-2.5 py-3 shadow-[0_7px_20px_rgba(146,116,37,0.06)] transition hover:-translate-y-0.5 hover:border-amber-300 hover:bg-[#fff3c4] hover:shadow-[0_10px_25px_rgba(146,116,37,0.1)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500 sm:min-h-[76px] sm:gap-3 sm:px-4";

              return item.type === "link" ? (
                <a
                  key={item.label}
                  href={item.href}
                  target={item.href.startsWith("http") ? "_blank" : undefined}
                  rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  className={className}
                >
                  {content}
                </a>
              ) : (
                <button
                  key={item.label}
                  type="button"
                  className={className}
                  onClick={() => setModal({ kind: "content", item })}
                >
                  {content}
                </button>
              );
            })}
          </div>

          <div className="mt-10 text-center sm:mt-12">
            <button
              type="button"
              onClick={() => setModal({ kind: "qr" })}
              className="group inline-flex flex-col items-center rounded-2xl p-2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-500"
              aria-label="放大微信二维码"
            >
              <span className="rounded-2xl border border-slate-200 bg-white p-2 shadow-[0_10px_30px_rgba(51,93,143,0.1)] transition group-hover:-translate-y-1 group-hover:shadow-[0_14px_35px_rgba(51,93,143,0.15)]">
                <Image
                  src={siteConfig.qrCode}
                  width={92}
                  height={117}
                  alt={siteConfig.qrCodeAlt}
                  className="h-[92px] w-auto rounded-lg object-contain sm:h-[104px]"
                />
              </span>
              <span className="mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-slate-500">
                <QrCode className="size-4 text-emerald-500" />
                点击放大微信二维码
              </span>
            </button>
          </div>

          <footer className="mt-10 border-t border-slate-200/80 pt-6 text-center text-xs leading-6 text-slate-400">
            <p>愿你的大学生活，从一个好问题开始。</p>
            <p>© {new Date().getFullYear()} {siteConfig.nickname}</p>
          </footer>
        </section>
      </div>

      {modal && (
        <div
          className="fixed inset-0 z-50 grid place-items-center bg-slate-950/45 p-4 backdrop-blur-[3px] motion-safe:animate-[fadeIn_180ms_ease-out]"
          role="presentation"
          onMouseDown={(event) => {
            if (event.currentTarget === event.target) setModal(null);
          }}
        >
          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby={modalTitleId}
            className="relative w-full max-w-md rounded-[28px] border border-white/80 bg-white p-6 shadow-[0_24px_80px_rgba(15,23,42,0.28)] motion-safe:animate-[modalIn_220ms_ease-out] sm:p-8"
          >
            <button
              type="button"
              onClick={() => setModal(null)}
              className="absolute right-4 top-4 grid size-9 place-items-center rounded-full bg-slate-100 text-slate-500 transition hover:bg-slate-200 hover:text-slate-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500"
              aria-label="关闭弹窗"
              autoFocus
            >
              <X className="size-[18px]" />
            </button>

            {modal.kind === "qr" ? (
              <div className="text-center">
                <div className="mx-auto grid size-12 place-items-center rounded-2xl bg-emerald-50 text-emerald-500">
                  <QrCode className="size-6" />
                </div>
                <h2 id={modalTitleId} className="mt-4 text-xl font-bold text-slate-900">
                  添加我的微信
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  扫码时请备注“新生咨询”
                </p>
                <div className="mx-auto mt-6 w-fit rounded-3xl border border-slate-200 bg-white p-4 shadow-inner">
                  <Image
                    src={siteConfig.qrCode}
                    width={320}
                    height={408}
                    alt={siteConfig.qrCodeAlt}
                    className="h-auto max-h-[62vh] w-[min(66vw,300px)] rounded-xl object-contain"
                  />
                </div>
                <p className="mt-4 text-sm font-medium text-slate-500">
                  微信号：{siteConfig.contact.wechat}
                </p>
              </div>
            ) : (
              <div>
                <span className="grid size-12 place-items-center rounded-2xl bg-amber-50 text-amber-600">
                  <Sparkles className="size-6" />
                </span>
                <h2 id={modalTitleId} className="mt-5 pr-8 text-xl font-bold text-slate-900">
                  {modal.item.title}
                </h2>
                <p className="mt-4 text-[15px] leading-7 text-slate-600">
                  {modal.item.content}
                </p>
                <button
                  type="button"
                  onClick={() => setModal(null)}
                  className="mt-7 w-full rounded-2xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500"
                >
                  知道了
                </button>
              </div>
            )}
          </section>
        </div>
      )}
    </main>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import {
  BookOpen,
  Building2,
  CalendarDays,
  FileText,
  Home,
  Map,
  Newspaper,
  Phone,
  Rss,
} from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "แผนผังเว็บไซต์",
  description:
    "รวมลิงก์สำคัญทั้งหมดของเว็บไซต์คณะเทคโนโลยีอุตสาหกรรม มหาวิทยาลัยนครพนม",
};

type SitemapLink = {
  label: string;
  href: string;
  note?: string;
};

type SitemapGroup = {
  title: string;
  links: readonly SitemapLink[];
};

const sections = [
  {
    number: "01",
    title: "หน้าหลักและข้อมูลคณะ",
    icon: Building2,
    description: "รู้จักคณะ ติดตามภาพรวม และเข้าถึงบริการสำคัญ",
    groups: [
      {
        title: "หน้าหลัก",
        links: [
          { label: "หน้าแรก", href: "/", note: "ภาพรวมเว็บไซต์" },
          { label: "บริการออนไลน์", href: "/#services", note: "ระบบและบริการสำหรับนักศึกษา" },
        ],
      },
      {
        title: "เกี่ยวกับคณะ",
        links: [
          { label: "ประวัติความเป็นมา", href: "/about/history" },
          { label: "ติดต่อคณะ", href: "/contact" },
        ],
      },
    ],
  },
  {
    number: "02",
    title: "หลักสูตรและการศึกษา",
    icon: BookOpen,
    description: "ค้นหาหลักสูตรตั้งแต่ระดับประกาศนียบัตรถึงบัณฑิตศึกษา",
    groups: [
      {
        title: "ภาพรวมหลักสูตร",
        links: [{ label: "หลักสูตรทั้งหมด", href: "/programs", note: "เลือกดูตามระดับการศึกษา" }],
      },
      {
        title: "ระดับประกาศนียบัตร",
        links: [
          { label: "ประกาศนียบัตรวิชาชีพ (ปวช.)", href: "/programs/vocational" },
          { label: "ประกาศนียบัตรวิชาชีพชั้นสูง (ปวส.)", href: "/programs/high-vocational" },
        ],
      },
      {
        title: "ระดับปริญญา",
        links: [
          { label: "ปริญญาตรี", href: "/programs/bachelor" },
          { label: "ปริญญาโท", href: "/programs/master" },
          { label: "ปริญญาเอก", href: "/programs/phd" },
        ],
      },
    ],
  },
  {
    number: "03",
    title: "ข่าวสารและโอกาส",
    icon: Newspaper,
    description: "รวมข่าว กิจกรรม ประกาศ และโอกาสสำหรับนักศึกษาและบุคลากร",
    groups: [
      {
        title: "ข่าวสาร",
        links: [
          { label: "ข่าวสารและกิจกรรม", href: "/news" },
          { label: "การเรียนรู้", href: "/news/learning" },
          { label: "ข่าวประกาศ", href: "/news/announcements" },
        ],
      },
      {
        title: "โอกาสและกำหนดการ",
        links: [
          { label: "ข่าวรับสมัครงาน", href: "/news/jobs" },
          { label: "ทุนการศึกษา", href: "/scholarships" },
          { label: "ปฏิทินกิจกรรม", href: "/calendar" },
        ],
      },
    ],
  },
  {
    number: "04",
    title: "ติดต่อและข้อมูลระบบ",
    icon: FileText,
    description: "ช่องทางติดต่อ นโยบายเว็บไซต์ และข้อมูลสำหรับระบบอ่านข่าว",
    groups: [
      {
        title: "ติดต่อและนโยบาย",
        links: [
          { label: "ติดต่อเรา", href: "/contact" },
          { label: "นโยบายคุกกี้และความเป็นส่วนตัว", href: "/cookie-policy" },
          { label: "แผนผังเว็บไซต์", href: "/sitemap" },
        ],
      },
      {
        title: "สำหรับระบบและแอปอ่านข่าว",
        links: [
          { label: "RSS Feed", href: "/feed.xml", note: "ติดตามข่าวล่าสุดในรูปแบบ RSS" },
          { label: "XML Sitemap", href: "/sitemap.xml", note: "รายการ URL สำหรับเครื่องมือค้นหา" },
        ],
      },
    ],
  },
] as const satisfies readonly {
  number: string;
  title: string;
  icon: typeof Building2;
  description: string;
  groups: readonly SitemapGroup[];
}[];

export default function SitemapPage() {
  return (
    <>
      <Navigation />
      <main className="min-h-screen bg-slate-100">
        <section className="relative isolate overflow-hidden bg-[var(--color-academic-navy)] px-4 pb-32 pt-16 text-white sm:pb-40 sm:pt-20">
          <div className="absolute inset-0 -z-20 bg-[radial-gradient(circle_at_72%_35%,rgba(56,189,248,0.26),transparent_34%),linear-gradient(115deg,rgba(15,23,42,0.2),rgba(7,59,92,0.82))]" />
          <div className="absolute -right-20 top-0 -z-10 h-80 w-80 rounded-full border-[54px] border-white/[0.05] sm:right-10 sm:h-96 sm:w-96" />
          <div className="absolute bottom-0 left-1/4 -z-10 h-44 w-44 rotate-45 rounded-[3rem] border border-white/10" />

          <div className="mx-auto max-w-7xl sm:px-2">
            <nav aria-label="เส้นทางนำทาง" className="flex items-center gap-2 text-base text-sky-100">
              <Home size={17} aria-hidden="true" />
              <Link href="/" className="rounded-sm hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">
                หน้าแรก
              </Link>
              <span aria-hidden="true">/</span>
              <span className="text-white">แผนผังเว็บไซต์</span>
            </nav>

            <div className="mt-10 flex max-w-3xl items-start gap-5 sm:mt-14 sm:gap-7">
              <span className="grid h-16 w-16 shrink-0 place-items-center rounded-2xl border border-white/15 bg-white/10 shadow-lg shadow-slate-950/10 backdrop-blur sm:h-20 sm:w-20">
                <Map size={36} aria-hidden="true" />
              </span>
              <div>
                <p className="text-base font-semibold uppercase tracking-[0.22em] text-sky-200">Site Map</p>
                <h1 className="mt-2 text-4xl font-bold leading-tight sm:text-6xl">แผนผังเว็บไซต์</h1>
                <p className="mt-4 text-lg leading-8 text-sky-100">
                  ค้นหาทุกหน้าสำคัญของคณะเทคโนโลยีอุตสาหกรรมได้จากที่เดียว
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="relative z-10 mx-auto -mt-20 max-w-7xl px-4 pb-16 sm:-mt-24 sm:px-6 sm:pb-24 lg:px-8">
          <div className="overflow-hidden rounded-[2rem] border border-white/80 bg-white shadow-[0_30px_80px_-36px_rgba(15,45,65,0.45)]">
            <header className="border-b border-slate-200 px-6 py-7 sm:px-10 lg:px-12">
              <p className="text-base font-medium text-slate-500">เมนูทั้งหมดของเว็บไซต์</p>
              <div className="mt-2 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
                <h2 className="text-3xl font-bold text-[var(--color-academic-navy)] sm:text-4xl">เลือกหัวข้อที่ต้องการ</h2>
                <p className="text-base text-slate-500">4 หมวดหลัก · 21 หน้าสำคัญ</p>
              </div>
            </header>

            <div className="divide-y divide-slate-200">
              {sections.map(({ number, title, icon: Icon, description, groups }) => (
                <article key={title} className="grid gap-8 px-6 py-10 sm:px-10 lg:grid-cols-[280px_1fr] lg:gap-14 lg:px-12 lg:py-14">
                  <div>
                    <div className="flex items-center gap-4">
                      <span className="grid h-12 w-12 place-items-center rounded-2xl bg-sky-50 text-[var(--color-academic-navy)] ring-1 ring-sky-100">
                        <Icon size={24} aria-hidden="true" />
                      </span>
                      <span className="text-base font-bold tracking-[0.16em] text-sky-600">{number}</span>
                    </div>
                    <h3 className="mt-5 text-2xl font-bold text-[var(--color-academic-navy)]">{title}</h3>
                    <p className="mt-3 text-base leading-7 text-slate-500">{description}</p>
                  </div>

                  <div className="relative grid gap-8 border-l-2 border-sky-100 pl-7 sm:grid-cols-2 sm:gap-x-12 lg:pl-10">
                    <span className="absolute -left-[7px] top-1 h-3 w-3 rounded-full border-[3px] border-white bg-sky-600 ring-2 ring-sky-600" />
                    {groups.map((group) => (
                      <nav key={group.title} aria-label={`${title}: ${group.title}`}>
                        <h4 className="border-b border-slate-200 pb-3 text-lg font-bold text-slate-900">{group.title}</h4>
                        <ul className="mt-2 divide-y divide-slate-100">
                          {group.links.map((link) => (
                            <li key={link.href}>
                              <Link
                                href={link.href}
                                className="group block rounded-lg py-3 text-base text-slate-600 transition-colors hover:text-sky-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600"
                              >
                                <span className="flex items-start gap-3">
                                  <span className="mt-[0.6rem] h-1.5 w-1.5 shrink-0 rounded-full bg-sky-300 transition-colors group-hover:bg-sky-600" />
                                  <span>
                                    <span className="font-medium">{link.label}</span>
                                    {"note" in link && link.note ? (
                                      <span className="mt-1 block text-sm leading-6 text-slate-400">{link.note}</span>
                                    ) : null}
                                  </span>
                                </span>
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </nav>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-[1fr_auto] md:items-center">
            <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8">
              <div className="flex items-start gap-4">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-sky-50 text-sky-700">
                  <CalendarDays size={21} aria-hidden="true" />
                </span>
                <div>
                  <h2 className="text-xl font-bold text-[var(--color-academic-navy)]">หาไม่พบหน้าที่ต้องการ?</h2>
                  <p className="mt-2 text-base leading-7 text-slate-500">สอบถามข้อมูลเพิ่มเติมกับคณะได้ในวันและเวลาราชการ</p>
                </div>
              </div>
            </div>
            <div className="flex flex-wrap gap-3 md:justify-end">
              <Link href="/feed.xml" className="inline-flex min-h-12 items-center gap-2 rounded-full border border-slate-300 bg-white px-5 py-3 text-base font-semibold text-[var(--color-academic-navy)] transition hover:border-sky-300 hover:bg-sky-50">
                <Rss size={18} aria-hidden="true" /> RSS Feed
              </Link>
              <Link href="/contact" className="inline-flex min-h-12 items-center gap-2 rounded-full bg-[var(--color-academic-navy)] px-6 py-3 text-base font-semibold text-white transition hover:bg-sky-800">
                <Phone size={18} aria-hidden="true" /> ติดต่อเรา
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

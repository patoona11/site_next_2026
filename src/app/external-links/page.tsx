import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  BookOpen,
  Building2,
  ChevronRight,
  ExternalLink,
  Globe,
  GraduationCap,
  Home,
  Laptop,
  Network,
  UsersRound,
} from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Link ระบบภายนอก",
  description:
    "ศูนย์รวมลิงก์ระบบสารสนเทศและบริการออนไลน์ภายนอก สำหรับนักศึกษา บุคลากร และผู้ติดต่อ คณะเทคโนโลยีอุตสาหกรรม มหาวิทยาลัยนครพนม",
};

type ExternalLinkItem = {
  title: string;
  description: string;
  href: string;
  tag: string;
};

type ExternalLinkGroup = {
  id: string;
  title: string;
  subtitle: string;
  icon: typeof Laptop;
  items: readonly ExternalLinkItem[];
};

const linkGroups: readonly ExternalLinkGroup[] = [
  {
    id: "students",
    title: "ระบบบริการการศึกษาและนักศึกษา",
    subtitle: "ระบบลงทะเบียนเรียน ตรวจสอบผลการเรียน และข้อมูลการรับสมัคร",
    icon: GraduationCap,
    items: [
      {
        title: "ระบบบริการการศึกษา (REG NPU)",
        description: "ลงทะเบียนเรียน ตรวจสอบตารางเรียน ตารางสอบ และผลการเรียนออนไลน์",
        href: "https://reg.npu.ac.th",
        tag: "นักศึกษา",
      },
      {
        title: "รับสมัครนักศึกษาใหม่ มนพ.",
        description: "ระบบรับสมัครคัดเลือกเข้าศึกษาต่อระดับ ปวช. ปวส. ปริญญาตรี และบัณฑิตศึกษา",
        href: "https://admission.npu.ac.th",
        tag: "รับสมัคร",
      },
      {
        title: "สำนักวิทยบริการและเทคโนโลยีสารสนเทศ",
        description: "สืบค้นทรัพยากรสารสนเทศ ห้องสมุดดิจิทัล และฐานข้อมูลงานวิจัย",
        href: "https://arit.npu.ac.th",
        tag: "ห้องสมุด / ฐานข้อมูล",
      },
      {
        title: "ระบบงานวิชาการ (EDU NPU)",
        description: "ระบบสนับสนุนการจัดการเรียนการสอนและบริการวิชาการ มหาวิทยาลัยนครพนม",
        href: "https://edu.npu.ac.th/",
        tag: "วิชาการ",
      },
      {
        title: "ระบบสมัครงาน มหาวิทยาลัยนครพนม",
        description: "ประกาศรับสมัครงานและระบบสมัครงานออนไลน์ของมหาวิทยาลัยนครพนม",
        href: "https://job.npu.ac.th/",
        tag: "สมัครงาน",
      },
    ],
  },
  {
    id: "university",
    title: "ระบบบริหารงานและเครือข่ายมหาวิทยาลัย",
    subtitle: "เว็บไซต์หลัก หน่วยงานกลาง และระบบสารสนเทศของมหาวิทยาลัยนครพนม",
    icon: Building2,
    items: [
      {
        title: "มหาวิทยาลัยนครพนม (NPU)",
        description: "เว็บไซต์หลักมหาวิทยาลัยนครพนม ข่าวสาร ประกาศ และหน่วยงานภายใน",
        href: "https://www.npu.ac.th",
        tag: "มหาวิทยาลัย",
      },
      {
        title: "ระบบสารสนเทศคณะ (เดิม)",
        description: "หน้าข้อมูลและบริการระบบภายนอกเดิมของคณะเทคโนโลยีอุตสาหกรรม",
        href: "https://itech.npu.ac.th/home/",
        tag: "ระบบเดิม",
      },
      {
        title: "Facebook คณะเทคโนโลยีอุตสาหกรรม",
        description: "ติดตามข่าวสาร กิจกรรม และประกาศประชาสัมพันธ์ล่าสุดทาง Facebook",
        href: "https://www.facebook.com/itech.npu.ac.th",
        tag: "โซเชียลมีเดีย",
      },
    ],
  },
  {
    id: "faculty",
    title: "บริการภายในเว็บไซต์คณะ",
    subtitle: "หน้าข้อมูลสำคัญภายในเว็บไซต์คณะเทคโนโลยีอุตสาหกรรม",
    icon: Network,
    items: [
      {
        title: "หลักสูตรที่เปิดสอน",
        description: "รายละเอียดหลักสูตรระดับ ปวช. ปวส. ปริญญาตรี ปริญญาโท และปริญญาเอก",
        href: "/programs",
        tag: "ภายในเว็บ",
      },
      {
        title: "ปฏิทินกิจกรรมและวิชาการ",
        description: "กำหนดการสำคัญ กิจกรรมคณะ และตารางเวลาตลอดปีการศึกษา",
        href: "/calendar",
        tag: "ภายในเว็บ",
      },
      {
        title: "ข่าวรับสมัครงานและทุนการศึกษา",
        description: "ประกาศรับสมัครบุคลากร ทุนการศึกษา และโอกาสพัฒนาทักษะ",
        href: "/scholarships",
        tag: "ภายในเว็บ",
      },
      {
        title: "ข่าวสารและประกาศทั้งหมด",
        description: "รวมข่าวกิจกรรม ข่าวประกาศ ข่าวรับสมัครงาน และแหล่งเรียนรู้",
        href: "/news",
        tag: "ภายในเว็บ",
      },
      {
        title: "เกี่ยวกับคณะและติดต่อเรา",
        description: "ประวัติความเป็นมา ที่ตั้ง แผนที่ และช่องทางติดต่อคณะ",
        href: "/contact",
        tag: "ภายในเว็บ",
      },
      {
        title: "แผนผังเว็บไซต์ (Site Map)",
        description: "ดูโครงสร้างและลิงก์ทุกหน้าภายในเว็บไซต์คณะเทคโนโลยีอุตสาหกรรม",
        href: "/sitemap",
        tag: "ภายในเว็บ",
      },
    ],
  },
] as const;

export default function ExternalLinksPage() {
  return (
    <>
      <Navigation />
      <main className="min-h-screen bg-slate-50">
        {/* Hero Banner */}
        <section className="relative overflow-hidden bg-[var(--color-academic-navy)] text-white">
          <div className="absolute inset-0">
            <Image
              src="/external-links-banner.jpg"
              alt="แบนเนอร์ศูนย์รวม Link ระบบภายนอก คณะเทคโนโลยีอุตสาหกรรม มหาวิทยาลัยนครพนม"
              fill
              priority
              className="object-cover object-center opacity-75"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#0d283b] via-[#153b56]/90 to-[#153b56]/45" />
          </div>

          <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
            <div className="flex items-center gap-2 text-sm text-blue-100">
              <Home size={15} />
              <Link href="/" className="hover:text-white">
                หน้าแรก
              </Link>
              <ChevronRight size={14} />
              <span>Link ระบบภายนอก</span>
            </div>

            <div className="mt-8 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <div className="flex items-start gap-5">
                <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-white/10 text-[var(--color-academic-gold-light)] backdrop-blur-sm">
                  <Globe size={28} />
                </span>
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[var(--color-academic-gold-light)]">
                    External Systems &amp; Online Services
                  </p>
                  <h1 className="mt-2 text-3xl font-bold sm:text-5xl">
                    Link ระบบภายนอก
                  </h1>
                  <p className="mt-4 max-w-2xl leading-7 text-blue-100">
                    ศูนย์รวมลิงก์ระบบสารสนเทศและบริการออนไลน์ภายนอก สำหรับนักศึกษา
                    คณาจารย์ บุคลากร และผู้ติดต่อ คณะเทคโนโลยีอุตสาหกรรม
                    มหาวิทยาลัยนครพนม
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-3">
                <a
                  href="#students"
                  className="inline-flex items-center gap-2 rounded-full bg-[var(--color-academic-gold)] px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-sky-950/30 transition hover:bg-[var(--color-academic-gold-dark)]"
                >
                  <UsersRound size={16} />
                  สำหรับนักศึกษา
                </a>
                <a
                  href="#university"
                  className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-5 py-2.5 text-sm font-semibold text-white backdrop-blur-sm transition hover:bg-white/20"
                >
                  <BookOpen size={16} />
                  ระบบมหาวิทยาลัย
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Link Groups */}
        <section className="mx-auto max-w-7xl space-y-12 px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          {linkGroups.map((group) => {
            const GroupIcon = group.icon;
            return (
              <div key={group.id} id={group.id} className="scroll-mt-24">
                <div className="mb-6 flex items-center gap-4">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-[var(--color-academic-navy)] text-[var(--color-academic-gold-light)] shadow-sm">
                    <GroupIcon size={22} />
                  </span>
                  <div>
                    <h2 className="text-2xl font-bold text-[var(--color-academic-navy)]">
                      {group.title}
                    </h2>
                    <p className="mt-1 text-sm text-slate-500">{group.subtitle}</p>
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {group.items.map((item) => {
                    const isExternal = item.href.startsWith("http");
                    const cardClass =
                      "group flex h-full flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-[var(--color-academic-gold)] hover:shadow-lg";

                    const cardContent = (
                      <>
                        <div>
                          <div className="flex items-center justify-between gap-3">
                            <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-50 px-3 py-1 text-xs font-semibold text-[var(--color-academic-navy)]">
                              <ExternalLink size={12} />
                              {item.tag}
                            </span>
                            <ArrowUpRight className="h-5 w-5 text-slate-400 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--color-academic-gold-dark)]" />
                          </div>
                          <h3 className="mt-4 text-lg font-bold text-[var(--color-academic-navy)] group-hover:text-[var(--color-academic-gold-dark)]">
                            {item.title}
                          </h3>
                          <p className="mt-2 text-sm leading-6 text-slate-500">
                            {item.description}
                          </p>
                        </div>
                        <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4 text-xs font-medium text-slate-400">
                          <span className="truncate">{item.href}</span>
                          <span className="shrink-0 font-semibold text-[var(--color-academic-gold-dark)]">
                            เปิดใช้งาน →
                          </span>
                        </div>
                      </>
                    );

                    return isExternal ? (
                      <a
                        key={item.title}
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={cardClass}
                      >
                        {cardContent}
                      </a>
                    ) : (
                      <Link key={item.title} href={item.href} className={cardClass}>
                        {cardContent}
                      </Link>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </section>
      </main>
      <Footer />
    </>
  );
}

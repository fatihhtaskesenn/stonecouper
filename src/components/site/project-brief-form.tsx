"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { toast } from "sonner";
import {
  ArrowLeft,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Clock,
  Globe,
  Laptop,
  Loader2,
  Smartphone,
} from "lucide-react";
import { cn } from "@/lib/utils/cn";

export type ProjectBriefType = "mobil" | "web" | "masaustu";

interface QuestionGroup {
  id: string;
  label: string;
  helper?: string;
  multi?: boolean;
  options: string[];
}

interface ProjectTypeConfig {
  id: ProjectBriefType;
  shortLabel: string;
  eyebrow: string;
  title: string;
  description: string;
  serviceInterest: string;
  notesPlaceholder: string;
  icon: React.ComponentType<{ className?: string }>;
  questions: QuestionGroup[];
}

export const PROJECT_BRIEF_CONFIGS: Record<ProjectBriefType, ProjectTypeConfig> = {
  mobil: {
    id: "mobil",
    shortLabel: "Mobil Uygulama",
    eyebrow: "iOS & Android",
    title: "Mobil Uygulama Projenizi Anlatın",
    description:
      "Aklınızdaki mobil uygulama için hedef platformu ve temel ihtiyaçları işaretleyin; size özel kapsam, süre ve anahtar teslim teklifimizi hazırlayalım.",
    serviceInterest: "Özel Mobil Uygulama Projesi",
    notesPlaceholder:
      "Örn: Müşterilerimizin telefonla giriş yapıp randevu ve siparişlerini takip edebileceği, bildirim gönderebildiğimiz bir uygulama hayal ediyoruz...",
    icon: Smartphone,
    questions: [
      {
        id: "platform",
        label: "Hangi platformlarda çalışsın?",
        options: [
          "iOS & Android (Her İkisi)",
          "Sadece iOS (App Store)",
          "Sadece Android (Google Play)",
          "Henüz karar vermedim",
        ],
      },
      {
        id: "appType",
        label: "Uygulamanız hangi türe daha yakın?",
        options: [
          "E-Ticaret / Sipariş Uygulaması",
          "Randevu & Müşteri Sadakat",
          "Sosyal / Topluluk / İçerik",
          "Saha Ekibi / İşletme İçi Kullanım",
          "Eğitim / Kurs / Danışmanlık",
          "Özgün Girişim / Startup Fikri",
        ],
      },
      {
        id: "features",
        label: "İhtiyaç duyduğunuz özellikler",
        helper: "Birden fazla seçebilirsiniz",
        multi: true,
        options: [
          "Üyelik & SMS ile Giriş",
          "Anlık Bildirim (Push)",
          "Uygulama İçi Ödeme",
          "Harita & Konum Takibi",
          "Web Yönetim Paneli (Admin)",
          "App Store & Play Store Yayınlama",
          "Çevrimdışı Çalışma",
          "Mesajlaşma / Canlı Destek",
        ],
      },
    ],
  },
  web: {
    id: "web",
    shortLabel: "Web & İş Yazılımı",
    eyebrow: "Web & Otomasyon",
    title: "Web Sitenizi veya İş Yazılımınızı Planlayalım",
    description:
      "Tanıtım sitesi, e-ticaret mağazası ya da işletmenize özel bir web paneli... Temel ihtiyaçlarınızı seçin, projenizi doğrudan şekillendirelim.",
    serviceInterest: "Özel Web Sitesi & İş Yazılımı Projesi",
    notesPlaceholder:
      "Örn: Hem kendi sitemizden komisyonsuz satış yapmak hem de stok ve cari hesaplarımızı tek panelden yönetmek istiyoruz...",
    icon: Globe,
    questions: [
      {
        id: "webType",
        label: "Nasıl bir web projesi düşünüyorsunuz?",
        options: [
          "Kurumsal Tanıtım Sitesi",
          "E-Ticaret Mağazası",
          "Randevu / Rezervasyon Sistemi",
          "Özel Yönetim Paneli / CRM / Muhasebe",
          "Pazaryeri / Çok Satıcılı Platform",
          "Web Uygulaması (SaaS / Portal)",
        ],
      },
      {
        id: "features",
        label: "Sistemde olmasını istediğiniz özellikler",
        helper: "Birden fazla seçebilirsiniz",
        multi: true,
        options: [
          "Online Ödeme (Sanal POS)",
          "Trendyol / Hepsiburada Entegrasyonu",
          "Stok & Ön Muhasebe Paneli",
          "Online Randevu & SMS Hatırlatma",
          "Çoklu Dil Desteği",
          "Özel Alan Adı & Kurumsal E-Posta",
          "Mevcut Yazılım / API Entegrasyonu",
          "SEO & Google Hız Optimizasyonu",
        ],
      },
      {
        id: "designStage",
        label: "Tasarım ve mevcut durumunuz",
        options: [
          "Sıfırdan özel tasarım istiyorum",
          "Beğendiğim örnek siteler var",
          "Mevcut sitemin yenilenmesini istiyorum",
        ],
      },
    ],
  },
  masaustu: {
    id: "masaustu",
    shortLabel: "Masaüstü Yazılım",
    eyebrow: "Windows & macOS",
    title: "Masaüstü Yazılım İhtiyacınızı Belirleyin",
    description:
      "Bilgisayarlarda yüksek hızla çalışan, donanımla konuşan ve internetsiz ortamda bile kesintisiz işleyen özel masaüstü yazılımınızı birlikte kurgulayalım.",
    serviceInterest: "Özel Masaüstü Yazılım Projesi",
    notesPlaceholder:
      "Örn: Mağaza kasasında barkod okuyucu ve fiş yazıcı ile çalışan, internetsiz ortamda bile satış kesmeyen bir sistem arıyoruz...",
    icon: Laptop,
    questions: [
      {
        id: "os",
        label: "Hangi işletim sistemlerinde çalışsın?",
        options: ["Windows", "macOS", "Windows & macOS (Her İkisi)"],
      },
      {
        id: "desktopPurpose",
        label: "Yazılımın ana kullanım amacı nedir?",
        options: [
          "Kasa, Satış & POS Programı",
          "Stok, Depo & Barkod Takibi",
          "Üretim, Atölye & Sipariş Takibi",
          "Ön Muhasebe & Cari Hesap Sistemi",
          "Teknik Servis / İş Emri Takibi",
          "Sektöre Özel Otomasyon Yazılımı",
        ],
      },
      {
        id: "hardware",
        label: "Donanım ve altyapı ihtiyaçlarınız",
        helper: "Birden fazla seçebilirsiniz",
        multi: true,
        options: [
          "İnternetsiz (Çevrimdışı) Çalışma",
          "Barkod Okuyucu & Etiket Yazıcı",
          "Fiş / Termal Yazıcı & POS",
          "Çoklu Şube / Bulut Senkronizasyonu",
          "Personel Yetkilendirme",
          "Excel / PDF Raporlama & E-Fatura",
          "Web / Mobil ile Eşzamanlı Çalışma",
        ],
      },
    ],
  },
};

const TIMELINE_OPTIONS = [
  "Hemen başlamak istiyorum",
  "1 ay içinde planlıyorum",
  "Fikir / fiyat araştırmasındayım",
];

const TYPE_ORDER: ProjectBriefType[] = ["mobil", "web", "masaustu"];

export function ProjectBriefForm({
  initialType,
}: {
  initialType: ProjectBriefType;
}) {
  const router = useRouter();
  const shouldReduceMotion = useReducedMotion();
  const [activeType, setActiveType] = React.useState<ProjectBriefType>(initialType);
  const [answers, setAnswers] = React.useState<Record<string, string[]>>({});
  const [timeline, setTimeline] = React.useState<string>("");
  const [notes, setNotes] = React.useState("");
  const [fullName, setFullName] = React.useState("");
  const [phone, setPhone] = React.useState("");
  const [city, setCity] = React.useState("");
  const [website, setWebsite] = React.useState("");
  const [kvkkAccepted, setKvkkAccepted] = React.useState(false);
  const [submitting, setSubmitting] = React.useState(false);
  const [submitted, setSubmitted] = React.useState(false);

  const config = PROJECT_BRIEF_CONFIGS[activeType];
  const ActiveIcon = config.icon;

  const handleSwitchType = (nextType: ProjectBriefType) => {
    if (nextType === activeType) return;
    setActiveType(nextType);
    setAnswers({});
    setSubmitted(false);
    router.replace(`/proje-baslat/${nextType}`, { scroll: false });
  };

  const toggleOption = (groupId: string, option: string, multi?: boolean) => {
    setAnswers((prev) => {
      const current = prev[groupId] ?? [];
      if (multi) {
        return {
          ...prev,
          [groupId]: current.includes(option)
            ? current.filter((item) => item !== option)
            : [...current, option],
        };
      }
      return {
        ...prev,
        [groupId]: current[0] === option ? [] : [option],
      };
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (fullName.trim().length < 2) {
      toast.error("Lütfen adınızı ve soyadınızı girin.");
      return;
    }
    if (phone.trim().length < 7) {
      toast.error("Lütfen size ulaşabileceğimiz geçerli bir telefon numarası girin.");
      return;
    }
    if (!kvkkAccepted) {
      toast.error("Devam etmek için KVKK Aydınlatma Metni onay kutusunu işaretlemelisiniz.");
      return;
    }

    const summaryLines: string[] = [`[Proje Türü: ${config.shortLabel}]`];
    for (const group of config.questions) {
      const picked = answers[group.id];
      if (picked && picked.length > 0) {
        summaryLines.push(`${group.label}: ${picked.join(", ")}`);
      }
    }
    if (timeline) {
      summaryLines.push(`Başlangıç Planı: ${timeline}`);
    }
    if (notes.trim()) {
      summaryLines.push(`\nProje Detayı:\n${notes.trim()}`);
    }

    const formattedMessage = summaryLines.join("\n");
    if (formattedMessage.length < 10) {
      toast.error("Lütfen en az bir seçenek işaretleyin veya projenizi kısaca anlatın.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          full_name: fullName.trim(),
          email: "",
          phone: phone.trim(),
          company: city.trim(),
          service_interest: config.serviceInterest,
          budget: timeline || "",
          message: formattedMessage.slice(0, 2950),
          website,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        toast.error(data.error ?? "Talebiniz gönderilirken bir hata oluştu.");
        return;
      }
      setSubmitted(true);
      toast.success("Proje bilgileriniz bize ulaştı. 24 saat içinde dönüş yapacağız.");
    } catch {
      toast.error("Bağlantı hatası oluştu. Lütfen tekrar deneyin.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="mx-auto max-w-4xl px-4 pt-2 pb-16 sm:px-6 lg:px-8 lg:pt-8 lg:pb-24 space-y-8 sm:space-y-10">
      {/* Mobile-only compact top brand mark (scrolls naturally) */}
      <div className="mb-2 flex justify-center lg:hidden">
        <Link href="/" aria-label="STONE COUPER Ana Sayfa" className="inline-block overflow-hidden">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/logo/stone-couper-logo.png"
            alt="STONE COUPER"
            className="h-auto w-[104px] sm:w-[116px] -my-3 object-contain select-none"
          />
        </Link>
      </div>

      {/* Back navigation + Type Switcher */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <Link
          href="/services"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-neutral-500 hover:text-[#05192D] transition-colors w-fit"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Ürünler Sayfasına Dön
        </Link>

        <div className="grid grid-cols-3 gap-1 rounded-xl border border-[#05192D]/10 bg-white/80 p-1 shadow-[0_6px_20px_-14px_rgba(5,25,45,0.16)] backdrop-blur-sm">
          {TYPE_ORDER.map((typeKey) => {
            const item = PROJECT_BRIEF_CONFIGS[typeKey];
            const Icon = item.icon;
            const isSelected = typeKey === activeType;
            return (
              <button
                key={typeKey}
                type="button"
                onClick={() => handleSwitchType(typeKey)}
                className={cn(
                  "flex items-center justify-center gap-1.5 rounded-lg px-2.5 py-2 text-[11.5px] sm:text-xs font-semibold transition-all duration-200 cursor-pointer",
                  isSelected
                    ? "bg-[#05192D] text-white shadow-sm"
                    : "text-neutral-600 hover:text-[#05192D] hover:bg-[#05192D]/[0.04]"
                )}
              >
                <Icon className={cn("h-3.5 w-3.5 shrink-0", isSelected ? "text-[#38BDF8]" : "text-neutral-400")} />
                <span className="truncate">{item.shortLabel}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Editorial Header */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeType}
          initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={shouldReduceMotion ? undefined : { opacity: 0, y: -8 }}
          transition={{ duration: 0.25 }}
          className="space-y-3 border-b border-neutral-950/10 pb-7"
        >
          <div className="inline-flex items-center gap-2">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#0284C7]/25 bg-sky-50/90 text-[#0284C7]">
              <ActiveIcon className="h-4 w-4" />
            </span>
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#0284C7]">
              {config.eyebrow}
            </span>
          </div>
          <h1 className="font-[family-name:var(--font-display)] text-3xl sm:text-4xl font-bold tracking-tight text-[#05192D]">
            {config.title}
          </h1>
          <p className="max-w-2xl text-[15.5px] sm:text-base text-neutral-600 leading-relaxed">
            {config.description}
          </p>
        </motion.div>
      </AnimatePresence>

      {submitted ? (
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          className="rounded-2xl border border-emerald-600/25 bg-gradient-to-br from-emerald-50/90 via-white to-sky-50/40 p-7 sm:p-10 text-center space-y-5 shadow-[0_18px_40px_-22px_rgba(5,150,105,0.28)]"
        >
          <div className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-600 text-white shadow-lg shadow-emerald-600/25">
            <CheckCircle2 className="h-7 w-7" />
          </div>
          <div className="space-y-2">
            <h2 className="font-[family-name:var(--font-display)] text-2xl font-bold text-[#05192D]">
              Proje Bilgileriniz Alındı
            </h2>
            <p className="mx-auto max-w-md text-sm sm:text-[15px] text-neutral-600 leading-relaxed">
              <span className="font-semibold text-[#05192D]">{config.shortLabel}</span> projeniz için paylaştığınız detayları inceliyoruz. En geç{" "}
              <span className="font-semibold text-emerald-700">24 saat içinde</span> belirttiğiniz telefon numarasından size dönüş yapacağız.
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <Link href="/services" className="btn-sc-primary inline-flex h-10 items-center gap-2 px-5 text-sm">
              Ürünlere Dön
            </Link>
            <button
              type="button"
              onClick={() => {
                setSubmitted(false);
                setAnswers({});
                setNotes("");
              }}
              className="btn-sc-secondary inline-flex h-10 items-center gap-2 px-5 text-sm cursor-pointer"
            >
              Yeni Proje Anlat
            </button>
          </div>
        </motion.div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Honeypot */}
          <input
            type="text"
            name="website"
            value={website}
            onChange={(e) => setWebsite(e.target.value)}
            tabIndex={-1}
            autoComplete="off"
            className="hidden"
            aria-hidden="true"
          />

          {/* Type-specific Questions */}
          <div className="space-y-7">
            {config.questions.map((group) => {
              const selected = answers[group.id] ?? [];
              return (
                <div key={group.id} className="space-y-3">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <label className="font-[family-name:var(--font-display)] text-[15.5px] sm:text-base font-bold text-[#05192D]">
                      {group.label}
                    </label>
                    {group.helper ? (
                      <span className="text-xs font-medium text-neutral-500">
                        {group.helper}
                      </span>
                    ) : null}
                  </div>
                  <div className="flex flex-wrap gap-2.5">
                    {group.options.map((option) => {
                      const isChecked = selected.includes(option);
                      return (
                        <button
                          key={option}
                          type="button"
                          onClick={() => toggleOption(group.id, option, group.multi)}
                          className={cn(
                            "inline-flex items-center gap-2 rounded-xl border px-3.5 py-2.5 text-[13.5px] font-medium transition-all duration-200 cursor-pointer text-left",
                            isChecked
                              ? "border-[#143528] bg-[#143528] text-[#F7F4EC] shadow-[0_8px_18px_-10px_rgba(14,42,31,0.55)]"
                              : "border-[#05192D]/12 bg-white/80 text-[#05192D] hover:border-[#0284C7]/45 hover:bg-white"
                          )}
                        >
                          <span
                            className={cn(
                              "inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-md border transition-colors",
                              isChecked
                                ? "border-[#DEC17A]/60 bg-[#DEC17A] text-[#0E281E]"
                                : "border-[#05192D]/20 bg-transparent"
                            )}
                          >
                            {isChecked ? <Check className="h-3 w-3 stroke-[3]" /> : null}
                          </span>
                          <span>{option}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}

            {/* Timeline */}
            <div className="space-y-3">
              <label className="font-[family-name:var(--font-display)] text-[15.5px] sm:text-base font-bold text-[#05192D]">
                Ne zaman başlamayı planlıyorsunuz?
              </label>
              <div className="flex flex-wrap gap-2.5">
                {TIMELINE_OPTIONS.map((opt) => {
                  const isChecked = timeline === opt;
                  return (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => setTimeline(isChecked ? "" : opt)}
                      className={cn(
                        "inline-flex items-center gap-2 rounded-xl border px-3.5 py-2.5 text-[13.5px] font-medium transition-all duration-200 cursor-pointer",
                        isChecked
                          ? "border-[#0284C7] bg-[#0284C7] text-white shadow-[0_8px_18px_-10px_rgba(2,132,199,0.55)]"
                          : "border-[#05192D]/12 bg-white/80 text-[#05192D] hover:border-[#0284C7]/45 hover:bg-white"
                      )}
                    >
                      <span>{opt}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Free-text project story */}
            <div className="space-y-2.5">
              <label
                htmlFor="project-notes"
                className="font-[family-name:var(--font-display)] text-[15.5px] sm:text-base font-bold text-[#05192D]"
              >
                Projenizi kendi cümlelerinizle anlatın
              </label>
              <textarea
                id="project-notes"
                rows={4}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder={config.notesPlaceholder}
                className="w-full rounded-xl border border-[#05192D]/15 bg-white/85 px-4 py-3 text-sm text-[#05192D] placeholder:text-neutral-400 focus:border-[#0284C7] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0284C7]/15 transition-all resize-y"
              />
            </div>
          </div>

          {/* Contact Details + Submit */}
          <div className="border-t border-neutral-950/10 pt-7 space-y-6">
            <div className="space-y-1">
              <h2 className="font-[family-name:var(--font-display)] text-lg font-bold text-[#05192D]">
                Size Nasıl Ulaşalım?
              </h2>
              <p className="text-xs sm:text-sm text-neutral-500">
                Paylaştığınız proje detaylarıyla birlikte size özel yol haritası ve teklifle dönüş yapacağız.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div className="space-y-1.5">
                <label
                  htmlFor="brief-name"
                  className="text-xs font-semibold text-[#05192D]"
                >
                  Ad Soyad <span className="text-[#0284C7]">*</span>
                </label>
                <input
                  id="brief-name"
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Adınız Soyadınız"
                  className="h-11 w-full rounded-xl border border-[#05192D]/15 bg-white/85 px-3.5 text-sm text-[#05192D] placeholder:text-neutral-400 focus:border-[#0284C7] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0284C7]/15 transition-all"
                />
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="brief-phone"
                  className="text-xs font-semibold text-[#05192D]"
                >
                  Telefon Numarası <span className="text-[#0284C7]">*</span>
                </label>
                <input
                  id="brief-phone"
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="05XX XXX XX XX"
                  className="h-11 w-full rounded-xl border border-[#05192D]/15 bg-white/85 px-3.5 text-sm text-[#05192D] placeholder:text-neutral-400 focus:border-[#0284C7] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0284C7]/15 transition-all"
                />
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="brief-city"
                  className="text-xs font-semibold text-[#05192D]"
                >
                  Şehir
                </label>
                <input
                  id="brief-city"
                  type="text"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="Örn: İstanbul, Ankara"
                  className="h-11 w-full rounded-xl border border-[#05192D]/15 bg-white/85 px-3.5 text-sm text-[#05192D] placeholder:text-neutral-400 focus:border-[#0284C7] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0284C7]/15 transition-all"
                />
              </div>
            </div>

            <label className="flex items-start gap-2.5 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={kvkkAccepted}
                onChange={(e) => setKvkkAccepted(e.target.checked)}
                className="mt-0.5 h-4 w-4 shrink-0 rounded border-[#05192D]/30 text-[#0284C7] focus:ring-[#0284C7] cursor-pointer accent-[#05192D]"
              />
              <span className="text-xs leading-relaxed text-neutral-600">
                <Link
                  href="/kvkk"
                  target="_blank"
                  className="font-semibold text-[#0284C7] underline underline-offset-2 hover:text-[#05192D]"
                >
                  KVKK Aydınlatma Metni
                </Link>
                &apos;ni okudum; paylaştığım iletişim ve proje bilgilerimin tarafıma dönüş yapılması amacıyla işlenmesini onaylıyorum.{" "}
                <span className="text-[#0284C7]">*</span>
              </span>
            </label>

            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between pt-2">
              <div className="inline-flex items-center gap-2.5 rounded-xl border border-emerald-600/25 bg-emerald-50/80 px-3.5 py-2.5 text-xs font-semibold text-emerald-800">
                <Clock className="h-4 w-4 shrink-0 text-emerald-600" />
                <span>Talebinize en geç 24 saat içinde dönüş sağlıyoruz.</span>
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="btn-sc-primary group inline-flex h-12 w-full sm:w-auto items-center justify-center gap-2.5 px-7 text-sm disabled:opacity-60 cursor-pointer"
              >
                {submitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Gönderiliyor...
                  </>
                ) : (
                  <>
                    Proje Bilgilerini Gönder
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </>
                )}
              </button>
            </div>
          </div>
        </form>
      )}
    </div>
  );
}

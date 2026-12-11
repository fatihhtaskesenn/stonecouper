"use client";

import * as React from "react";
import Link from "next/link";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import {
  Apple,
  Armchair,
  BedDouble,
  BookOpen,
  Building2,
  CakeSlice,
  Camera,
  Car,
  Check,
  CheckCircle2,
  ChevronDown,
  Coffee,
  Compass,
  Droplets,
  Dumbbell,
  Flower2,
  Frame,
  Gem,
  Glasses,
  Globe,
  GraduationCap,
  Grid2x2,
  HeartHandshake,
  HelpCircle,
  Layers,
  Loader2,
  Monitor,
  PartyPopper,
  PawPrint,
  Pill,
  Refrigerator,
  Scale,
  Scissors,
  Search,
  Send,
  Shirt,
  ShoppingBag,
  Smartphone,
  Sparkles,
  Stethoscope,
  Tag,
  Truck,
  Utensils,
  Wrench,
} from "lucide-react";
import { contactFormSchema, type ContactFormValues } from "@/lib/validations/schemas";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils/cn";

function ToothIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.85}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M7.5 3.5C5.2 3.5 3.5 5.4 3.5 8c0 2.5 1 4.6 1.7 7 .6 2.1 1.1 5.5 2.5 5.5 1.1 0 1.6-2 2.4-3.7.4-.8 1.1-1.3 1.9-1.3s1.5.5 1.9 1.3c.8 1.7 1.3 3.7 2.4 3.7 1.4 0 1.9-3.4 2.5-5.5.7-2.4 1.7-4.5 1.7-7 0-2.6-1.7-4.5-4-4.5-1.5 0-2.6.6-3.5 1.2-.6.4-1.4.4-2 0-.9-.6-2-1.2-3.5-1.2Z" />
      <path d="M8.5 7.5c.8.6 1.8.9 3.5.9" />
    </svg>
  );
}

interface ServiceVisual {
  icon: React.ComponentType<{ className?: string }>;
  emblemStyle: string;
}

const SERVICE_VISUALS: Record<string, ServiceVisual> = {
  "Soru / Bilgi": {
    icon: HelpCircle,
    emblemStyle: "from-sky-50 to-blue-100 text-[#0284C7] border-sky-200/80",
  },
  "Giyim Mağazaları Sistemi": {
    icon: Shirt,
    emblemStyle: "from-indigo-50 to-indigo-100 text-indigo-700 border-indigo-200/80",
  },
  "Abiyeciler & Gelinlikçiler Sistemi": {
    icon: ShoppingBag,
    emblemStyle: "from-rose-50 to-rose-100 text-rose-700 border-rose-200/80",
  },
  "Kuaförler Sistemi": {
    icon: Scissors,
    emblemStyle: "from-slate-50 to-slate-200 text-slate-800 border-slate-300/80",
  },
  "Diş Hekimleri & Klinikler Sistemi": {
    icon: ToothIcon,
    emblemStyle: "from-cyan-50 to-sky-100 text-sky-700 border-sky-200/80",
  },
  "Güzellik Salonları Sistemi": {
    icon: Sparkles,
    emblemStyle: "from-fuchsia-50 to-pink-100 text-pink-700 border-pink-200/80",
  },
  "Psikologlar & Danışmanlık Sistemi": {
    icon: HeartHandshake,
    emblemStyle: "from-teal-50 to-emerald-100 text-teal-700 border-teal-200/80",
  },
  "Çiçekçiler Sistemi": {
    icon: Flower2,
    emblemStyle: "from-pink-50 to-rose-100 text-rose-700 border-rose-200/80",
  },
  "Kafeler Sistemi": {
    icon: Coffee,
    emblemStyle: "from-amber-50 to-orange-100 text-amber-800 border-amber-200/80",
  },
  "Restoranlar & Yemekçiler Sistemi": {
    icon: Utensils,
    emblemStyle: "from-orange-50 to-red-100 text-red-700 border-red-200/80",
  },
  "Kitapçılar & Kırtasiyeler Sistemi": {
    icon: BookOpen,
    emblemStyle: "from-yellow-50 to-amber-100 text-amber-800 border-amber-200/80",
  },
  "Emlakçılar & Gayrimenkul Sistemi": {
    icon: Building2,
    emblemStyle: "from-blue-50 to-indigo-100 text-blue-800 border-blue-200/80",
  },
  "Dershaneler & Eğitim Kurumları Sistemi": {
    icon: GraduationCap,
    emblemStyle: "from-violet-50 to-indigo-100 text-violet-700 border-violet-200/80",
  },
  "Oto Galeriler & Rent a Car Sistemi": {
    icon: Car,
    emblemStyle: "from-slate-100 to-zinc-200 text-zinc-800 border-zinc-300/80",
  },
  "Veteriner Klinikleri Sistemi": {
    icon: PawPrint,
    emblemStyle: "from-lime-50 to-emerald-100 text-emerald-700 border-emerald-200/80",
  },
  "Spor & Pilates Stüdyoları Sistemi": {
    icon: Dumbbell,
    emblemStyle: "from-sky-50 to-cyan-100 text-cyan-800 border-cyan-200/80",
  },
  "Teknisyenler & Teknik Servisler Sistemi": {
    icon: Wrench,
    emblemStyle: "from-slate-100 to-blue-100 text-slate-800 border-slate-300/80",
  },
  "Beyaz Eşya Satıcıları Sistemi": {
    icon: Refrigerator,
    emblemStyle: "from-sky-50 to-indigo-100 text-sky-800 border-sky-200/80",
  },
  "Mobilyacılar & Mobilya Mağazaları Sistemi": {
    icon: Armchair,
    emblemStyle: "from-amber-50 to-stone-200 text-amber-900 border-amber-200/80",
  },
  "Avukatlar & Hukuk Büroları Sistemi": {
    icon: Scale,
    emblemStyle: "from-stone-100 to-amber-100 text-stone-800 border-stone-300/80",
  },
  "Halıcılar & Halı Yıkama Sistemi": {
    icon: Grid2x2,
    emblemStyle: "from-amber-50 to-rose-100 text-rose-800 border-rose-200/80",
  },
  "Pastaneler & Fırınlar Sistemi": {
    icon: CakeSlice,
    emblemStyle: "from-rose-50 to-amber-100 text-rose-700 border-rose-200/80",
  },
  "Kuyumcular & Mücevherat Sistemi": {
    icon: Gem,
    emblemStyle: "from-amber-50 to-yellow-100 text-amber-800 border-amber-300/80",
  },
  "Optikçiler & Gözlük Mağazaları Sistemi": {
    icon: Glasses,
    emblemStyle: "from-sky-50 to-blue-100 text-blue-700 border-blue-200/80",
  },
  "Eczaneler & Dermokozmetik Sistemi": {
    icon: Pill,
    emblemStyle: "from-emerald-50 to-teal-100 text-emerald-700 border-emerald-200/80",
  },
  "Diyetisyenler & Beslenme Klinikleri Sistemi": {
    icon: Apple,
    emblemStyle: "from-lime-50 to-green-100 text-green-700 border-green-200/80",
  },
  "Fizyoterapistler & Rehabilitasyon Sistemi": {
    icon: Stethoscope,
    emblemStyle: "from-teal-50 to-cyan-100 text-cyan-800 border-cyan-200/80",
  },
  "Fotoğrafçılar & Prodüksiyon Sistemi": {
    icon: Camera,
    emblemStyle: "from-slate-100 to-purple-100 text-slate-800 border-purple-200/80",
  },
  "Oteller, Pansiyonlar & Butik Konaklama Sistemi": {
    icon: BedDouble,
    emblemStyle: "from-indigo-50 to-sky-100 text-indigo-800 border-indigo-200/80",
  },
  "İnşaat, Mimarlık & İç Mimarlık Sistemi": {
    icon: Compass,
    emblemStyle: "from-stone-100 to-amber-100 text-stone-800 border-stone-300/80",
  },
  "Kuru Temizleme & Terziler Sistemi": {
    icon: Shirt,
    emblemStyle: "from-cyan-50 to-indigo-100 text-cyan-800 border-cyan-200/80",
  },
  "Oto Yıkama, Detailing & Lastikçiler Sistemi": {
    icon: Droplets,
    emblemStyle: "from-sky-50 to-blue-100 text-sky-800 border-sky-200/80",
  },
  "Perdeciler & Ev Tekstili Sistemi": {
    icon: Frame,
    emblemStyle: "from-amber-50 to-orange-100 text-amber-900 border-amber-200/80",
  },
  "Sürücü Kursları & Özel Kreşler Sistemi": {
    icon: GraduationCap,
    emblemStyle: "from-indigo-50 to-violet-100 text-indigo-700 border-indigo-200/80",
  },
  "Organizasyon & Düğün Salonları Sistemi": {
    icon: PartyPopper,
    emblemStyle: "from-pink-50 to-amber-100 text-rose-700 border-pink-200/80",
  },
  "Nakliye & Evden Eve Taşımacılık Sistemi": {
    icon: Truck,
    emblemStyle: "from-slate-100 to-sky-100 text-slate-800 border-sky-200/80",
  },
  "Bireysel Mobil Uygulama Çözümleri": {
    icon: Smartphone,
    emblemStyle: "from-slate-100 to-sky-100 text-[#05192D] border-slate-300/80",
  },
  "Özel Web Sitesi & İş Yazılımı Çözümleri": {
    icon: Globe,
    emblemStyle: "from-sky-50 to-blue-100 text-[#05192D] border-sky-200/80",
  },
  "Masaüstü Yazılım Çözümleri": {
    icon: Monitor,
    emblemStyle: "from-slate-100 to-indigo-100 text-[#05192D] border-slate-300/80",
  },
  "Diğer / Özel Proje": {
    icon: Layers,
    emblemStyle: "from-neutral-100 to-stone-200 text-[#05192D] border-stone-300/80",
  },
};

function getServiceVisual(label: string): ServiceVisual {
  return (
    SERVICE_VISUALS[label] ?? {
      icon: Tag,
      emblemStyle: "from-sky-50 to-blue-100 text-[#0284C7] border-sky-200/80",
    }
  );
}

const SERVICE_GROUPS = [
  {
    label: "Sektör Yazılım Paketleri",
    items: [
      "Giyim Mağazaları Sistemi",
      "Abiyeciler & Gelinlikçiler Sistemi",
      "Kuaförler Sistemi",
      "Diş Hekimleri & Klinikler Sistemi",
      "Güzellik Salonları Sistemi",
      "Psikologlar & Danışmanlık Sistemi",
      "Çiçekçiler Sistemi",
      "Kafeler Sistemi",
      "Restoranlar & Yemekçiler Sistemi",
      "Kitapçılar & Kırtasiyeler Sistemi",
      "Emlakçılar & Gayrimenkul Sistemi",
      "Dershaneler & Eğitim Kurumları Sistemi",
      "Oto Galeriler & Rent a Car Sistemi",
      "Veteriner Klinikleri Sistemi",
      "Spor & Pilates Stüdyoları Sistemi",
      "Teknisyenler & Teknik Servisler Sistemi",
      "Beyaz Eşya Satıcıları Sistemi",
      "Mobilyacılar & Mobilya Mağazaları Sistemi",
      "Avukatlar & Hukuk Büroları Sistemi",
      "Halıcılar & Halı Yıkama Sistemi",
      "Pastaneler & Fırınlar Sistemi",
      "Kuyumcular & Mücevherat Sistemi",
      "Optikçiler & Gözlük Mağazaları Sistemi",
      "Eczaneler & Dermokozmetik Sistemi",
      "Diyetisyenler & Beslenme Klinikleri Sistemi",
      "Fizyoterapistler & Rehabilitasyon Sistemi",
      "Fotoğrafçılar & Prodüksiyon Sistemi",
      "Oteller, Pansiyonlar & Butik Konaklama Sistemi",
      "İnşaat, Mimarlık & İç Mimarlık Sistemi",
      "Kuru Temizleme & Terziler Sistemi",
      "Oto Yıkama, Detailing & Lastikçiler Sistemi",
      "Perdeciler & Ev Tekstili Sistemi",
      "Sürücü Kursları & Özel Kreşler Sistemi",
      "Organizasyon & Düğün Salonları Sistemi",
      "Nakliye & Evden Eve Taşımacılık Sistemi",
    ],
  },
  {
    label: "Özel Geliştirme",
    items: [
      "Bireysel Mobil Uygulama Çözümleri",
      "Özel Web Sitesi & İş Yazılımı Çözümleri",
      "Masaüstü Yazılım Çözümleri",
      "Diğer / Özel Proje",
    ],
  },
];

const ALL_SERVICE_ITEMS = SERVICE_GROUPS.flatMap((g) => g.items);

const FIELD_CLASS =
  "h-12 w-full rounded-xl border border-[#05192D]/16 bg-white/85 px-4 text-base sm:text-[15px] text-[#05192D] placeholder:text-neutral-400 shadow-[0_1px_2px_rgba(5,25,45,0.03)] transition-all focus:border-[#05192D] focus:bg-white focus:outline-none focus:ring-4 focus:ring-[#05192D]/6";

function buildDefaultMessage(service: string): string {
  if (!service || service === "Soru / Bilgi") return "";
  return `Merhaba, ${service} hakkında detaylı bilgi ve teklif almak istiyorum.`;
}

export function ContactForm({ defaultService = "" }: { defaultService?: string }) {
  const initialTag = defaultService.trim();
  const initialService = initialTag || "Soru / Bilgi";
  const initialAutoMessage = buildDefaultMessage(initialService);
  const [submittedService, setSubmittedService] = React.useState<string | null>(null);
  const [pickerOpen, setPickerOpen] = React.useState(false);
  const [pickerQuery, setPickerQuery] = React.useState("");
  const pickerRef = React.useRef<HTMLDivElement>(null);
  const lastAutoMessageRef = React.useRef<string>(initialAutoMessage);

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    getValues,
    control,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      full_name: "",
      email: "",
      phone: "",
      company: "",
      service_interest: initialService,
      budget: "",
      message: initialAutoMessage,
      website: "",
    },
  });

  const selectedService = useWatch({ control, name: "service_interest" });

  const applyServiceSelection = React.useCallback(
    (service: string) => {
      setValue("service_interest", service, { shouldValidate: true });
      const nextAuto = buildDefaultMessage(service);
      const currentMsg = (getValues("message") || "").trim();
      if (!currentMsg || currentMsg === lastAutoMessageRef.current.trim()) {
        setValue("message", nextAuto);
        lastAutoMessageRef.current = nextAuto;
      }
    },
    [getValues, setValue]
  );

  React.useEffect(() => {
    if (!initialTag) return;
    applyServiceSelection(initialTag);
  }, [initialTag, applyServiceSelection]);

  React.useEffect(() => {
    if (!pickerOpen) return;
    const onPointerDown = (e: MouseEvent) => {
      if (pickerRef.current && !pickerRef.current.contains(e.target as Node)) {
        setPickerOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setPickerOpen(false);
    };
    document.addEventListener("mousedown", onPointerDown);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [pickerOpen]);

  const filteredGroups = React.useMemo(() => {
    const q = pickerQuery.trim().toLocaleLowerCase("tr-TR");
    const extraCustom =
      initialTag && !ALL_SERVICE_ITEMS.includes(initialTag) ? [initialTag] : [];

    const groups = extraCustom.length
      ? [{ label: "Seçili Talep", items: extraCustom }, ...SERVICE_GROUPS]
      : SERVICE_GROUPS;

    if (!q) return groups;
    return groups
      .map((g) => ({
        ...g,
        items: g.items.filter((item) => item.toLocaleLowerCase("tr-TR").includes(q)),
      }))
      .filter((g) => g.items.length > 0);
  }, [pickerQuery, initialTag]);

  const [kvkkAccepted, setKvkkAccepted] = React.useState(false);

  const onSubmit = async (values: ContactFormValues) => {
    if (!kvkkAccepted) {
      toast.error("Devam etmek için KVKK Aydınlatma Metni onay kutusunu işaretlemelisiniz.");
      return;
    }
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const data = await res.json();

      if (!res.ok) {
        toast.error(data.error || "Mesaj gönderilemedi.");
        return;
      }

      setSubmittedService(values.service_interest);
      reset({
        full_name: "",
        email: "",
        phone: "",
        company: "",
        service_interest: values.service_interest,
        budget: "",
        message: "",
        website: "",
      });
      toast.success("Talebiniz alındı. 24 saat içerisinde dönüş sağlayacağız.");
    } catch {
      toast.error("Bağlantı hatası oluştu. Lütfen tekrar deneyin.");
    }
  };

  if (submittedService) {
    const submittedVisual = getServiceVisual(submittedService);
    const SubmittedIcon = submittedVisual.icon;
    return (
      <div className="rounded-2xl border border-emerald-600/20 bg-white/85 p-8 sm:p-10 space-y-5 shadow-[0_14px_40px_-20px_rgba(5,25,45,0.12)]">
        <div className="inline-flex items-center gap-2 text-emerald-700">
          <CheckCircle2 className="h-5 w-5" />
          <span className="font-mono text-xs font-semibold uppercase tracking-[0.18em]">
            Talebiniz Alındı
          </span>
        </div>

        <div className="space-y-3">
          <div className="inline-flex items-center gap-2.5 rounded-xl border border-[#05192D]/10 bg-[#F7F6F2] px-3.5 py-2">
            <span
              className={cn(
                "inline-flex h-7 w-7 items-center justify-center rounded-lg border bg-gradient-to-br",
                submittedVisual.emblemStyle
              )}
            >
              <SubmittedIcon className="h-3.5 w-3.5" />
            </span>
            <span className="text-sm font-semibold text-[#05192D]">{submittedService}</span>
          </div>

          <h3 className="font-[family-name:var(--font-display)] text-2xl sm:text-3xl font-semibold tracking-tight text-[#05192D]">
            Mesajınız başarıyla kaydedildi.
          </h3>
          <p className="text-[15px] leading-relaxed text-neutral-600 max-w-lg">
            Ekibimiz talebinizi inceleyip{" "}
            <strong className="font-semibold text-[#05192D]">
              en geç 24 saat içerisinde
            </strong>{" "}
            sizinle birebir iletişime geçecektir.
          </p>
        </div>

        <Button variant="outline" onClick={() => setSubmittedService(null)}>
          Yeni Talep / Mesaj Bırak
        </Button>
      </div>
    );
  }

  const activeVisual = getServiceVisual(selectedService || "Soru / Bilgi");
  const ActiveIcon = activeVisual.icon;
  const infoVisual = getServiceVisual("Soru / Bilgi");
  const InfoIcon = infoVisual.icon;

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6" noValidate>
      {/* Honeypot anti-spam field */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input id="website" type="text" tabIndex={-1} autoComplete="off" {...register("website")} />
      </div>

      {/* Prominent Full-Width Product / Service Selector Slot with Matching Sector Emblem */}
      <div className="space-y-2" ref={pickerRef}>
        <label
          htmlFor="service_picker_btn"
          className="block text-[13px] font-semibold text-[#05192D]"
        >
          Ürün / Hizmet Seçimi <span className="text-[#0284C7]">*</span>
        </label>
        <input type="hidden" {...register("service_interest")} />

        <div className="relative">
          <button
            id="service_picker_btn"
            type="button"
            onClick={() => setPickerOpen((o) => !o)}
            aria-expanded={pickerOpen}
            className={cn(
              "flex min-h-[64px] w-full items-center justify-between gap-3 rounded-2xl border border-[#05192D]/18 bg-white/95 px-4 py-3 text-left shadow-[0_6px_22px_-12px_rgba(5,25,45,0.16),inset_0_1px_0_rgba(255,255,255,0.95)] transition-all hover:border-[#05192D]/35 hover:bg-white cursor-pointer",
              pickerOpen && "border-[#05192D] bg-white ring-4 ring-[#05192D]/6"
            )}
          >
            <span className="flex items-center gap-3.5 min-w-0">
              <span
                className={cn(
                  "inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border bg-gradient-to-br shadow-[inset_0_1px_1px_rgba(255,255,255,0.85),0_3px_8px_rgba(5,25,45,0.08)]",
                  activeVisual.emblemStyle
                )}
              >
                <ActiveIcon className="h-5 w-5" />
              </span>
              <span className="min-w-0">
                <span className="block font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#0284C7]">
                  {selectedService === "Soru / Bilgi"
                    ? "Genel İletişim"
                    : "Seçili Ürün / Sistem"}
                </span>
                <span className="block truncate font-[family-name:var(--font-display)] text-base sm:text-[17px] font-semibold text-[#05192D]">
                  {selectedService}
                </span>
              </span>
            </span>

            <span className="inline-flex items-center gap-1.5 shrink-0 text-xs font-medium text-[#05192D]/55">
              <span className="hidden sm:inline">Değiştir</span>
              <ChevronDown
                className={cn(
                  "h-4 w-4 transition-transform duration-200",
                  pickerOpen && "rotate-180 text-[#05192D]"
                )}
              />
            </span>
          </button>

          {pickerOpen ? (
            <div className="absolute right-0 left-0 top-[calc(100%+8px)] z-40 overflow-hidden rounded-2xl border border-[#05192D]/14 bg-white shadow-[0_24px_60px_-14px_rgba(5,25,45,0.24)]">
              <div className="border-b border-[#05192D]/10 p-2.5">
                <div className="relative">
                  <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-neutral-400" />
                  <input
                    type="text"
                    value={pickerQuery}
                    onChange={(e) => setPickerQuery(e.target.value)}
                    placeholder="Sektör veya ürün ara..."
                    className="h-9 w-full rounded-lg bg-[#F6F5F1] pl-8 pr-3 text-xs text-[#05192D] placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-[#0284C7]/25"
                  />
                </div>
              </div>

              {/* Pinned top option right above the scrollable list */}
              <div className="border-b border-[#05192D]/10 p-1.5">
                <button
                  type="button"
                  onClick={() => {
                    applyServiceSelection("Soru / Bilgi");
                    setPickerOpen(false);
                    setPickerQuery("");
                  }}
                  className={cn(
                    "flex w-full items-center justify-between gap-2.5 rounded-lg px-2.5 py-2 text-left text-[13.5px] transition-colors cursor-pointer",
                    selectedService === "Soru / Bilgi"
                      ? "bg-[#05192D]/[0.06] font-semibold text-[#05192D]"
                      : "text-neutral-700 hover:bg-[#F6F5F1] hover:text-[#05192D]"
                  )}
                >
                  <span className="flex items-center gap-2.5 min-w-0">
                    <span
                      className={cn(
                        "inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border bg-gradient-to-br",
                        infoVisual.emblemStyle
                      )}
                    >
                      <InfoIcon className="h-3.5 w-3.5" />
                    </span>
                    <span className="truncate">Soru / Bilgi</span>
                  </span>
                  {selectedService === "Soru / Bilgi" ? (
                    <Check className="h-4 w-4 shrink-0 text-[#0284C7]" />
                  ) : null}
                </button>
              </div>

              <div className="max-h-64 overflow-y-auto p-1.5">
                {filteredGroups.length === 0 ? (
                  <p className="px-3 py-4 text-center text-xs text-neutral-500">
                    Eşleşen ürün bulunamadı.
                  </p>
                ) : (
                  filteredGroups.map((group) => (
                    <div key={group.label} className="mb-1.5 last:mb-0">
                      <p className="px-3 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-neutral-400">
                        {group.label}
                      </p>
                      {group.items.map((item) => {
                        const active = item === selectedService;
                        const visual = getServiceVisual(item);
                        const ItemIcon = visual.icon;
                        return (
                          <button
                            key={item}
                            type="button"
                            onClick={() => {
                              applyServiceSelection(item);
                              setPickerOpen(false);
                              setPickerQuery("");
                            }}
                            className={cn(
                              "flex w-full items-center justify-between gap-2.5 rounded-lg px-2.5 py-2 text-left text-[13.5px] transition-colors cursor-pointer",
                              active
                                ? "bg-[#05192D]/[0.06] font-semibold text-[#05192D]"
                                : "text-neutral-700 hover:bg-[#F6F5F1] hover:text-[#05192D]"
                            )}
                          >
                            <span className="flex items-center gap-2.5 min-w-0">
                              <span
                                className={cn(
                                  "inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border bg-gradient-to-br",
                                  visual.emblemStyle
                                )}
                              >
                                <ItemIcon className="h-3.5 w-3.5" />
                              </span>
                              <span className="truncate">{item}</span>
                            </span>
                            {active ? (
                              <Check className="h-4 w-4 shrink-0 text-[#0284C7]" />
                            ) : null}
                          </button>
                        );
                      })}
                    </div>
                  ))
                )}
              </div>
            </div>
          ) : null}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
        <div className="space-y-2">
          <label htmlFor="full_name" className="block text-[13px] font-semibold text-[#05192D]">
            Ad Soyad <span className="text-[#0284C7]">*</span>
          </label>
          <input
            id="full_name"
            type="text"
            placeholder="Adınız Soyadınız"
            className={FIELD_CLASS}
            {...register("full_name")}
          />
          {errors.full_name ? (
            <p className="text-xs font-medium text-red-600">{errors.full_name.message}</p>
          ) : null}
        </div>

        <div className="space-y-2">
          <label htmlFor="phone" className="block text-[13px] font-semibold text-[#05192D]">
            Telefon Numarası <span className="text-[#0284C7]">*</span>
          </label>
          <input
            id="phone"
            type="tel"
            placeholder="+90 5XX XXX XX XX"
            className={FIELD_CLASS}
            {...register("phone")}
          />
          {errors.phone ? (
            <p className="text-xs font-medium text-red-600">{errors.phone.message}</p>
          ) : null}
        </div>

        <div className="space-y-2">
          <label htmlFor="city" className="block text-[13px] font-semibold text-[#05192D]">
            Şehir
          </label>
          <input
            id="city"
            type="text"
            placeholder="Örn: İstanbul, Ankara"
            className={FIELD_CLASS}
            {...register("company")}
          />
        </div>
      </div>

      <div className="space-y-2">
        <label htmlFor="message" className="block text-[13px] font-semibold text-[#05192D]">
          Mesajınız / Talebiniz <span className="text-[#0284C7]">*</span>
        </label>
        <textarea
          id="message"
          rows={5}
          placeholder={
            selectedService && selectedService !== "Soru / Bilgi"
              ? `${selectedService} hakkında beklentilerinizi veya varsa ekstra taleplerinizi kısaca paylaşabilirsiniz...`
              : "Kısaca sorunuzdan veya projenizden bahsedin..."
          }
          className="w-full rounded-xl border border-[#05192D]/16 bg-white/85 px-4 py-3 text-base sm:text-[15px] leading-relaxed text-[#05192D] placeholder:text-neutral-400 shadow-[0_1px_2px_rgba(5,25,45,0.03)] transition-all focus:border-[#05192D] focus:bg-white focus:outline-none focus:ring-4 focus:ring-[#05192D]/6"
          {...register("message")}
        />
        {errors.message ? (
          <p className="text-xs font-medium text-red-600">{errors.message.message}</p>
        ) : null}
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
          &apos;ni okudum; paylaştığım iletişim ve talep bilgilerimin tarafıma dönüş yapılması amacıyla işlenmesini onaylıyorum.{" "}
          <span className="text-[#0284C7]">*</span>
        </span>
      </label>

      <div className="pt-1">
        <Button type="submit" size="lg" disabled={isSubmitting} className="w-full sm:w-auto">
          {isSubmitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Gönderiliyor...
            </>
          ) : (
            <>
              <Send className="h-4 w-4" />
              {selectedService && selectedService !== "Soru / Bilgi"
                ? "Talebi Gönder"
                : "Mesaj Bırak"}
            </>
          )}
        </Button>
      </div>
    </form>
  );
}

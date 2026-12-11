"use client";

import * as React from "react";
import Link from "next/link";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { toast } from "sonner";
import {
  Apple,
  Armchair,
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  BedDouble,
  BookOpen,
  Briefcase,
  Building2,
  CakeSlice,
  Camera,
  Car,
  Check,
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
  Layers,
  Link2,
  PartyPopper,
  PawPrint,
  Pill,
  Play,
  Refrigerator,
  Scale,
  Scissors,
  Search,
  ShieldCheck,
  Shirt,
  ShoppingBag,
  Sparkles,
  Stethoscope,
  Truck,
  Utensils,
  Wrench,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils/cn";
import { DemoViewerModal } from "@/components/site/demo-viewer-modal";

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

function TurnkeyEmblem({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient
          id="sc-gold-key"
          x1="4"
          y1="4"
          x2="28"
          y2="28"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#FFF3CE" />
          <stop offset="42%" stopColor="#E2BC63" />
          <stop offset="78%" stopColor="#B8872B" />
          <stop offset="100%" stopColor="#F3D88B" />
        </linearGradient>
        <linearGradient
          id="sc-gold-rim"
          x1="2"
          y1="2"
          x2="30"
          y2="30"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#F7E09B" stopOpacity="0.85" />
          <stop offset="50%" stopColor="#B58529" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#FFF1C2" stopOpacity="0.7" />
        </linearGradient>
      </defs>
      {/* Subtle octagonal architectural hallmark frame */}
      <rect
        x="1.5"
        y="1.5"
        width="29"
        height="29"
        rx="8.5"
        stroke="url(#sc-gold-rim)"
        strokeWidth="1"
      />
      {/* Architectural luxury key oriented diagonally (bottom-left to top-right) */}
      <g
        stroke="url(#sc-gold-key)"
        strokeWidth="1.65"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {/* Diamond-cut bow (key head) */}
        <path d="M19.8 6.8L25.2 12.2L20.5 16.9L15.1 11.5L19.8 6.8Z" />
        {/* Inner jewel facet */}
        <circle
          cx="20.15"
          cy="11.85"
          r="1.35"
          fill="url(#sc-gold-key)"
          stroke="none"
        />
        {/* Collar ring */}
        <path d="M14.6 14.4L17.6 17.4" strokeWidth="1.4" />
        {/* Precision shaft */}
        <path d="M16.1 15.9L7.6 24.4" strokeWidth="1.8" />
        {/* Machined key teeth (bit) */}
        <path d="M10.4 21.6L12.7 23.9" />
        <path d="M8.3 23.7L10.2 25.6" />
      </g>
    </svg>
  );
}

interface SectorPackage {
  id: string;
  sector: string;
  tagline: string;
  summary: string;
  vitrinLabel: string;
  vitrin: string;
  operasyon: string;
  muhasebe: string;
  modules: string[];
  icon: React.ComponentType<{ className?: string }>;
  emblemStyle: string;
  demoUrl?: string;
}

const SECTOR_PACKAGES: SectorPackage[] = [
  {
    id: "giyim",
    sector: "Giyim Mağazaları",
    vitrinLabel: "Vitrin & E-Ticaret",
    tagline: "E-Ticaret + Pazaryeri + Stok & Ciro",
    icon: Shirt,
    emblemStyle: "from-sky-50 to-indigo-100 text-indigo-700 border-indigo-200/80",
    summary:
      "Kendi markanıza ait komisyonsuz online mağazanızdan satış yaparken Trendyol ve Hepsiburada mağazalarınızı da aynı panelden yönetin. Bir ürün mağazanızda veya pazaryerinde satıldığında tüm kanallardaki beden ve renk stoğu saniyeler içinde güncellenir; gün sonunda gerçek kârınızı net olarak görürsünüz.",
    vitrin:
      "Size özel tasarlanmış e-ticaret sitesi, beden/renk/kalıp filtreleri, kombin önerileri, favori listeleri ve iyzico/PayTR sanal POS ödeme altyapısı.",
    operasyon:
      "Trendyol & Hepsiburada çift yönlü ürün, fiyat ve stok senkronizasyonu; tek tıkla kargo barkodu oluşturma ve iade/değişim süreci yönetimi.",
    muhasebe:
      "Pazaryeri komisyon ve kargo kesintileri düşüldükten sonra kalan net kâr hesabı, günlük/aylık ciro grafikleri, tedarikçi borç-alacak ve ön muhasebe takibi.",
    modules: [
      "Trendyol & Hepsiburada Entegrasyonu",
      "Beden & Renk Varyant Matrisi",
      "Otomatik Kargo & İade Takibi",
      "Net Kâr & Ön Muhasebe",
    ],
  },
  {
    id: "abiyeci-gelinlik",
    sector: "Abiyeciler & Gelinlikçiler",
    vitrinLabel: "Vitrin & Prova Randevusu",
    tagline: "Koleksiyon + Prova Randevu + Kapora & Ciro",
    icon: ShoppingBag,
    emblemStyle: "from-amber-50 to-rose-100 text-rose-700 border-rose-200/80",
    summary:
      "Özel dikim, kiralama ve satış süreçlerinin yoğun olduğu abiye ve gelinlik mağazaları için tasarlandı. Müşterileriniz koleksiyonunuzu inceleyip prova randevusu alırken, siz arka planda terzi tadilat aşamalarını, kiralama tarih çakışmalarını ve kapora/taksit ödemelerini eksiksiz takip edersiniz.",
    vitrin:
      "Yüksek çözünürlüklü koleksiyon vitrini, model/kesim filtreleri, online satış ve tarih seçmeli VIP prova randevusu ekranı.",
    operasyon:
      "Model ve beden bazlı kiralama takvimi (aynı tarihe çift kiralama engeli), terzi ölçü ve tadilat aşama takibi, SMS ile prova hatırlatma.",
    muhasebe:
      "Sözleşme bazlı kapora, kalan bakiye ve taksit planı takibi; kiralama/satış gelirleri, terzi/kumaş giderleri ve aylık net ciro muhasebesi.",
    modules: [
      "Çakışmasız Kiralama Takvimi",
      "Terzi & Tadilat Aşama Takibi",
      "Kapora & Taksit Planı",
      "VIP Prova Randevu Sistemi",
    ],
  },
  {
    id: "kuaforler",
    sector: "Kuaförler",
    vitrinLabel: "Vitrin & Randevu",
    tagline: "Vitrin + Randevu + Kasa & Prim",
    icon: Scissors,
    emblemStyle: "from-slate-50 to-slate-200 text-slate-800 border-slate-300/80",
    summary:
      "Marka imajınızı güçlendiren şık web sitenizin arkasında salonunuzun tüm işleyişini dijitalleştirin. Müşterileriniz istediği uzmanı ve işlemi seçerek randevu oluştururken, siz koltuk doluluğunu, kullanılan boya/bakım stoğunu, personel primlerini ve günlük kasa cirosunu anlık izlersiniz.",
    vitrin:
      "Salona özel kurumsal vitrin, işlem kataloğu, öncesi/sonrası galerisi ve 7/24 çalışan online randevu akışı.",
    operasyon:
      "Personel bazlı çalışma saatleri ve mola yönetimi, müşteri işlem geçmişi (boya formülü/tercih notları), bakım ürünü stok ve satış takibi.",
    muhasebe:
      "Günlük nakit/kart kasa kapanışı, işlem ve ürün satışından doğan personel prim hesaplaması, salon giderleri ve aylık ciro analizi.",
    modules: [
      "Personel Seçmeli Online Randevu",
      "Müşteri Boya & İşlem Geçmişi",
      "Otomatik Personel Prim Hesabı",
      "Gün Sonu Kasa & Ciro Raporu",
    ],
  },
  {
    id: "dis-hekimi",
    sector: "Diş Hekimleri & Klinikler",
    vitrinLabel: "Vitrin & Randevu",
    tagline: "Klinik Vitrini + Hasta Takibi + Cari & Ciro",
    icon: ToothIcon,
    emblemStyle: "from-cyan-50 to-sky-100 text-sky-700 border-sky-200/80",
    summary:
      "Hastalara güven veren modern klinik web sitesinin arkasında hekim, koltuk ve tedavi planlamasını tek merkezden yönetin. Hasta kartları, röntgen/tedavi notları, implant ve sarf malzeme stokları ile taksitli hasta cari hesapları tek panelde birleşir.",
    vitrin:
      "Tedavi branşlarını ve hekim kadrosunu tanıtan kurumsal klinik sitesi, çoklu dil seçeneği ve online muayene randevu formu.",
    operasyon:
      "Hekim ve ünit (koltuk) bazlı randevu takvimi, dijital anamnez ve tedavi planı arşivi, implant/sarf malzeme kritik stok uyarıları.",
    muhasebe:
      "Hasta bazlı tedavi fiyatlandırma, parçalı/taksitli tahsilat ve gecikme takibi, hekim hakedişleri ve klinik gelir-gider muhasebesi.",
    modules: [
      "Hekim & Ünit Randevu Takvimi",
      "Dijital Hasta & Tedavi Arşivi",
      "İmplant & Malzeme Stok Kontrolü",
      "Hasta Cari & Taksit Muhasebesi",
    ],
  },
  {
    id: "guzellik-salonlari",
    sector: "Güzellik Salonları",
    vitrinLabel: "Vitrin & Randevu",
    tagline: "Seans & Paket Takibi + E-Ticaret + Ciro",
    icon: Sparkles,
    emblemStyle: "from-fuchsia-50 to-pink-100 text-pink-700 border-pink-200/80",
    summary:
      "Paket satışların ve cihaz randevularının yoğun olduğu güzellik merkezleri için özel geliştirildi. Müşterinin kaç seansı kaldığını, hangi odada hangi cihazın dolu olduğunu ve kozmetik mağaza satışlarınızı tek ekrandan hatasız yönetin.",
    vitrin:
      "Bakım protokollerini anlatan şık salon vitrini, online randevu ve cilt/bakım ürünleri için entegre e-ticaret mağazası.",
    operasyon:
      "Paket satışı ve otomatik seans düşümü, oda/cihaz/uzman çakışma kontrolü, kozmetik ürün stok ve son kullanma tarihi takibi.",
    muhasebe:
      "Taksitli paket tahsilatları, yaklaşan ödeme hatırlatmaları, uzman primleri ve hizmet + ürün satışlarının birleşik ciro muhasebesi.",
    modules: [
      "Paket & Kalan Seans Takibi",
      "Oda & Cihaz Çakışma Kontrolü",
      "Kozmetik E-Ticaret Modülü",
      "Taksitli Tahsilat & Prim Yönetimi",
    ],
  },
  {
    id: "psikologlar",
    sector: "Psikologlar & Danışmanlık",
    vitrinLabel: "Vitrin & Seans Randevusu",
    tagline: "Kurumsal Profil + Seans Takvimi + Gelir Takibi",
    icon: HeartHandshake,
    emblemStyle: "from-emerald-50 to-teal-100 text-teal-700 border-teal-200/80",
    summary:
      "Danışanlara güven veren sade ve huzurlu bir dijital varlık oluştururken seans planlama, online görüşme bağlantıları, şifreli seans notları ve faturalandırma süreçlerinizi düzenli bir sistemle yürütün.",
    vitrin:
      "Uzmanlık alanları, özgeçmiş, bilgilendirici yazılar ve danışanın uygun saat seçebildiği online/yüz yüze seans randevu sayfası.",
    operasyon:
      "Seans takvimi, otomatik seans hatırlatma ve iptal/erteleme kuralları, yüksek gizlilik standartlı şifreli danışan dosya ve not arşivi.",
    muhasebe:
      "Seans bazlı tahsilat ve ödeme linki takibi, aylık kesilen fatura kayıtları, ofis/kira giderleri ve net gelir muhasebesi.",
    modules: [
      "Online & Ofis Seans Planlama",
      "Şifreli Danışan Not Arşivi",
      "Otomatik Seans Hatırlatma",
      "Seans Geliri & Fatura Takibi",
    ],
  },
  {
    id: "cicekciler",
    sector: "Çiçekçiler",
    vitrinLabel: "Vitrin & Online Sipariş",
    tagline: "Hızlı Sipariş + Pazaryeri + Kurye & Ciro",
    icon: Flower2,
    emblemStyle: "from-rose-50 to-pink-100 text-rose-600 border-rose-200/80",
    summary:
      "Sevgililer Günü, Anneler Günü gibi yoğun dönemlerde bile siparişleri karıştırmadan yönetin. Kendi sitenizden ve pazaryerlerinden gelen tüm siparişler, not kartı metinleri, teslimat saat dilimleri ve kurye rotaları tek ekranda toplanır.",
    vitrin:
      "Teslimat bölgesi ve saat seçimi sunan, not kartı yazılabilen hızlı e-ticaret vitrini ve tek tıkla ödeme.",
    operasyon:
      "Pazaryeri siparişlerinin tek panele düşmesi, buket/aranjman reçete stok ve fire takibi, kurye zimmet ve teslim edildi bildirimi.",
    muhasebe:
      "Özel gün ve normal gün ciro karşılaştırmaları, çiçek alım maliyetleri, kurye giderleri ve günlük net kâr muhasebesi.",
    modules: [
      "Saat Dilimli & Not Kartlı Sipariş",
      "Pazaryeri Sipariş Birleştirme",
      "Buket Stok & Fire Kontrolü",
      "Kurye Dağıtım & Ciro Takibi",
    ],
  },
  {
    id: "kafeler",
    sector: "Kafeler",
    vitrinLabel: "Vitrin & QR Menü",
    tagline: "QR Menü + Adisyon + Reçete Stok & Kasa",
    icon: Coffee,
    emblemStyle: "from-amber-50 to-orange-100 text-amber-800 border-amber-200/80",
    summary:
      "Masanızda şık ve hızlı açılan QR menü, kasada ve mutfakta hatasız adisyon takibi. Satılan her kahve veya tatlıda reçetesindeki süt, çekirdek ve şurup miktarı stoktan otomatik düşer; vardiya sonunda kasa açıklarını sıfıra indirirsiniz.",
    vitrin:
      "Anlık fiyat ve ürün güncellemesi yapılabilen, fotoğraflı, alerjen bilgili ve kampanyalı dijital QR menü.",
    operasyon:
      "Masa, gel-al ve paket adisyon yönetimi; mutfak/bar yazıcı entegrasyonu; reçete bazlı otomatik hammadde stok düşümü.",
    muhasebe:
      "Vardiya bazlı nakit/POS kasa sayımı, ürün reçete maliyeti üzerinden gerçek brüt kâr analizi ve günlük ciro muhasebesi.",
    modules: [
      "Anlık Güncellenen QR Menü",
      "Masa & Bar Adisyon Sistemi",
      "Reçete Bazlı Stok Düşümü",
      "Vardiya Kasa & Maliyet Analizi",
    ],
  },
  {
    id: "yemekciler",
    sector: "Restoranlar & Yemekçiler",
    vitrinLabel: "Vitrin & Online Sipariş",
    tagline: "Komisyonsuz Sipariş + Yemek Platformları + Ciro",
    icon: Utensils,
    emblemStyle: "from-orange-50 to-red-100 text-red-700 border-red-200/80",
    summary:
      "Yüksek platform komisyonlarına alternatif kendi online sipariş sitenizi kurarken Trendyol Yemek, Getir ve Yemeksepeti siparişlerini tek mutfak ekranında birleştirin. Tüm kanalların net cirosunu ve kurye hesaplaşmasını tek panelden takip edin.",
    vitrin:
      "Komisyonsuz kendi web/mobil sipariş siteniz, mahalle/bölge bazlı minimum sepet tutarı ve canlı sipariş takibi.",
    operasyon:
      "Tüm yemek platformu siparişlerinin tek mutfak ekranına ve fiş yazıcıya düşmesi, kritik malzeme stok ve porsiyon takibi.",
    muhasebe:
      "Platform komisyon kesintileri sonrası elinize geçen net ciro raporu, kurye günlük hesaplaşması, tedarikçi faturaları ve kasa muhasebesi.",
    modules: [
      "Komisyonsuz Web Sipariş Sitesi",
      "Platform Siparişleri Tek Ekranda",
      "Mutfak Akışı & Stok Uyarıları",
      "Kesinti Sonrası Net Ciro Hesabı",
    ],
  },
  {
    id: "kitapcilar",
    sector: "Kitapçılar & Kırtasiyeler",
    vitrinLabel: "Vitrin & E-Ticaret",
    tagline: "ISBN Stok + E-Ticaret + Pazaryeri & Fatura",
    icon: BookOpen,
    emblemStyle: "from-yellow-50 to-amber-100 text-amber-700 border-amber-200/80",
    summary:
      "On binlerce kitap ve kırtasiye ürününü ISBN/barkod okutarak saniyeler içinde sisteme ekleyin. Kendi online mağazanızda ve pazaryerlerinde eş zamanlı satış yaparken raf konumlarını, yayınevi iskontolarını ve KDV muhasebenizi kolayca yönetin.",
    vitrin:
      "Yazar, yayınevi, tür ve ISBN aramalı hızlı e-ticaret vitrini; çoklu kitap setleri ve kampanya kurguları.",
    operasyon:
      "Barkod/ISBN ile toplu ürün ve stok girişi, raf/depo adresleme, kendi siteniz ve pazaryerleri arasında anlık stok senkronizasyonu.",
    muhasebe:
      "Kitap (%0 KDV) ve kırtasiye (%10/%20 KDV) ayrışımlı fatura ve ön muhasebe, yayınevi cari hesapları ve günlük ciro takibi.",
    modules: [
      "ISBN & Barkodlu Hızlı Stok",
      "Pazaryeri Eş Zamanlı Satış",
      "Yazar & Yayınevi Filtreli Vitrin",
      "KDV Ayrışımlı Ön Muhasebe",
    ],
  },
  {
    id: "emlakcilar",
    sector: "Emlakçılar & Gayrimenkul",
    vitrinLabel: "Vitrin & Portföy",
    tagline: "İlan Vitrini + Talep CRM + Komisyon & Ciro",
    icon: Building2,
    emblemStyle: "from-blue-50 to-slate-200 text-blue-800 border-blue-200/80",
    summary:
      "Portföyünüzü prestijli biçimde sergileyen haritalı web sitesinin arkasında alıcı ve satıcı taleplerini otomatik eşleştiren bir CRM çalışır. Danışmanlarınızın gösterim randevularını, kapora süreçlerini ve ofis komisyon paylaşımlarını şeffaf biçimde yönetin.",
    vitrin:
      "İnteraktif haritalı, detaylı filtreli ve sanal tur/video destekli kurumsal emlak portföy sitesi.",
    operasyon:
      "Alıcı bütçe ve konum kriterlerine göre otomatik portföy eşleştirme CRM'i, danışman yer gösterim takvimi ve yetki belgesi takibi.",
    muhasebe:
      "Satış/kiralama komisyon hesaplamaları, danışman-ofis pay oranları, kapora kayıtları ve aylık ofis ciro muhasebesi.",
    modules: [
      "Haritalı & Filtreli İlan Vitrini",
      "Otomatik Talep Eşleştirme CRM",
      "Yer Gösterim & Yetki Takibi",
      "Danışman Komisyon & Ofis Cirosu",
    ],
  },
  {
    id: "dershaneler",
    sector: "Dershaneler & Eğitim Kurumları",
    vitrinLabel: "Vitrin & Ön Kayıt",
    tagline: "Kurumsal Site + Öğrenci Portalı + Taksit & Ciro",
    icon: GraduationCap,
    emblemStyle: "from-violet-50 to-indigo-100 text-violet-700 border-violet-200/80",
    summary:
      "Veli ve öğrencilere güven veren kurumsal tanıtım sitesinin arkasında kurumunuzun tüm akademik ve finansal yönetimini toplayın. Yoklama, deneme sınavı analizleri ve kitap dağıtımından öğrenci taksit ve öğretmen hakediş muhasebesine kadar her şey tek panelde.",
    vitrin:
      "Eğitim programları, derece yapan öğrenciler galerisi ve online bursluluk sınavı / ön kayıt başvuru sayfası.",
    operasyon:
      "Öğrenci, veli ve öğretmen giriş portalları; SMS'li yoklama takibi, deneme sınavı puan/sıralama analizi ve kitap/materyal stok dağıtımı.",
    muhasebe:
      "Öğrenci bazlı taksit planı oluşturma, geciken taksit uyarıları, öğretmen ders saati hakedişleri ve kurum ciro muhasebesi.",
    modules: [
      "Veli & Öğrenci Takip Portalı",
      "Yoklama & Sınav Analiz Sistemi",
      "Kitap & Materyal Stok Kontrolü",
      "Taksit Planı & Kurum Cirosu",
    ],
    demoUrl: "https://dershane-umber.vercel.app/",
  },
  {
    id: "oto-galeri",
    sector: "Oto Galeriler & Rent a Car",
    vitrinLabel: "Vitrin & Rezervasyon",
    tagline: "Araç Vitrini + Kiralama Takvimi + Kâr-Zarar",
    icon: Car,
    emblemStyle: "from-slate-100 to-zinc-200 text-zinc-800 border-zinc-300/80",
    summary:
      "Araç portföyünüzü ekspertiz detaylarıyla sergileyen web sitenizin yanında filo kiralama takvimi, sigorta/muayene/bakım hatırlatmaları ve her aracın alış-masraf-satış net kârını hesaplayan kapsamlı otomotiv yönetim sistemi.",
    vitrin:
      "Ekspertiz şemalı araç vitrini, taksit/kredi hesaplayıcı ve rent a car için tarih seçmeli online rezervasyon ekranı.",
    operasyon:
      "Çakışmasız araç kiralama takvimi, kilometre, bakım, kasko ve muayene günü uyarıları; dijital müşteri sözleşme ve ehliyet arşivi.",
    muhasebe:
      "Araç bazlı alış, ekspertiz, boya/bakım masrafı ve satış sonrası net kâr-zarar hesabı; günlük kiralama ciro ve tahsilat takibi.",
    modules: [
      "Ekspertizli Vitrin & Rezervasyon",
      "Filo Bakım & Muayene Uyarıları",
      "Sözleşme & Evrak Arşivi",
      "Araç Bazlı Net Kâr-Zarar",
    ],
  },
  {
    id: "veteriner",
    sector: "Veteriner Klinikleri",
    vitrinLabel: "Vitrin & Randevu",
    tagline: "Aşı Takibi + Petshop E-Ticaret + Klinik Ciro",
    icon: PawPrint,
    emblemStyle: "from-lime-50 to-emerald-100 text-emerald-700 border-emerald-200/80",
    summary:
      "Evcil hayvan sahiplerinin online randevu alıp mama/ürün siparişi verebildiği klinik web sitesi; arka planda ise yaklaşan aşıları otomatik hatırlatan hasta takip sistemi, ilaç/mama stoğu ve klinik ciro muhasebesi.",
    vitrin:
      "Klinik hizmetleri, acil iletişim, online muayene randevusu ve entegre petshop e-ticaret mağazası.",
    operasyon:
      "Pet kimlik ve tedavi geçmişi arşivi, aşı/parazit zamanı gelince otomatik SMS/WhatsApp hatırlatma, mama ve ilaç son kullanma stoğu.",
    muhasebe:
      "Muayene, operasyon ve petshop ürün satışlarının tek kasada toplanması; hasta cari hesapları ve klinik gelir-gider muhasebesi.",
    modules: [
      "Otomatik Aşı & Kontrol Hatırlatma",
      "Pet Kimlik & Tedavi Arşivi",
      "Mama/İlaç Stok & Petshop Satışı",
      "Birleşik Kasa & Klinik Cirosu",
    ],
  },
  {
    id: "spor-salonlari",
    sector: "Spor & Pilates Stüdyoları",
    vitrinLabel: "Vitrin & Ders Randevusu",
    tagline: "Ders Rezervasyon + Üyelik + Abonelik Ciro",
    icon: Dumbbell,
    emblemStyle: "from-sky-50 to-cyan-100 text-cyan-800 border-cyan-200/80",
    summary:
      "Üyelerinizin grup derslerine veya birebir (PT) seanslara kolayca rezervasyon yaptığı modern stüdyo sistemi. QR ile turnike/kapı girişi, üyelik dondurma/yenileme takibi, eğitmen ders ücretleri ve aylık abonelik cirosu tek panelde.",
    vitrin:
      "Stüdyo ve eğitmen tanıtımı, haftalık ders programı ve online deneme dersi / üyelik başvuru sayfası.",
    operasyon:
      "Kontenjanlı grup dersi ve PT rezervasyonu, QR kodlu giriş ve kalan ders/gün kontrolü, supplement ve spor ekipmanı stok takibi.",
    muhasebe:
      "Üyelik yenileme ve taksit takibi, eğitmen ders başı hakediş hesaplaması ve aylık abonelik/ürün cirosu muhasebesi.",
    modules: [
      "Kontenjanlı Ders Rezervasyonu",
      "QR Giriş & Üyelik Süre Takibi",
      "Eğitmen Hakediş Hesaplama",
      "Abonelik & Ekipman Cirosu",
    ],
  },
  {
    id: "teknisyenler",
    sector: "Teknisyenler & Teknik Servisler",
    vitrinLabel: "Vitrin & Servis Randevusu",
    tagline: "Arıza Kaydı + Yedek Parça Stoğu + Servis Cirosu",
    icon: Wrench,
    emblemStyle: "from-slate-100 to-blue-100 text-slate-800 border-slate-300/80",
    summary:
      "Kombi, klima, beyaz eşya, elektronik ve saha teknik servisleri için uçtan uca servis yönetim sistemi. Müşterileriniz web sitenizden arıza kaydı oluşturup servis durumunu takip eder; ekibiniz ise saha rotası, yedek parça stoğu ve tahsilatlarını tek panelden yönetir.",
    vitrin:
      "Hizmet bölgeleri, online arıza/bakım talep formu ve müşterinin SMS/kod ile cihaz veya servis durumunu anlık sorgulayabildiği vitrin.",
    operasyon:
      "Teknisyen bazlı saha iş emri atama, cihaz marka/seri no ve garanti geçmişi arşivi, araç/depo yedek parça stoğu ve periyodik bakım hatırlatmaları.",
    muhasebe:
      "İşçilik + parça kalemli servis fişi kesimi, sahada nakit/POS/IBAN tahsilat kaydı, teknisyen primleri ve günlük/aylık servis ciro muhasebesi.",
    modules: [
      "Online Arıza Kaydı & Durum Sorgulama",
      "Saha Ekip & İş Emri Yönetimi",
      "Yedek Parça & Araç Stok Takibi",
      "Servis Fişi, Prim & Ciro Muhasebesi",
    ],
  },
  {
    id: "beyaz-esya",
    sector: "Beyaz Eşya Satıcıları",
    vitrinLabel: "Vitrin & E-Ticaret",
    tagline: "E-Ticaret + Seri No & Garanti + Taksit & Ciro",
    icon: Refrigerator,
    emblemStyle: "from-sky-50 to-indigo-100 text-sky-800 border-sky-200/80",
    summary:
      "Buzdolabı, çamaşır makinesi ve küçük ev aletleri satan mağazalar ve bayiler için kendi e-ticaret sitenizi, pazaryerlerinizi, depo/sevkiyat sürecinizi ve taksitli müşteri hesaplarınızı tek merkezde birleştiren sistem.",
    vitrin:
      "Enerji sınıfı ve teknik özellik karşılaştırmalı ürün kataloğu, kendi sitenizden komisyonsuz satış ve kurulum/teslimat günü seçimi.",
    operasyon:
      "Trendyol, Hepsiburada ve mağaza stoklarının anlık senkronizasyonu; ürün seri numarası/garanti kaydı, depo ve nakliye sevkiyat planlaması.",
    muhasebe:
      "Elden taksit, senet ve kredi kartı tahsilat takibi; marka/tedarikçi cari hesapları, bayi primleri ve ürün bazlı net kâr-ciro muhasebesi.",
    modules: [
      "Katalog, E-Ticaret & Pazaryeri Senkronu",
      "Seri No, Garanti & Sevkiyat Takibi",
      "Taksitli Satış & Müşteri Cari Hesabı",
      "Bayi Kasa, Tedarikçi & Ciro Muhasebesi",
    ],
  },
  {
    id: "mobilyacilar",
    sector: "Mobilyacılar & Mobilya Mağazaları",
    vitrinLabel: "Vitrin & Showroom",
    tagline: "Showroom & E-Ticaret + Üretim/Teslimat + Taksit",
    icon: Armchair,
    emblemStyle: "from-amber-50 to-stone-200 text-amber-900 border-amber-200/80",
    summary:
      "Koltuk takımı, yatak odası ve özel ölçü mobilya üreten/satan mağazalar için kumaş ve renk seçenekli dijital showroom, siparişten atölye üretimine ve ev teslimatına kadar tüm süreci yöneten bütünleşik sistem.",
    vitrin:
      "Kumaş, ahşap tonu ve ölçü seçenekli şık showroom/e-ticaret sitesi, takım-parça kombinasyonu ve online teklif/randevu ekranı.",
    operasyon:
      "Özel ölçü sipariş fişleri, atölye/tedarikçi üretim aşama takibi, kumaş/hammadde stoğu ve montaj ekibi teslimat takvimi.",
    muhasebe:
      "Kapora/peşinat, ara ödeme ve taksit/senet planı takibi; sipariş bazlı hammadde-işçilik maliyeti, nakliye giderleri ve net mağaza cirosu.",
    modules: [
      "Kumaş & Ölçü Varyantlı Dijital Showroom",
      "Atölye Üretim & Teslimat/Montaj Takvimi",
      "Kapora, Senet & Taksit Planı Takibi",
      "Sipariş Maliyet & Mağaza Ciro Muhasebesi",
    ],
  },
  {
    id: "avukatlar",
    sector: "Avukatlar & Hukuk Büroları",
    vitrinLabel: "Vitrin & Danışma Randevusu",
    tagline: "Kurumsal Vitrin + Dava & Müvekkil Takibi + Cari",
    icon: Scale,
    emblemStyle: "from-stone-100 to-amber-100 text-stone-800 border-stone-300/80",
    summary:
      "Hukuk büronuza güven veren kurumsal web sitesinin arkasında tüm dava dosyalarını, duruşma takvimini ve müvekkil süreçlerini dijitalleştirin. Dava aşamaları, yasal süre uyarıları, avans/masraf kalemleri ve vekalet ücreti tahsilatları tek güvenli panelde toplanır.",
    vitrin:
      "Uzmanlık alanları, hukuk makaleleri, ekip tanıtımı ve müvekkillerin ön görüşme/danışmanlık randevusu oluşturabildiği kurumsal büro sitesi.",
    operasyon:
      "Müvekkil bazlı dava ve icra dosyası arşivi, duruşma ve kesin süre hatırlatma takvimi, evrak paylaşımı ve şifreli müvekkil dosya takip ekranı.",
    muhasebe:
      "Vekalet ücreti ve taksit planı takibi, dava harç/masraf ve müvekkil avans hesabı, ortak/avukat hakedişleri ile büro gelir-gider muhasebesi.",
    modules: [
      "Dava, İcra & Evrak Dosya Arşivi",
      "Duruşma & Yasal Süre Hatırlatmaları",
      "Müvekkil Bilgi & Randevu Portalı",
      "Vekalet Ücreti, Masraf & Büro Cari",
    ],
  },
  {
    id: "halicilar",
    sector: "Halıcılar & Halı Yıkama",
    vitrinLabel: "Vitrin & Sipariş / Alım Talebi",
    tagline: "Halı Vitrini + Metrekare Hesap + Servis & Ciro",
    icon: Grid2x2,
    emblemStyle: "from-amber-50 to-rose-100 text-rose-800 border-rose-200/80",
    summary:
      "Halı mağazaları ve halı yıkama fabrikaları için desen/ebat filtreli e-ticaret vitrini veya tek tıkla adresten halı alım talebi oluşturun. Barkodlu halı etiketi, metrekare fiyat hesaplama, servis aracı rota takibi ve günlük kasa muhasebesi tek panelde birleşir.",
    vitrin:
      "Ebat, dokuma ve oda bazlı filtreli halı mağazası vitrini ya da halı yıkama için metrekare fiyat hesaplamalı online alım randevusu.",
    operasyon:
      "Barkodlu halı etiketleme, yıkama/kurutma aşama takibi, servis aracı dağıtım rotası, SMS ile teslimat bildirimi ve depo stok kontrolü.",
    muhasebe:
      "Metrekare bazlı otomatik fiyatlandırma, kapıda nakit/POS tahsilatları, şoför/servis kasa mutabakatı ve aylık net ciro muhasebesi.",
    modules: [
      "Ebat/Desen Vitrini & Online Alım Talebi",
      "Barkodlu Halı & Aşama Takip Sistemi",
      "Servis Aracı Rota & SMS Bildirimi",
      "Metrekare Fiyat & Günlük Kasa Cirosu",
    ],
  },
  {
    id: "pastaneler",
    sector: "Pastaneler & Fırınlar",
    vitrinLabel: "Vitrin & Özel Pasta Siparişi",
    tagline: "Özel Sipariş + İmalat Reçete Stoğu + Kasa Ciro",
    icon: CakeSlice,
    emblemStyle: "from-rose-50 to-amber-100 text-rose-700 border-rose-200/80",
    summary:
      "Doğum günü ve özel tasarım pastalarınız, günlük taze ürünleriniz ve kafe bölümünüz için komisyonsuz online sipariş vitrini kurun. İmalathane üretim listesi, un/krema/çikolata reçete stoğu ve şube kasaları anlık takip edilir.",
    vitrin:
      "Kişi sayısı, içerik, yazı notu ve teslim saati seçmeli özel pasta sipariş ekranı, dijital vitrin ve QR menü.",
    operasyon:
      "İmalathane günlük üretim ekranı, teslimat saati alarmı, reçete bazlı hammadde stok düşümü ve şubeler arası sevkiyat takibi.",
    muhasebe:
      "Tezgah, online sipariş ve kapora tahsilatlarının birleşik kasa raporu, ürün bazlı imalat maliyeti ve net şube cirosu.",
    modules: [
      "Kişiselleştirilebilir Özel Pasta Siparişi",
      "İmalathane Üretim & Teslim Saati Ekranı",
      "Reçete Bazlı Hammadde Stok Takibi",
      "Şube Kasa, Kapora & Net Kâr Muhasebesi",
    ],
  },
  {
    id: "kuyumcular",
    sector: "Kuyumcular & Mücevherat",
    vitrinLabel: "Vitrin & Koleksiyon",
    tagline: "Mücevher Vitrini + Gram/Ayar Stoğu + Kur Bazlı Ciro",
    icon: Gem,
    emblemStyle: "from-amber-50 to-yellow-100 text-amber-800 border-amber-300/80",
    summary:
      "Altın, pırlanta ve özel tasarım mücevherlerinizi prestijli bir dijital vitrinde sergileyin. Barkod/RFID ürün kartları, gram ve ayar bazlı vitrin-kasa envanteri ve canlı kur entegreli kâr-zarar muhasebesi tek sistemde yönetilir.",
    vitrin:
      "Yüksek çözünürlüklü koleksiyon vitrini, ayar/karat/ağırlık filtreleri, canlı kur destekli fiyatlandırma ve VIP mağaza randevusu.",
    operasyon:
      "Barkodlu ürün etiketi, gram/ayar bazlı vitrin ve kasa sayımı, atölye tamir/özel tasarım sipariş takibi ve emanet/sipariş fişleri.",
    muhasebe:
      "Has altın ve TL/döviz bazlı kasa takibi, toptancı/atölye cari hesapları, işçilik maliyetleri ve anlık kur bazlı net ciro.",
    modules: [
      "Prestijli Mücevher & Koleksiyon Vitrini",
      "Gram, Ayar & Barkodlu Vitrin Sayımı",
      "Atölye Tamir & Özel Sipariş Takibi",
      "Has Altın / Döviz Cari & Kasa Muhasebesi",
    ],
  },
  {
    id: "optikciler",
    sector: "Optikçiler & Gözlük Mağazaları",
    vitrinLabel: "Vitrin & E-Ticaret",
    tagline: "Gözlük Vitrini + Reçete Arşivi + Cam Atölye & Ciro",
    icon: Glasses,
    emblemStyle: "from-sky-50 to-blue-100 text-blue-700 border-blue-200/80",
    summary:
      "Güneş gözlüğü ve optik çerçeve koleksiyonunuzu kendi sitenizde ve pazaryerlerinde satarken müşteri reçetelerini, cam siparişlerini ve atölye montaj süreçlerini tek panelden yönetin.",
    vitrin:
      "Marka, yüz tipi ve ekartman filtreli güneş/optik gözlük vitrini, komisyonsuz e-ticaret ve kontakt lens yenileme siparişi.",
    operasyon:
      "Müşteri göz numarası ve reçete arşivi, cam tedarik ve atölye montaj durumu, hazır olduğunda otomatik SMS bildirimi ve stok kontrolü.",
    muhasebe:
      "SGK reçete katkısı, nakit/POS/taksit tahsilatları, marka bazlı satış performansı ve mağaza günlük kasa-ciro muhasebesi.",
    modules: [
      "Marka & Ekartman Filtreli Gözlük Vitrini",
      "Müşteri Reçete & Lens Yenileme Arşivi",
      "Cam Tedarik, Montaj & SMS Takibi",
      "SGK Katkısı, Cari & Mağaza Cirosu",
    ],
  },
  {
    id: "eczaneler",
    sector: "Eczaneler & Dermokozmetik",
    vitrinLabel: "Vitrin & Danışmanlık",
    tagline: "Dermokozmetik Vitrini + SKT Stoğu + Kasa Ciro",
    icon: Pill,
    emblemStyle: "from-emerald-50 to-teal-100 text-emerald-700 border-emerald-200/80",
    summary:
      "Dermokozmetik, anne-bebek ve vitamin-takviye ürünlerinizi modern bir kurumsal vitrinde sunun. Miad/SKT uyarıları, kritik stok takibi, cilt analizi danışmanlık randevuları ve günlük eczane cirosu tek panelde toplanır.",
    vitrin:
      "Dermokozmetik ve takviye ürün kataloğu, nöbet/iletişim bilgileri, cilt analizi veya eczacı danışmanlık randevu ekranı.",
    operasyon:
      "SKT (son kullanma tarihi) yaklaşan ürün uyarıları, kritik stok listesi, depo tedarik siparişleri ve sadakat/müşteri kartı takibi.",
    muhasebe:
      "Reçeteli ve reçetesiz (OTC/dermokozmetik) satış ayrışımlı günlük kasa, depo cari hesapları ve aylık net kâr muhasebesi.",
    modules: [
      "Dermokozmetik & Takviye Ürün Vitrini",
      "Otomatik SKT & Kritik Stok Uyarıları",
      "Cilt Analizi & Danışmanlık Randevusu",
      "Depo Cari & Günlük Eczane Kasa Cirosu",
    ],
  },
  {
    id: "diyetisyenler",
    sector: "Diyetisyenler & Beslenme Klinikleri",
    vitrinLabel: "Vitrin & Seans Randevusu",
    tagline: "Online Diyet + Danışan Ölçüm Takibi + Klinik Ciro",
    icon: Apple,
    emblemStyle: "from-lime-50 to-green-100 text-green-700 border-green-200/80",
    summary:
      "Yüz yüze ve online diyet danışanlarınız için tek panelde çalışan modern klinik sistemi. Danışanlar randevu alır, haftalık kilo/yağ ölçüm grafiklerini ve güncel diyet listelerini telefonundan takip eder.",
    vitrin:
      "Uzmanlık alanları, başarı hikayeleri, online/yüz yüze görüşme paketleri ve 7/24 seans randevusu oluşturan modern klinik sitesi.",
    operasyon:
      "Danışan kilo-yağ-kas ölçüm grafikleri, kişiye özel haftalık beslenme listesi paylaşımı, kontrol günü SMS hatırlatması ve paket takibi.",
    muhasebe:
      "Aylık/paket seans ödemeleri, online görüşme tahsilatları, ofis giderleri ve aylık net klinik ciro muhasebesi.",
    modules: [
      "Online & Yüz Yüze Randevu Sistemi",
      "Danışan Ölçüm Grafiği & Diyet Portalı",
      "Kontrol Günü SMS Hatırlatma",
      "Paket Ödeme & Klinik Ciro Muhasebesi",
    ],
  },
  {
    id: "fizyoterapistler",
    sector: "Fizyoterapistler & Rehabilitasyon",
    vitrinLabel: "Vitrin & Seans Randevusu",
    tagline: "Klinik Randevu + Seans/Egzersiz Takibi + Ciro",
    icon: Stethoscope,
    emblemStyle: "from-teal-50 to-cyan-100 text-cyan-800 border-cyan-200/80",
    summary:
      "Manuel terapi, ortopedik rehabilitasyon ve klinik pilates merkezleri için uzman/oda çakışmasız randevu sistemi. Danışan tedavi geçmişi, kalan seans hakları ve ev egzersiz programları tek panelden yönetilir.",
    vitrin:
      "Tedavi alanları, fizyoterapist kadrosu, danışan bilgilendirme rehberi ve uzman/saat seçmeli online randevu ekranı.",
    operasyon:
      "Oda ve fizyoterapist bazlı randevu takvimi, 10'lu/20'li seans paket düşümü, değerlendirme notları ve ev egzersiz programı paylaşımı.",
    muhasebe:
      "Paket ve tek seans tahsilatları, fizyoterapist prim/hakediş hesabı, cihaz bakım giderleri ve net klinik ciro raporu.",
    modules: [
      "Uzman & Oda Bazlı Randevu Takvimi",
      "Seans Paketi & Tedavi Geçmişi Takibi",
      "Danışan Ev Egzersizi Paylaşımı",
      "Prim, Kasa & Klinik Ciro Muhasebesi",
    ],
  },
  {
    id: "fotografcilar",
    sector: "Fotoğrafçılar & Prodüksiyon",
    vitrinLabel: "Vitrin & Çekim Rezervasyonu",
    tagline: "Portfolyo + Şifreli Galeri Teslimi + Kapora Ciro",
    icon: Camera,
    emblemStyle: "from-slate-100 to-purple-100 text-slate-800 border-purple-200/80",
    summary:
      "Düğün, ürün, moda ve stüdyo çekimleriniz için göz alıcı portfolyo vitrini kurun. Müşteriler çekim tarihini rezerve eder, albüm fotoğraflarını şifreli galeriden seçer; kapora ve kalan bakiye takibi otomatik işler.",
    vitrin:
      "Yüksek çözünürlüklü kategori bazlı portfolyo galerisi, çekim paketleri ve müsait gün seçmeli online rezervasyon ekranı.",
    operasyon:
      "Çekim takvimi (çift rezervasyon engelli), şifreli müşteri fotoğraf seçim galerisi, albüm baskı ve teslimat aşama takibi.",
    muhasebe:
      "Sözleşme bazlı kapora ve kalan ödeme takibi, ekip/asistan/baskı maliyetleri ve çekim bazlı net stüdyo cirosu.",
    modules: [
      "Yüksek Çözünürlüklü Portfolyo Vitrini",
      "Şifreli Müşteri Fotoğraf Seçim Galerisi",
      "Çekim Takvimi & Albüm Aşama Takibi",
      "Kapora, Baskı Maliyeti & Stüdyo Cirosu",
    ],
  },
  {
    id: "oteller",
    sector: "Oteller, Pansiyonlar & Butik Konaklama",
    vitrinLabel: "Vitrin & Direkt Rezervasyon",
    tagline: "Komisyonsuz Rezervasyon + Oda Takvimi + Ciro",
    icon: BedDouble,
    emblemStyle: "from-indigo-50 to-sky-100 text-indigo-800 border-indigo-200/80",
    summary:
      "Bungalov, butik otel ve pansiyonlar için yüksek komisyonlu portallara bağımlılığı azaltan direkt rezervasyon sistemi. Oda müsaitlik takvimi, sezonluk fiyatlandırma, giriş-çıkış ve konaklama muhasebesi tek ekranda.",
    vitrin:
      "Oda/bungalov fotoğrafları, tarih-kişi seçmeli anlık fiyat hesabı ve kredi kartı/havale ile komisyonsuz direkt rezervasyon sitesi.",
    operasyon:
      "Oda bazlı doluluk takvimi, sezon/hafta sonu fiyat kuralları, check-in/check-out ve kat temizlik (housekeeping) durum ekranı.",
    muhasebe:
      "Oda, ekstra restoran/minibar harcamaları, kapora ve bakiye tahsilatları, doluluk oranı ve aylık net tesis cirosu.",
    modules: [
      "Komisyonsuz Direkt Oda Rezervasyonu",
      "Sezonluk Fiyat & Doluluk Takvimi",
      "Check-in / Check-out & Temizlik Takibi",
      "Oda/Ekstra Gelir & Tesis Ciro Muhasebesi",
    ],
  },
  {
    id: "mimarlik-insaat",
    sector: "İnşaat, Mimarlık & İç Mimarlık",
    vitrinLabel: "Vitrin & Proje Portfolyosu",
    tagline: "Proje Vitrini + Şantiye & Hakediş + Proje Cari",
    icon: Compass,
    emblemStyle: "from-stone-100 to-amber-100 text-stone-800 border-stone-300/80",
    summary:
      "Tamamlanan ve devam eden projelerinizi prestijli bir portfolyoda sunun. Arka planda şantiye aşamaları, taşeron hakedişleri, malzeme giderleri ve işveren tahsilatları proje bazlı kârlılıkla takip edilir.",
    vitrin:
      "Öncesi/sonrası ve 3D görselli proje portfolyosu, hizmet kapsamı ve online keşif/proje teklif formu.",
    operasyon:
      "Proje/şantiye bazlı iş programı, taşeron ve ekip görev takibi, müşteri onay görselleri ve şantiye günlük rapor arşivi.",
    muhasebe:
      "Proje bazlı malzeme, işçilik ve taşeron hakediş giderleri, işveren ara ödemeleri ve net proje kârlılık muhasebesi.",
    modules: [
      "Prestijli Proje & 3D Portfolyo Vitrini",
      "Şantiye Aşama & Müşteri Onay Paneli",
      "Taşeron Hakediş & Malzeme Gider Takibi",
      "Proje Bazlı Maliyet & Ciro Muhasebesi",
    ],
  },
  {
    id: "kuru-temizleme",
    sector: "Kuru Temizleme & Terziler",
    vitrinLabel: "Vitrin & Adresten Alım",
    tagline: "Online Alım Talebi + Askı/Barkod Takibi + Kasa",
    icon: Shirt,
    emblemStyle: "from-cyan-50 to-indigo-100 text-cyan-800 border-cyan-200/80",
    summary:
      "Kuru temizleme ve terzi işletmeleri için kapıdan alım-teslimat sipariş sistemi. Her parça barkodlu fiş ve askı numarasıyla takip edilir; işlem tamamlandığında müşteriye otomatik SMS gider.",
    vitrin:
      "Parça bazlı şeffaf fiyat listesi ve müşterilerin adresten alım/teslimat saati seçebildiği hızlı sipariş ekranı.",
    operasyon:
      "Barkodlu fiş ve askı numarası eşleştirme, yıkama/ütü/tadilat aşama ekranı, hazır olduğunda otomatik SMS bildirimi.",
    muhasebe:
      "Parça ve müşteri bazlı kasa tahsilatı, kurumsal otel/firma cari hesapları, kurye dağıtım mutabakatı ve günlük net ciro.",
    modules: [
      "Fiyat Listeli Online Alım/Teslim Talebi",
      "Barkodlu Fiş & Askı Numarası Takibi",
      "Hazır Ürün Otomatik SMS Bildirimi",
      "Kurumsal Cari & Günlük Kasa Cirosu",
    ],
  },
  {
    id: "oto-yikama",
    sector: "Oto Yıkama, Detailing & Lastikçiler",
    vitrinLabel: "Vitrin & Araç Randevusu",
    tagline: "Paket Randevu + Plaka Geçmişi & Lastik Oteli + Ciro",
    icon: Droplets,
    emblemStyle: "from-sky-50 to-blue-100 text-sky-800 border-sky-200/80",
    summary:
      "Oto yıkama, seramik kaplama, PPF detailing ve lastik oteli işletmeleri için plaka bazlı tam takip sistemi. Müşteriler sıra beklemeden randevu alır, aracı hazır olduğunda bildirim alır.",
    vitrin:
      "İç-dış yıkama, pasta-cila, seramik kaplama ve lastik değişim paketleriyle saat seçmeli online araç randevu ekranı.",
    operasyon:
      "Plaka bazlı araç işlem geçmişi, lastik oteli raf/barkod kaydı, istasyon yoğunluk takibi ve araç hazır SMS bildirimi.",
    muhasebe:
      "Paket/hizmet bazlı günlük kasa, kurumsal filo cari hesapları, personel primleri, kimyasal malzeme stoğu ve net ciro.",
    modules: [
      "Paket & Saat Seçmeli Online Randevu",
      "Plaka Bazlı İşlem & Lastik Oteli Kaydı",
      "Araç Hazır Otomatik SMS Bildirimi",
      "Filo Cari, Prim & Günlük Kasa Cirosu",
    ],
  },
  {
    id: "perdeciler",
    sector: "Perdeciler & Ev Tekstili",
    vitrinLabel: "Vitrin & Keşif Randevusu",
    tagline: "Kumaş Showroom + Ölçü/Dikim Atölyesi + Ciro",
    icon: Frame,
    emblemStyle: "from-amber-50 to-orange-100 text-amber-900 border-amber-200/80",
    summary:
      "Tül, fon, stor ve zebra perde mağazaları için kumaş koleksiyon vitrini ve online ölçü/keşif randevusu. Oda bazlı ölçü fişleri, dikim atölyesi süreci, montaj takvimi ve kapora takibi tek panelde.",
    vitrin:
      "Kumaş doku ve model filtreli perde showroomu, metrekare/en-boy tahmini hesap ve ücretsiz keşif/ölçü randevu formu.",
    operasyon:
      "Oda bazlı pencere ölçü fişleri, kumaş top/metre stoğu, dikim atölyesi aşama takibi ve montaj ekibi takvimi.",
    muhasebe:
      "Sipariş bazlı kapora ve montaj sonrası kalan bakiye takibi, kumaş/dikim maliyeti ve mağaza aylık net ciro muhasebesi.",
    modules: [
      "Kumaş & Model Filtreli Perde Showroomu",
      "Oda Bazlı Ölçü Fişi & Kumaş Top Stoğu",
      "Dikim Atölyesi & Montaj Ekibi Takvimi",
      "Kapora, Bakiye & Mağaza Ciro Muhasebesi",
    ],
  },
  {
    id: "surucu-kres",
    sector: "Sürücü Kursları & Özel Kreşler",
    vitrinLabel: "Vitrin & Ön Kayıt",
    tagline: "Online Ön Kayıt + Ders/Veli Takibi + Taksit Ciro",
    icon: GraduationCap,
    emblemStyle: "from-indigo-50 to-violet-100 text-indigo-700 border-indigo-200/80",
    summary:
      "Sürücü kursları, özel kreşler ve anaokulları için dijital kayıt ve takip portalı. Direksiyon ders planlaması veya kreş günlük gelişim/yoklama bildirimi, veli iletişimi ve taksitli ödeme takibi tek çatı altında.",
    vitrin:
      "Ehliyet sınıfları veya kreş eğitim programı tanıtımı, kurum galerisi ve online ön kayıt/bilgi alma formu.",
    operasyon:
      "Aday evrak ve direksiyon ders takvimi veya kreş günlük yemek/uyku/etkinlik veli bilgilendirme ve yoklama sistemi.",
    muhasebe:
      "Kayıt ücreti, aylık aidat ve taksit planı takibi, geciken ödeme SMS hatırlatması, personel maaşları ve kurum cirosu.",
    modules: [
      "Kurumsal Vitrin & Online Ön Kayıt",
      "Ders / Direksiyon veya Veli Takip Portalı",
      "Evrak, Yoklama & Otomatik Bildirimler",
      "Taksit, Aidat & Kurum Ciro Muhasebesi",
    ],
  },
  {
    id: "organizasyon",
    sector: "Organizasyon & Düğün Salonları",
    vitrinLabel: "Vitrin & Tarih Müsaitliği",
    tagline: "Salon Vitrini + Tarih Takvimi + Kapora & Taksit",
    icon: PartyPopper,
    emblemStyle: "from-pink-50 to-amber-100 text-rose-700 border-pink-200/80",
    summary:
      "Düğün, nişan, kına salonları ve organizasyon firmaları için tarih müsaitlik ve paket vitrini. Çift rezervasyonu önleyen salon takvimi, ekipman/ikram planlaması ve sözleşme-kapora muhasebesi tek ekranda.",
    vitrin:
      "Salon galerisi, kapasite ve paket seçenekleri, canlı tarih müsaitlik sorgulama ve online teklif/görüşme randevusu.",
    operasyon:
      "Salon/tarih bazlı etkinlik takvimi, fotoğraf-müzik-ikram tedarikçi planlaması, masa düzeni ve etkinlik kontrol listeleri.",
    muhasebe:
      "Sözleşme bazlı kapora, ara ödeme ve düğün öncesi kalan bakiye takibi; tedarikçi maliyetleri ve etkinlik bazlı net kâr.",
    modules: [
      "Salon Vitrini & Tarih Müsaitlik Sorgulama",
      "Çakışmasız Etkinlik & Ekipman Takvimi",
      "Sözleşme, Kapora & Taksit Planı",
      "Etkinlik Maliyet & Net Ciro Muhasebesi",
    ],
  },
  {
    id: "nakliye",
    sector: "Nakliye & Evden Eve Taşımacılık",
    vitrinLabel: "Vitrin & Fiyat Teklifi",
    tagline: "Online Ekspertiz + Sefer & Araç Takibi + Ciro",
    icon: Truck,
    emblemStyle: "from-slate-100 to-sky-100 text-slate-800 border-sky-200/80",
    summary:
      "Evden eve nakliyat, şehirler arası taşımacılık ve lojistik firmaları için hızlı online fiyat teklifi ve sefer yönetim sistemi. Araç/ekip planlaması, yakıt-otoyol giderleri ve sefer bazlı net kârlılık anlık hesaplanır.",
    vitrin:
      "Oda sayısı, kat/asansör ve mesafe bilgisiyle anında ön fiyat/ekspertiz talebi toplayan güven veren kurumsal nakliye sitesi.",
    operasyon:
      "Araç, şoför ve taşıma ekibi sefer takvimi, asansörlü araç planlaması, sigorta/sözleşme belgeleri ve müşteri teslimat onayı.",
    muhasebe:
      "Sefer bazlı tahsilat, yakıt-otoyol-yevmiye giderleri, araç bakım maliyetleri, kurumsal firma carileri ve aylık net ciro.",
    modules: [
      "Online Oda/Mesafe Fiyat & Ekspertiz Formu",
      "Araç, Şoför & Ekip Sefer Takvimi",
      "Yakıt, Otoyol & Ekip Masraf Takibi",
      "Sefer Bazlı Kârlılık & Nakliye Cirosu",
    ],
  },
];

interface GroundBreakWord {
  text: string;
  className?: string;
}

function GroundBreakWords({
  words,
  reduceMotion,
  delayBase = 0,
}: {
  words: GroundBreakWord[];
  reduceMotion: boolean | null;
  delayBase?: number;
}) {
  return (
    <>
      {words.map((word, idx) => (
        <span
          key={`${word.text}-${idx}`}
          className="inline-block overflow-hidden align-bottom mr-[0.26em] pb-[0.06em]"
        >
          <motion.span
            initial={
              reduceMotion
                ? false
                : { y: "120%", rotateX: 28, skewY: 5, opacity: 0 }
            }
            animate={{ y: "0%", rotateX: 0, skewY: 0, opacity: 1 }}
            transition={
              reduceMotion
                ? { duration: 0 }
                : {
                    duration: 0.55,
                    delay: delayBase + idx * 0.04,
                    ease: [0.16, 1, 0.3, 1],
                  }
            }
            className={cn("inline-block will-change-transform origin-bottom", word.className)}
          >
            {word.text}
          </motion.span>
        </span>
      ))}
    </>
  );
}

const SECTOR_KEYWORDS: Record<string, string[]> = {
  giyim: ["tekstil", "butik", "kiyafet", "elbise", "ayakkabi", "moda", "konfeksiyon", "trendyol", "hepsiburada", "eticaret", "magaza"],
  "abiyeci-gelinlik": ["abiye", "gelinlik", "nisanlik", "kinalik", "modaevi", "terzi", "dikim", "prova", "kiralama"],
  kuaforler: ["kuafor", "berber", "sac", "sakal", "tras", "tiras", "boya", "fon", "salon", "kadin", "erkek", "bakim"],
  "dis-hekimi": ["dis", "disci", "klinik", "implant", "ortodonti", "poliklinik", "doktor", "hekim", "saglik"],
  "guzellik-salonlari": ["guzellik", "lazer", "epilasyon", "cilt", "estetik", "tirnak", "manikur", "protez", "bakim"],
  psikologlar: ["psikolog", "psikoloji", "terapi", "terapist", "danisman", "danismanlik", "seans", "aile"],
  cicekciler: ["cicek", "cicekci", "buket", "aranjman", "peyzaj", "bitki", "hediye"],
  kafeler: ["kafe", "cafe", "kahve", "pastane", "tatli", "firin", "bistro", "cay", "qr", "menu"],
  yemekciler: ["restoran", "lokanta", "yemek", "yemekci", "kebap", "doner", "pizza", "burger", "mutfak", "catering"],
  kitapcilar: ["kitap", "kitapci", "kirtasiye", "yayinevi", "sahaf", "defter", "kalem", "isbn"],
  emlakcilar: ["emlak", "emlakci", "gayrimenkul", "daire", "konut", "arsa", "kiralik", "satilik"],
  dershaneler: ["dershane", "kurs", "egitim", "okul", "etut", "sinav", "ogrenci", "akademi"],
  "oto-galeri": ["oto", "galeri", "arac", "araba", "otomobil", "rent", "kiralama", "ekspertiz"],
  veteriner: ["veteriner", "pet", "petshop", "kedi", "kopek", "hayvan", "mama", "asi"],
  "spor-salonlari": ["spor", "fitness", "gym", "pilates", "yoga", "salon", "antrenor", "crossfit"],
  teknisyenler: ["teknisyen", "teknik", "servis", "tamir", "tamirci", "kombi", "klima", "elektronik", "ariza", "bakim", "usta", "elektrik", "tesisat"],
  "beyaz-esya": ["beyaz", "esya", "buzdolabi", "camasir", "bulasik", "firin", "televizyon", "tv", "ankastre", "bayi", "spot", "elektronik", "ev aletleri"],
  mobilyacilar: ["mobilya", "mobilyaci", "koltuk", "kanepe", "yatak", "dolap", "masa", "sandalye", "showroom", "dekorasyon", "marangoz", "doseme"],
  avukatlar: ["avukat", "hukuk", "buro", "dava", "icra", "muvekkil", "durusma", "arabulucu", "danismanlik", "mahkeme", "noter"],
  halicilar: ["hali", "halici", "yikama", "kilim", "koltuk yikama", "metrekare", "servis"],
  pastaneler: ["pastane", "firin", "pasta", "tatli", "baklava", "borek", "ekmek", "cikolata", "unlu"],
  kuyumcular: ["kuyumcu", "altin", "mucevher", "pirlanta", "taki", "saat", "bilezik", "yuzuk", "gram"],
  optikciler: ["optik", "optikci", "gozluk", "gozlukcu", "lens", "cerceve", "cam", "recete"],
  eczaneler: ["eczane", "eczaci", "ilac", "dermokozmetik", "vitamin", "takviye", "medikal"],
  diyetisyenler: ["diyet", "diyetisyen", "beslenme", "zayiflama", "kilo", "klinik", "saglikli"],
  fizyoterapistler: ["fizyo", "fizyoterapist", "fizik tedavi", "rehabilitasyon", "manuel terapi", "ortopedi"],
  fotografcilar: ["fotograf", "fotografci", "studyo", "video", "kamera", "cekim", "dugun", "produksiyon", "album"],
  oteller: ["otel", "pansiyon", "bungalov", "villa", "butik otel", "konaklama", "turizm", "rezervasyon", "tatil"],
  "mimarlik-insaat": ["mimar", "mimarlik", "ic mimar", "insaat", "muteahhit", "tadilat", "santiye", "dekorasyon", "muhendis"],
  "kuru-temizleme": ["kuru temizleme", "temizleme", "utu", "terzi", "tadilat", "camasirhane", "aski"],
  "oto-yikama": ["oto yikama", "yikama", "detailing", "seramik", "ppf", "pasta cila", "lastik", "lastikci", "kuaför"],
  perdeciler: ["perde", "perdeci", "tul", "fon", "stor", "zebra", "ev tekstili", "mefrusat", "kumas"],
  "surucu-kres": ["surucu", "ehliyet", "kres", "anaokulu", "gunduz bakimevi", "kurs", "direksiyon"],
  organizasyon: ["organizasyon", "dugun", "salon", "nisan", "kina", "davet", "etkinlik", "balosu"],
  nakliye: ["nakliye", "nakliyat", "tasima", "evden eve", "lojistik", "kamyon", "asansorlu", "kargo"],
};

function normalizeTr(text: string): string {
  return text
    .toLocaleLowerCase("tr-TR")
    .replace(/ğ/g, "g")
    .replace(/ü/g, "u")
    .replace(/ş/g, "s")
    .replace(/ı/g, "i")
    .replace(/ö/g, "o")
    .replace(/ç/g, "c")
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function levenshtein(a: string, b: string): number {
  if (a === b) return 0;
  if (!a.length) return b.length;
  if (!b.length) return a.length;
  const dp = Array.from({ length: a.length + 1 }, () => new Array<number>(b.length + 1).fill(0));
  for (let i = 0; i <= a.length; i++) dp[i][0] = i;
  for (let j = 0; j <= b.length; j++) dp[0][j] = j;
  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + cost);
    }
  }
  return dp[a.length][b.length];
}

function scoreSectorMatch(pkg: SectorPackage, rawQuery: string): { score: number; exact: boolean } {
  const q = normalizeTr(rawQuery);
  if (!q) return { score: 1, exact: true };

  const titleNorm = normalizeTr(pkg.sector);
  const taglineNorm = normalizeTr(pkg.tagline);
  const keywords = SECTOR_KEYWORDS[pkg.id] ?? [];

  if (titleNorm.includes(q)) return { score: 1, exact: true };
  if (taglineNorm.includes(q)) return { score: 0.9, exact: true };
  if (keywords.some((kw) => kw.includes(q) || q.includes(kw))) {
    return { score: 0.85, exact: false };
  }

  const qTokens = q.split(" ").filter((t) => t.length >= 2);
  const targetTokens = [...titleNorm.split(" "), ...taglineNorm.split(" "), ...keywords].filter(
    (t) => t.length >= 2
  );

  let bestScore = 0;
  for (const qt of qTokens) {
    for (const tt of targetTokens) {
      if (tt.startsWith(qt) || qt.startsWith(tt)) {
        bestScore = Math.max(bestScore, 0.8);
      } else {
        const dist = levenshtein(qt, tt);
        const sim = 1 - dist / Math.max(qt.length, tt.length);
        if (sim > bestScore) bestScore = sim;
      }
    }
  }

  return { score: bestScore, exact: false };
}

export function SectorPackages({
  initialSelectedId = null,
}: {
  initialSelectedId?: string | null;
} = {}) {
  const validInitial =
    initialSelectedId && SECTOR_PACKAGES.some((p) => p.id === initialSelectedId)
      ? initialSelectedId
      : null;

  const [selectedId, setSelectedId] = React.useState<string | null>(validInitial);
  const [selectedMobileRow, setSelectedMobileRow] = React.useState<1 | 2 | null>(
    validInitial ? 1 : null
  );
  const [mobilePillar, setMobilePillar] = React.useState<
    "vitrin" | "operasyon" | "muhasebe"
  >("vitrin");
  const [mobilePillarLocked, setMobilePillarLocked] = React.useState(false);

  const [copiedId, setCopiedId] = React.useState<string | null>(null);
  const [activeDemo, setActiveDemo] = React.useState<{
    sector: string;
    url: string;
    openedAt: number;
  } | null>(null);
  const [searchQuery, setSearchQuery] = React.useState("");
  const [isHoveringList, setIsHoveringList] = React.useState(false);
  const shouldReduceMotion = useReducedMotion();

  React.useEffect(() => {
    if (!selectedId || mobilePillarLocked || shouldReduceMotion) return;
    const order: Array<"vitrin" | "operasyon" | "muhasebe"> = [
      "vitrin",
      "operasyon",
      "muhasebe",
    ];
    const timer = window.setInterval(() => {
      setMobilePillar((curr) => order[(order.indexOf(curr) + 1) % order.length]);
    }, 3000);
    return () => window.clearInterval(timer);
  }, [selectedId, mobilePillarLocked, shouldReduceMotion]);

  const viewportRef = React.useRef<HTMLDivElement>(null);
  const trackRef = React.useRef<HTMLDivElement>(null);
  const scrollFloatRef = React.useRef(0);
  const mobileViewportRef = React.useRef<HTMLDivElement>(null);
  const mobileTrackRef = React.useRef<HTMLDivElement>(null);
  const mobileScrollFloatRef = React.useRef(0);
  const mobileViewportRef2 = React.useRef<HTMLDivElement>(null);
  const mobileTrackRef2 = React.useRef<HTMLDivElement>(null);
  const mobileScrollFloatRef2 = React.useRef(0);
  const isPausedRef = React.useRef(false);
  const mobileRow1InfiniteRef = React.useRef(true);
  const mobileRow2InfiniteRef = React.useRef(true);
  const mobileRow1InteractingRef = React.useRef(false);
  const mobileRow2InteractingRef = React.useRef(false);
  const dragStateRef = React.useRef<{
    row: 1 | 2;
    startX: number;
    startScrollLeft: number;
    moved: boolean;
  } | null>(null);
  const suppressNextClickRef = React.useRef(false);

  const centerSectorInList = React.useCallback((id: string, mobileRow?: 1 | 2) => {
    requestAnimationFrame(() => {
      const viewportEl = viewportRef.current;
      if (viewportEl) {
        const targetBtn = viewportEl.querySelector<HTMLButtonElement>(
          `button[data-sector-id="${id}"]`
        );
        if (targetBtn) {
          const targetTop =
            targetBtn.offsetTop - viewportEl.clientHeight / 2 + targetBtn.clientHeight / 2;
          viewportEl.scrollTop = Math.max(0, targetTop);
          scrollFloatRef.current = viewportEl.scrollTop;
        }
      }

      const mobileTargets: ReadonlyArray<
        readonly [HTMLDivElement | null, React.MutableRefObject<number>]
      > =
        mobileRow === 1
          ? [[mobileViewportRef.current, mobileScrollFloatRef]]
          : mobileRow === 2
            ? [[mobileViewportRef2.current, mobileScrollFloatRef2]]
            : [[mobileViewportRef.current, mobileScrollFloatRef]];

      for (const [el, floatRef] of mobileTargets) {
        if (!el) continue;
        const targetBtn = el.querySelector<HTMLButtonElement>(
          `button[data-sector-id="${id}"]`
        );
        if (targetBtn) {
          const targetLeft =
            targetBtn.offsetLeft - el.clientWidth / 2 + targetBtn.clientWidth / 2;
          el.scrollLeft = Math.max(0, targetLeft);
          floatRef.current = el.scrollLeft;
        }
      }
    });
  }, []);

  React.useEffect(() => {
    if (validInitial) {
      centerSectorInList(validInitial);
    }
  }, [validInitial, centerSectorInList]);

  React.useEffect(() => {
    const handlePopState = () => {
      const match = window.location.pathname.match(/^\/services\/([^/]+)\/?$/);
      const slug = match ? decodeURIComponent(match[1]) : null;
      const valid = slug && SECTOR_PACKAGES.some((p) => p.id === slug) ? slug : null;
      setSelectedId(valid);
      if (valid) {
        centerSectorInList(valid);
      } else if (viewportRef.current) {
        viewportRef.current.scrollTop = 0;
        scrollFloatRef.current = 0;
      }
    };

    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, [centerSectorInList]);

  const isSearching = searchQuery.trim().length > 0;
  const isInfiniteMode = !shouldReduceMotion && !isSearching && selectedId === null;
  const isInfiniteModeRef = React.useRef(isInfiniteMode);

  const [customProducts, setCustomProducts] = React.useState<
    Array<{
      id: string;
      slug: string;
      name: string;
      short_description: string;
      content?: string;
      features?: string[];
      tech_stack?: string[];
      external_url?: string | null;
    }>
  >([]);

  React.useEffect(() => {
    let active = true;
    fetch("/api/public/products")
      .then((res) => (res.ok ? res.json() : null))
      .then((json) => {
        if (active && json?.data && Array.isArray(json.data)) {
          setCustomProducts(json.data);
        }
      })
      .catch(() => {
        // Ignore network errors, keep built-in sector packages
      });
    return () => {
      active = false;
    };
  }, []);

  const allPackages = React.useMemo<SectorPackage[]>(() => {
    if (customProducts.length === 0) return SECTOR_PACKAGES;

    const bySlug = new Map(customProducts.map((p) => [p.slug, p]));
    const updatedBuiltIns = SECTOR_PACKAGES.map((pkg) => {
      const override = bySlug.get(pkg.id);
      if (
        override?.external_url &&
        override.external_url.startsWith("http")
      ) {
        return { ...pkg, demoUrl: override.external_url };
      }
      return pkg;
    });

    const builtInIds = new Set(SECTOR_PACKAGES.map((p) => p.id));
    const extras: SectorPackage[] = customProducts
      .filter((p) => !builtInIds.has(p.slug))
      .map((p) => {
        const content = p.content || "";
        const vMatch = content.match(/^Vitrin[^:]*:\s*(.+)$/m);
        const oMatch = content.match(/^Operasyon[^:]*:\s*(.+)$/m);
        const mMatch = content.match(/^Ciro[^:]*:\s*(.+)$/m);
        const vlabelTag = (p.tech_stack || []).find((t) =>
          t.startsWith("vlabel:")
        );
        const iconTag = (p.tech_stack || []).find((t) => t.startsWith("icon:"));
        const iconKey = iconTag ? iconTag.slice(5) : "";
        const matchedBuiltIn = SECTOR_PACKAGES.find((b) => b.id === iconKey);

        return {
          id: p.slug,
          sector: p.name.replace(/\s+Sistemi$/i, ""),
          tagline: "Özel Sektör Yönetim Sistemi",
          summary: p.short_description,
          vitrinLabel: vlabelTag ? vlabelTag.slice(7) : "Vitrin & E-Ticaret",
          vitrin:
            vMatch?.[1]?.trim() ||
            `${p.name} için size özel alan adıyla hızlı ve modern dijital vitrin.`,
          operasyon:
            oMatch?.[1]?.trim() ||
            "Sipariş, müşteri, randevu ve stok süreçlerinin tek panelden yönetimi.",
          muhasebe:
            mMatch?.[1]?.trim() ||
            "Günlük kasa, gelir-gider, cari hesap ve net kârlılık raporları.",
          modules:
            p.features && p.features.length > 0
              ? p.features
              : [
                  "Size Özel Alan Adı",
                  "Operasyon & Stok Yönetimi",
                  "Günlük Kasa & Ciro Takibi",
                  "Tek Seferlik Anahtar Teslim",
                ],
          icon: matchedBuiltIn?.icon ?? Briefcase,
          emblemStyle:
            matchedBuiltIn?.emblemStyle ??
            "from-sky-50 to-indigo-100 text-[#05192D] border-sky-200/80",
          demoUrl:
            p.external_url && p.external_url.startsWith("http")
              ? p.external_url
              : undefined,
        };
      });

    return [...extras, ...updatedBuiltIns];
  }, [customProducts]);

  const searchResult = React.useMemo(() => {
    const q = searchQuery.trim();
    if (!q) {
      return { items: allPackages, mode: "all" as const };
    }

    const scored = allPackages.map((pkg) => ({
      pkg,
      ...scoreSectorMatch(pkg, q),
    }))
      .filter((entry) => entry.score >= 0.52)
      .sort((a, b) => b.score - a.score);

    if (scored.length === 0) {
      return { items: [] as SectorPackage[], mode: "unrelated" as const };
    }

    const hasExact = scored.some((s) => s.exact);
    return {
      items: scored.slice(0, hasExact ? scored.length : 3).map((s) => s.pkg),
      mode: hasExact ? ("exact" as const) : ("fuzzy" as const),
    };
  }, [allPackages, searchQuery]);

  const filteredPackages = searchResult.items;

  const mobileRow1Base = filteredPackages;
  const mobileRow2Base = React.useMemo(() => {
    const n = filteredPackages.length;
    if (n <= 4) return [];
    const gcd = (a: number, b: number): number => (b === 0 ? a : gcd(b, a % b));
    let step = Math.max(2, Math.floor(n / 2.6));
    while (step < n && gcd(step, n) !== 1) step += 1;
    const offset = Math.floor(n / 2);
    return Array.from({ length: n }, (_, i) => filteredPackages[(offset + i * step) % n]);
  }, [filteredPackages]);

  const mobileRow1Infinite =
    !shouldReduceMotion && !isSearching && selectedMobileRow !== 1;
  const mobileRow2Infinite =
    !shouldReduceMotion && !isSearching && selectedMobileRow !== 2;

  const mobileRow1Items = mobileRow1Infinite
    ? [...mobileRow1Base, ...mobileRow1Base]
    : mobileRow1Base;
  const mobileRow2Items = mobileRow2Infinite
    ? [...mobileRow2Base, ...mobileRow2Base]
    : mobileRow2Base;

  React.useEffect(() => {
    isInfiniteModeRef.current = isInfiniteMode;
    mobileRow1InfiniteRef.current = mobileRow1Infinite;
    mobileRow2InfiniteRef.current = mobileRow2Infinite;
    isPausedRef.current = Boolean(
      shouldReduceMotion || isHoveringList || selectedId !== null || isSearching
    );
  }, [
    shouldReduceMotion,
    isHoveringList,
    selectedId,
    isSearching,
    isInfiniteMode,
    mobileRow1Infinite,
    mobileRow2Infinite,
  ]);

  // Desktop vertical infinite conveyor
  React.useEffect(() => {
    const viewportEl = viewportRef.current;
    const trackEl = trackRef.current;
    if (!viewportEl || !trackEl || shouldReduceMotion) return;

    let halfHeight = trackEl.scrollHeight / 2;
    const ro = new ResizeObserver(() => {
      halfHeight = trackEl.scrollHeight / 2;
    });
    ro.observe(trackEl);

    let lastTime = performance.now();
    let rafId = 0;
    let isVisible = true;
    const mq = window.matchMedia("(min-width: 1024px)");
    let isDesktopWidth = mq.matches;
    const SPEED_PX_PER_SEC = 28;

    const tick = (now: number) => {
      if (!isVisible || !isDesktopWidth || document.hidden) {
        rafId = 0;
        return;
      }

      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      if (!isPausedRef.current && isInfiniteModeRef.current && halfHeight > 0) {
        scrollFloatRef.current += SPEED_PX_PER_SEC * dt;
        if (scrollFloatRef.current >= halfHeight) {
          scrollFloatRef.current -= halfHeight;
        }
        viewportEl.scrollTop = scrollFloatRef.current;
      }

      rafId = requestAnimationFrame(tick);
    };

    const startLoop = () => {
      if (rafId || !isVisible || !isDesktopWidth || document.hidden) return;
      lastTime = performance.now();
      rafId = requestAnimationFrame(tick);
    };

    const stopLoop = () => {
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    const onMqChange = () => {
      isDesktopWidth = mq.matches;
      if (isDesktopWidth) startLoop();
      else stopLoop();
    };
    mq.addEventListener("change", onMqChange);

    const io = new IntersectionObserver(
      ([entry]) => {
        isVisible = Boolean(entry?.isIntersecting);
        if (isVisible) startLoop();
        else stopLoop();
      },
      { threshold: 0.01 }
    );
    io.observe(viewportEl);

    const onVisibility = () => {
      if (document.hidden) stopLoop();
      else startLoop();
    };
    document.addEventListener("visibilitychange", onVisibility);

    startLoop();
    return () => {
      stopLoop();
      io.disconnect();
      ro.disconnect();
      mq.removeEventListener("change", onMqChange);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [shouldReduceMotion]);

  // Mobile dual horizontal counter-flowing conveyors (unselected row keeps flowing!)
  React.useEffect(() => {
    const mobileEl = mobileViewportRef.current;
    const mobileTrack = mobileTrackRef.current;
    const mobileEl2 = mobileViewportRef2.current;
    const mobileTrack2 = mobileTrackRef2.current;
    if ((!mobileEl || !mobileTrack) || shouldReduceMotion) return;

    let halfWidth1 = mobileTrack.scrollWidth / 2;
    let halfWidth2 = mobileTrack2 ? mobileTrack2.scrollWidth / 2 : 0;

    if (mobileEl2 && halfWidth2 > 0 && mobileScrollFloatRef2.current === 0) {
      mobileScrollFloatRef2.current = halfWidth2;
      mobileEl2.scrollLeft = halfWidth2;
    }

    const ro = new ResizeObserver(() => {
      halfWidth1 = mobileTrack.scrollWidth / 2;
      if (mobileTrack2) {
        halfWidth2 = mobileTrack2.scrollWidth / 2;
      }
    });
    ro.observe(mobileTrack);
    if (mobileTrack2) ro.observe(mobileTrack2);

    let lastTime = performance.now();
    let rafId = 0;
    let isVisible = true;
    const mq = window.matchMedia("(max-width: 1023px)");
    let isMobileWidth = mq.matches;
    const SPEED_PX_PER_SEC = 34;

    const tick = (now: number) => {
      if (!isVisible || !isMobileWidth || document.hidden) {
        rafId = 0;
        return;
      }

      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      if (
        mobileRow1InfiniteRef.current &&
        !mobileRow1InteractingRef.current &&
        halfWidth1 > 0
      ) {
        mobileScrollFloatRef.current += SPEED_PX_PER_SEC * dt;
        if (mobileScrollFloatRef.current >= halfWidth1) {
          mobileScrollFloatRef.current -= halfWidth1;
        }
        mobileEl.scrollLeft = mobileScrollFloatRef.current;
      }

      if (
        mobileEl2 &&
        mobileRow2InfiniteRef.current &&
        !mobileRow2InteractingRef.current &&
        halfWidth2 > 0
      ) {
        mobileScrollFloatRef2.current -= SPEED_PX_PER_SEC * dt;
        if (mobileScrollFloatRef2.current <= 0) {
          mobileScrollFloatRef2.current += halfWidth2;
        }
        mobileEl2.scrollLeft = mobileScrollFloatRef2.current;
      }

      rafId = requestAnimationFrame(tick);
    };

    const startLoop = () => {
      if (rafId || !isVisible || !isMobileWidth || document.hidden) return;
      lastTime = performance.now();
      rafId = requestAnimationFrame(tick);
    };

    const stopLoop = () => {
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    const onMqChange = () => {
      isMobileWidth = mq.matches;
      if (isMobileWidth) startLoop();
      else stopLoop();
    };
    mq.addEventListener("change", onMqChange);

    const io = new IntersectionObserver(
      ([entry]) => {
        isVisible = Boolean(entry?.isIntersecting);
        if (isVisible) startLoop();
        else stopLoop();
      },
      { threshold: 0.01 }
    );
    io.observe(mobileEl);

    const onVisibility = () => {
      if (document.hidden) stopLoop();
      else startLoop();
    };
    document.addEventListener("visibilitychange", onVisibility);

    startLoop();
    return () => {
      stopLoop();
      io.disconnect();
      ro.disconnect();
      mq.removeEventListener("change", onMqChange);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [shouldReduceMotion]);

  const handleMobileScroll = () => {
    const mobileEl = mobileViewportRef.current;
    const mobileTrack = mobileTrackRef.current;
    if (!mobileEl || !mobileTrack || shouldReduceMotion) return;

    if (mobileRow1InfiniteRef.current && mobileRow1InteractingRef.current) {
      const halfWidth = mobileTrack.scrollWidth / 2;
      if (halfWidth > 0) {
        if (mobileEl.scrollLeft >= halfWidth) {
          mobileEl.scrollLeft -= halfWidth;
        }
      }
    }
    mobileScrollFloatRef.current = mobileEl.scrollLeft;
  };

  const handleMobileScroll2 = () => {
    const mobileEl2 = mobileViewportRef2.current;
    const mobileTrack2 = mobileTrackRef2.current;
    if (!mobileEl2 || !mobileTrack2 || shouldReduceMotion) return;

    if (mobileRow2InfiniteRef.current && mobileRow2InteractingRef.current) {
      const halfWidth = mobileTrack2.scrollWidth / 2;
      if (halfWidth > 0) {
        if (mobileEl2.scrollLeft <= 0) {
          mobileEl2.scrollLeft += halfWidth;
        } else if (mobileEl2.scrollLeft >= halfWidth) {
          mobileEl2.scrollLeft -= halfWidth;
        }
      }
    }
    mobileScrollFloatRef2.current = mobileEl2.scrollLeft;
  };

  const handleRowPointerDown = (row: 1 | 2, e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    const el = row === 1 ? mobileViewportRef.current : mobileViewportRef2.current;
    if (!el) return;
    if (row === 1) mobileRow1InteractingRef.current = true;
    else mobileRow2InteractingRef.current = true;
    dragStateRef.current = {
      row,
      startX: e.clientX,
      startScrollLeft: el.scrollLeft,
      moved: false,
    };
  };

  const handleRowPointerMove = (row: 1 | 2, e: React.PointerEvent<HTMLDivElement>) => {
    const drag = dragStateRef.current;
    if (!drag || drag.row !== row) return;
    const el = row === 1 ? mobileViewportRef.current : mobileViewportRef2.current;
    if (!el) return;
    const dx = e.clientX - drag.startX;
    if (Math.abs(dx) > 5) {
      drag.moved = true;
    }
    if (drag.moved) {
      el.scrollLeft = drag.startScrollLeft - dx;
      if (row === 1) mobileScrollFloatRef.current = el.scrollLeft;
      else mobileScrollFloatRef2.current = el.scrollLeft;
    }
  };

  const handleRowPointerEnd = (row: 1 | 2) => {
    const drag = dragStateRef.current;
    if (drag && drag.row === row) {
      if (drag.moved) {
        suppressNextClickRef.current = true;
        window.setTimeout(() => {
          suppressNextClickRef.current = false;
        }, 80);
      }
      dragStateRef.current = null;
    }
    if (row === 1) mobileRow1InteractingRef.current = false;
    else mobileRow2InteractingRef.current = false;
  };

  const handleViewportScroll = () => {
    const viewportEl = viewportRef.current;
    const trackEl = trackRef.current;
    if (!viewportEl || !trackEl || shouldReduceMotion) return;

    if (isInfiniteModeRef.current) {
      const halfHeight = trackEl.scrollHeight / 2;
      if (halfHeight > 0 && isPausedRef.current) {
        if (viewportEl.scrollTop >= halfHeight) {
          viewportEl.scrollTop -= halfHeight;
        }
        scrollFloatRef.current = viewportEl.scrollTop;
      }
    } else {
      scrollFloatRef.current = viewportEl.scrollTop;
    }
  };

  const handleSelectSector = (id: string, mobileRow?: 1 | 2) => {
    if (suppressNextClickRef.current) return;
    const wasInfinite = selectedId === null;
    setSelectedId(id);
    if (mobileRow) {
      setSelectedMobileRow(mobileRow);
    }

    if (typeof window !== "undefined") {
      const targetPath = `/services/${id}`;
      if (window.location.pathname !== targetPath) {
        window.history.pushState(null, "", targetPath);
      }
      if (window.innerWidth < 1024) {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    }

    if (wasInfinite || (typeof window !== "undefined" && window.innerWidth < 1024)) {
      centerSectorInList(id, mobileRow);
    }
  };

  const handleResetToOverview = () => {
    setSelectedId(null);
    setSelectedMobileRow(null);
    if (typeof window !== "undefined" && window.location.pathname !== "/services") {
      window.history.pushState(null, "", "/services");
    }
    if (viewportRef.current) {
      viewportRef.current.scrollTop = 0;
      scrollFloatRef.current = 0;
    }
    if (mobileViewportRef.current) {
      mobileViewportRef.current.scrollLeft = 0;
      mobileScrollFloatRef.current = 0;
    }
  };

  const handleCopySectorLink = async (id: string) => {
    if (typeof window === "undefined") return;
    const shareUrl = `${window.location.origin}/services/${id}`;
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopiedId(id);
      toast.success("Sektör bağlantısı kopyalandı.");
      window.setTimeout(() => {
        setCopiedId((curr) => (curr === id ? null : curr));
      }, 2000);
    } catch {
      toast.error("Bağlantı kopyalanamadı.");
    }
  };

  const activePkg = selectedId
    ? allPackages.find((item) => item.id === selectedId) ?? null
    : null;
  const ActiveIcon = activePkg?.icon;

  const loopedPackages = isInfiniteMode
    ? [...filteredPackages, ...filteredPackages]
    : filteredPackages;

  return (
    <div className="grid grid-cols-1 gap-6 lg:gap-8 lg:grid-cols-12 lg:items-start">
      {/* Left (Desktop) / Top Horizontal Ribbon (Mobile) */}
      <div className="lg:col-span-5">
        <div className="mb-2.5 sm:mb-3 flex items-center justify-between">
          <h2 className="text-xs sm:text-sm font-semibold uppercase tracking-[0.16em] text-neutral-500 font-mono">
            Sektörünüze Özel Sistemler
          </h2>
          {activePkg ? (
            <button
              type="button"
              onClick={handleResetToOverview}
              className="text-xs font-medium text-[#0284C7] hover:text-[#05192D] transition-colors cursor-pointer"
            >
              Genel Bakışa Dön
            </button>
          ) : null}
        </div>

        {/* Subtle Unobtrusive Search */}
        <div className="relative mb-3">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-neutral-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              if (viewportRef.current) {
                viewportRef.current.scrollTop = 0;
                scrollFloatRef.current = 0;
              }
              if (mobileViewportRef.current) {
                mobileViewportRef.current.scrollLeft = 0;
                mobileScrollFloatRef.current = 0;
              }
            }}
            placeholder="Meslek grubu ara..."
            aria-label="Meslek grubu ara"
            className="h-10 sm:h-9 w-full rounded-full border border-neutral-950/10 bg-white/65 pl-9 pr-8 text-base sm:text-xs text-[#05192D] placeholder:text-neutral-400 transition-colors focus:border-[#0284C7]/50 focus:bg-white/95 focus:outline-none"
          />
          {searchQuery ? (
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              aria-label="Aramayı temizle"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-full p-0.5 text-neutral-400 hover:text-[#05192D] cursor-pointer"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          ) : null}
        </div>

        {/* MOBILE: Compact Horizontal Infinite-Looping Sector Strip (< lg) */}
        <div className="lg:hidden">
          {searchResult.mode === "unrelated" ? (
            <div className="rounded-2xl border border-neutral-950/10 bg-white/70 p-5 text-center space-y-3">
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#0284C7]">
                Özel Çözüm
              </p>
              <h3 className="text-sm font-bold text-[#05192D]">
                &ldquo;{searchQuery.trim()}&rdquo; için özel proje geliştirebiliriz
              </h3>
              <Link
                href={`/contact?service=${encodeURIComponent(searchQuery.trim() + " — Özel Proje Talebi")}`}
                className="btn-sc-primary group inline-flex h-10 items-center justify-center gap-2 px-5 text-xs"
              >
                Özel Proje Talebinde Bulun
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          ) : (
            <div className="space-y-1 select-none">
              {/* Row 1: Flows right-to-left (keeps flowing if selection is in Row 2) */}
              <div
                ref={mobileViewportRef}
                onScroll={handleMobileScroll}
                onTouchStart={() => {
                  mobileRow1InteractingRef.current = true;
                }}
                onTouchEnd={() => {
                  mobileRow1InteractingRef.current = false;
                }}
                onPointerDown={(e) => handleRowPointerDown(1, e)}
                onPointerMove={(e) => handleRowPointerMove(1, e)}
                onPointerUp={() => handleRowPointerEnd(1)}
                onPointerCancel={() => handleRowPointerEnd(1)}
                onMouseLeave={() => handleRowPointerEnd(1)}
                className="relative -mx-4 px-4 overflow-x-auto touch-pan-x cursor-grab active:cursor-grabbing [scrollbar-width:none] [&::-webkit-scrollbar]:hidden [mask-image:linear-gradient(to_right,transparent,black_4%,black_96%,transparent)]"
              >
                <div ref={mobileTrackRef} className="flex w-max items-stretch gap-2 py-1">
                  {mobileRow1Items.map((pkg, idx) => {
                    const isActive =
                      pkg.id === activePkg?.id &&
                      (selectedMobileRow === 1 || selectedMobileRow === null);
                    const Icon = pkg.icon;
                    return (
                      <button
                        key={`m1-${pkg.id}-${idx}`}
                        type="button"
                        data-sector-id={pkg.id}
                        onClick={() => handleSelectSector(pkg.id, 1)}
                        className={cn(
                          "flex h-[82px] w-[82px] shrink-0 flex-col items-center justify-center gap-1.5 rounded-2xl border p-2 text-center select-none transition-all duration-200 cursor-pointer",
                          isActive
                            ? "border-[#05192D] bg-[#05192D] text-white shadow-[0_10px_22px_-10px_rgba(5,25,45,0.45)]"
                            : "border-[#05192D]/10 bg-white/85 text-[#05192D] hover:bg-white"
                        )}
                      >
                        <span
                          className={cn(
                            "inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border bg-gradient-to-br shadow-[inset_0_1px_1px_rgba(255,255,255,0.85)]",
                            pkg.emblemStyle
                          )}
                        >
                          <Icon className="h-4 w-4" />
                        </span>
                        <span className="line-clamp-2 w-full text-[11px] font-semibold leading-[1.15] tracking-tight">
                          {pkg.sector}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Row 2: Counter-flows in opposite direction (keeps flowing if selection is in Row 1) */}
              {mobileRow2Items.length > 0 ? (
                <div
                  ref={mobileViewportRef2}
                  onScroll={handleMobileScroll2}
                  onTouchStart={() => {
                    mobileRow2InteractingRef.current = true;
                  }}
                  onTouchEnd={() => {
                    mobileRow2InteractingRef.current = false;
                  }}
                  onPointerDown={(e) => handleRowPointerDown(2, e)}
                  onPointerMove={(e) => handleRowPointerMove(2, e)}
                  onPointerUp={() => handleRowPointerEnd(2)}
                  onPointerCancel={() => handleRowPointerEnd(2)}
                  onMouseLeave={() => handleRowPointerEnd(2)}
                  className="relative -mx-4 px-4 overflow-x-auto touch-pan-x cursor-grab active:cursor-grabbing [scrollbar-width:none] [&::-webkit-scrollbar]:hidden [mask-image:linear-gradient(to_right,transparent,black_4%,black_96%,transparent)]"
                >
                  <div ref={mobileTrackRef2} className="flex w-max items-stretch gap-2 py-1">
                    {mobileRow2Items.map((pkg, idx) => {
                      const isActive =
                        pkg.id === activePkg?.id && selectedMobileRow === 2;
                      const Icon = pkg.icon;
                      return (
                        <button
                          key={`m2-${pkg.id}-${idx}`}
                          type="button"
                          data-sector-id={pkg.id}
                          onClick={() => handleSelectSector(pkg.id, 2)}
                          className={cn(
                            "flex h-[82px] w-[82px] shrink-0 flex-col items-center justify-center gap-1.5 rounded-2xl border p-2 text-center select-none transition-all duration-200 cursor-pointer",
                            isActive
                              ? "border-[#05192D] bg-[#05192D] text-white shadow-[0_10px_22px_-10px_rgba(5,25,45,0.45)]"
                              : "border-[#05192D]/10 bg-white/85 text-[#05192D] hover:bg-white"
                          )}
                        >
                          <span
                            className={cn(
                              "inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border bg-gradient-to-br shadow-[inset_0_1px_1px_rgba(255,255,255,0.85)]",
                              pkg.emblemStyle
                            )}
                          >
                            <Icon className="h-4 w-4" />
                          </span>
                          <span className="line-clamp-2 w-full text-[11px] font-semibold leading-[1.15] tracking-tight">
                            {pkg.sector}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              ) : null}
            </div>
          )}
        </div>

        {/* DESKTOP: Vertical Infinite-Looping Sector Conveyor (lg+) */}
        <div
          ref={viewportRef}
          onScroll={handleViewportScroll}
          onMouseEnter={() => setIsHoveringList(true)}
          onMouseLeave={() => setIsHoveringList(false)}
          className="hidden lg:block relative h-[760px] overflow-y-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden border-y border-neutral-950/10 [mask-image:linear-gradient(to_bottom,transparent,black_5%,black_95%,transparent)]"
        >
          {searchResult.mode === "unrelated" ? (
            <div className="p-6 text-center space-y-4">
              <div className="space-y-2 pt-4">
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#0284C7]">
                  Özel Çözüm
                </p>
                <h3 className="text-base font-bold text-[#05192D]">
                  &ldquo;{searchQuery.trim()}&rdquo; için özel proje geliştirebiliriz
                </h3>
                <p className="text-xs leading-relaxed text-neutral-600">
                  Hazır sektör paketlerimizin dışında kalan iş kolları için de web sitesi, stok, randevu ve muhasebe süreçlerinizi kapsayan tamamen size özel bir sistem kuruyoruz.
                </p>
              </div>
              <Link
                href={`/contact?service=${encodeURIComponent(searchQuery.trim() + " — Özel Proje Talebi")}`}
                className="btn-sc-primary group inline-flex h-10 items-center justify-center gap-2 px-5 text-xs"
              >
                Özel Proje Talebinde Bulun
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </div>
          ) : (
            <div ref={trackRef} className="divide-y divide-neutral-950/8">
              {searchResult.mode === "fuzzy" ? (
                <div className="px-4 py-2 text-[11px] font-medium text-[#0284C7] bg-sky-50/70">
                  Tam eşleşme bulunamadı — en yakın sektörler önerildi:
                </div>
              ) : null}
              {loopedPackages.map((pkg, idx) => {
                const isActive = pkg.id === activePkg?.id;
                const Icon = pkg.icon;
                return (
                  <button
                    key={`${pkg.id}-${idx}`}
                    type="button"
                    data-sector-id={pkg.id}
                    onClick={() => handleSelectSector(pkg.id)}
                    className={cn(
                      "relative group flex w-full items-center justify-between px-4 py-4 text-left transition-all duration-200 cursor-pointer",
                      isActive
                        ? "bg-white/95 text-[#05192D] pl-5 border-l-2 border-[#05192D] shadow-[0_6px_20px_rgba(5,25,45,0.04)]"
                        : "text-neutral-600 hover:bg-white/65 hover:text-[#05192D]"
                    )}
                  >
                    <div className="flex items-center gap-3.5 min-w-0">
                      <span
                        className={cn(
                          "inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border bg-gradient-to-br transition-transform duration-200 shadow-[inset_0_1px_1px_rgba(255,255,255,0.85),0_3px_8px_rgba(5,25,45,0.08)]",
                          pkg.emblemStyle,
                          isActive
                            ? "scale-105 opacity-100"
                            : "opacity-90 group-hover:opacity-100 group-hover:scale-105"
                        )}
                      >
                        <Icon className="h-5 w-5" />
                      </span>
                      <span
                        className={cn(
                          "truncate text-[15px] sm:text-base",
                          isActive ? "font-semibold" : "font-medium"
                        )}
                      >
                        {pkg.sector}
                      </span>
                    </div>
                    <ArrowRight
                      className={cn(
                        "h-4 w-4 shrink-0 transition-all duration-200",
                        isActive
                          ? "text-[#0284C7] translate-x-0 opacity-100"
                          : "-translate-x-1 opacity-0 group-hover:translate-x-0 group-hover:opacity-70"
                      )}
                    />
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Right: Animated Box-free Editorial Overview OR Selected Sector Detail */}
      <div className="lg:col-span-7 lg:sticky lg:top-24">
        <AnimatePresence mode="wait">
          {!activePkg ? (
            <motion.div
              key="overview"
              initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={shouldReduceMotion ? undefined : { opacity: 0, y: -8 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="py-2 sm:py-4 lg:pl-10 space-y-6 sm:space-y-9"
            >
              <motion.div
                initial={shouldReduceMotion ? false : { opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, delay: 0.05 }}
                className="flex items-center gap-3"
              >
                <span className="h-[1.5px] w-7 rounded-full bg-[#0284C7]/75" />
                <span className="text-[13px] sm:text-sm font-medium tracking-tight text-[#0369A1]">
                  Sektörünüzü seçin, işletmenize özel sistemi keşfedin
                </span>
              </motion.div>

              <h1 className="text-[1.75rem] sm:text-4xl lg:text-[2.85rem] font-semibold tracking-[-0.022em] text-[#05192D] leading-[1.13] [perspective:800px]">
                <GroundBreakWords
                  reduceMotion={shouldReduceMotion}
                  words={[
                    { text: "Sadece", className: "font-normal text-[#05192D]/55" },
                    { text: "tanıtım", className: "font-normal text-[#05192D]/55" },
                    { text: "sitesi", className: "font-normal text-[#05192D]/55" },
                    { text: "değil;", className: "font-normal text-[#05192D]/55" },
                    { text: "ciro," },
                    { text: "muhasebe," },
                    { text: "stok" },
                    { text: "ve" },
                    { text: "satışınızı" },
                    { text: "tek", className: "text-[#0369A1]" },
                    { text: "panelde", className: "text-[#0369A1]" },
                    { text: "yönetin." },
                  ]}
                />
              </h1>

              {/* Editorial Lead Statement */}
              <motion.div
                initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.16 }}
                className="relative max-w-2xl pl-4 sm:pl-5 before:absolute before:inset-y-1 before:left-0 before:w-[3px] before:rounded-full before:bg-gradient-to-b before:from-[#0284C7] before:via-[#0369A1] before:to-[#05192D]/30 space-y-2.5"
              >
                <p className="font-[family-name:var(--font-display)] text-[18px] sm:text-[20px] font-medium tracking-[-0.015em] text-[#05192D] leading-[1.48]">
                  Modern web sitenizin veya e-ticaret mağazanızın arkasında;{" "}
                  <span className="font-bold text-[#0369A1]">randevu</span>,{" "}
                  <span className="font-bold text-[#0369A1]">stok</span>,{" "}
                  <span className="font-bold text-[#05192D]">Trendyol &amp; Hepsiburada</span>,{" "}
                  <span className="font-bold text-[#0369A1]">günlük kasa</span> ve{" "}
                  <span className="font-bold text-[#0369A1]">ön muhasebenizi</span>{" "}
                  tek çatıdan yöneten eksiksiz bir sistem kuruyoruz.
                </p>
                <p className="text-[14.5px] sm:text-[15.5px] text-neutral-600 leading-relaxed">
                  <span className="font-semibold text-[#05192D]">
                    Hayalinizdeki yönetim panelini
                  </span>{" "}
                  işletmenizin çalışma düzenine göre birebir şekillendiriyoruz.
                </p>
              </motion.div>

              {/* Standout Ownership & Turnkey Highlight */}
              <motion.div
                initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.22 }}
                className="relative overflow-hidden rounded-2xl border border-[#D4AF37]/35 bg-gradient-to-r from-[#FDFBF2] via-[#FAF4DF]/80 to-[#F3F9FC]/90 px-4 py-3.5 sm:px-5 sm:py-4 shadow-[0_10px_28px_-18px_rgba(160,115,24,0.28)]"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 left-0 w-1 bg-gradient-to-b from-[#C99A2E] via-[#B48222] to-[#0284C7]"
                />
                <div className="flex items-start gap-3.5 pl-1.5">
                  <span className="mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#13263B] via-[#091828] to-[#040D17] shadow-[inset_0_1px_0_rgba(255,235,175,0.28),0_8px_18px_-6px_rgba(5,25,45,0.45)]">
                    <TurnkeyEmblem className="h-9 w-9" />
                  </span>
                  <div className="space-y-0.5">
                    <p className="font-[family-name:var(--font-display)] text-[15.5px] sm:text-[17px] font-bold tracking-[-0.012em] text-[#05192D] leading-snug">
                      Tek seferlik ücretle anahtar teslim kurulur; sistem tamamen sizin olur.
                    </p>
                    <p className="text-[12.5px] sm:text-[13px] font-medium text-[#6B5420]/90">
                      Aylık abonelik yok · İşletmenize özel geliştirilip eksiksiz teslim edilir.
                    </p>
                  </div>
                </div>
              </motion.div>

              {/* 3 Brushed Champagne-Gold Plaques */}
              <motion.div
                initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.28 }}
                className="grid grid-cols-1 gap-3.5 sm:grid-cols-3 sm:gap-4"
              >
                {[
                  {
                    icon: Globe,
                    title: "Vitrin & E-Ticaret",
                    body: (
                      <>
                        Müşteriye açılan hızlı web sitesi, online randevu ve komisyonsuz satış altyapısı.
                      </>
                    ),
                  },
                  {
                    icon: BarChart3,
                    title: "Ciro, Stok & Muhasebe",
                    body: (
                      <>
                        Günlük kasa, gelir-gider, pazaryeri senkronizasyonu ve kişiye özel yönetim paneli.
                      </>
                    ),
                  },
                  {
                    icon: ShieldCheck,
                    title: "Alan Adı & Sunucu",
                    body: (
                      <>
                        Size özel{" "}
                        <span className="inline-block rounded border border-[#A8802C]/35 bg-white/55 px-1.5 py-0.5 font-mono text-[11.5px] font-semibold text-[#1C1406] shadow-[inset_0_1px_0_rgba(255,255,255,0.7)]">
                          www.isletmenizinadi.com
                        </span>{" "}
                        alan adı, SSL güvenlik ve kesintisiz hızlı sunucu.
                      </>
                    ),
                  },
                ].map((item) => {
                  const PillarIcon = item.icon;
                  return (
                    <div
                      key={item.title}
                      className="group relative overflow-hidden rounded-xl border border-[#C7A14A]/55 bg-[linear-gradient(145deg,#FCF7EA_0%,#F3E4BE_42%,#E8CF96_78%,#F5E9CB_100%)] p-4 sm:p-5 shadow-[inset_0_1.5px_0_rgba(255,255,255,0.88),inset_0_-2px_0_rgba(138,98,24,0.26),0_12px_24px_-14px_rgba(112,78,18,0.34),0_3px_8px_-2px_rgba(112,78,18,0.16)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#B89034]/75 hover:shadow-[inset_0_1.5px_0_rgba(255,255,255,0.95),inset_0_-2px_0_rgba(138,98,24,0.32),0_18px_32px_-14px_rgba(112,78,18,0.4),0_6px_12px_-3px_rgba(112,78,18,0.18)]"
                    >
                      {/* Subtle metallic sheen & brushed bevel */}
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-[linear-gradient(122deg,rgba(255,255,255,0.58)_0%,rgba(255,255,255,0.06)_38%,rgba(255,255,255,0)_58%,rgba(255,250,235,0.34)_100%)]"
                      />
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-[3px] rounded-[9px] border border-[#9E7524]/18"
                      />

                      <div className="relative space-y-2.5">
                        <div className="flex items-center gap-2">
                          <PillarIcon className="h-[18px] w-[18px] shrink-0 text-[#865F14] drop-shadow-[0_1px_0_rgba(255,255,255,0.65)]" />
                          <h2 className="font-[family-name:var(--font-display)] text-[15px] font-bold tracking-[-0.012em] text-[#1D1507] [text-shadow:0_1px_0_rgba(255,255,255,0.55)]">
                            {item.title}
                          </h2>
                        </div>
                        <div className="h-[1px] w-full bg-gradient-to-r from-[#9A7120]/40 via-[#9A7120]/15 to-transparent" />
                        <p className="text-[13.5px] text-[#3F3116] leading-[1.6] [text-shadow:0_1px_0_rgba(255,255,255,0.38)]">
                          {item.body}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </motion.div>

              {/* Inviting Interactive Direction Prompt */}
              <motion.div
                initial={shouldReduceMotion ? false : { opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.34 }}
                className="flex items-center gap-3 pt-1"
              >
                <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[#0284C7]/25 bg-sky-50/90 font-mono text-xs font-bold text-[#0284C7]">
                  <span className="hidden lg:inline">←</span>
                  <span className="lg:hidden">↑</span>
                </span>
                <p className="font-[family-name:var(--font-display)] text-[14px] sm:text-[14.5px] font-semibold text-[#05192D]">
                  İşletme türünüzü <span className="lg:hidden text-[#0284C7]">yukarıdaki</span>
                  <span className="hidden lg:inline text-[#0284C7]">soldaki</span> listeden seçin, sektörünüze özel sistemi anında inceleyin.
                </p>
              </motion.div>
            </motion.div>
          ) : (
            <motion.div
              key={activePkg.id}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={shouldReduceMotion ? undefined : { opacity: 0, y: -8 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="py-2 lg:pl-10 space-y-5"
            >
            {/* Mobile Back + Share Header */}
            <div className="lg:hidden flex items-center justify-between border-b border-[#05192D]/10 pb-3 mb-2">
              <button
                type="button"
                onClick={handleResetToOverview}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0284C7] hover:text-[#05192D] transition-colors cursor-pointer"
              >
                <span>←</span>
                <span>Tüm Meslek Grupları</span>
              </button>
              <button
                type="button"
                onClick={() => handleCopySectorLink(activePkg.id)}
                title="Bu sektörün paylaşılabilir bağlantısını kopyala"
                className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-neutral-950/10 bg-white/80 px-2.5 text-xs font-medium text-[#05192D]/75 transition-all hover:border-[#05192D]/30 hover:bg-white hover:text-[#05192D] cursor-pointer"
              >
                {copiedId === activePkg.id ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-600" />
                    Kopyalandı
                  </>
                ) : (
                  <>
                    <Link2 className="h-3.5 w-3.5 text-[#0284C7]" />
                    Paylaş
                  </>
                )}
              </button>
            </div>

            <div className="flex items-start justify-between gap-3 border-b border-neutral-950/10 pb-4">
              <div className="space-y-1.5 min-w-0">
                <div className="flex items-center gap-2.5">
                  <span className="h-[1px] w-5 bg-neutral-400 shrink-0" />
                  <span className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-neutral-500">
                    {activePkg.tagline}
                  </span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#05192D] [perspective:800px]">
                  <GroundBreakWords
                    reduceMotion={shouldReduceMotion}
                    words={activePkg.sector.split(" ").map((w) => ({ text: w }))}
                  />
                </h2>
              </div>
              <div className="flex items-center gap-2.5 shrink-0">
                <button
                  type="button"
                  onClick={() => handleCopySectorLink(activePkg.id)}
                  title="Bu sektörün paylaşılabilir bağlantısını kopyala"
                  className="hidden lg:inline-flex h-10 items-center gap-1.5 rounded-xl border border-neutral-950/10 bg-white/75 px-3 text-xs font-medium text-[#05192D]/75 transition-all hover:border-[#05192D]/30 hover:bg-white hover:text-[#05192D] cursor-pointer"
                >
                  {copiedId === activePkg.id ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-600" />
                      Kopyalandı
                    </>
                  ) : (
                    <>
                      <Link2 className="h-3.5 w-3.5 text-[#0284C7]" />
                      Paylaş
                    </>
                  )}
                </button>
                {ActiveIcon ? (
                  <div
                    className={cn(
                      "inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border bg-gradient-to-br shadow-[inset_0_1px_1px_rgba(255,255,255,0.9),0_6px_14px_rgba(5,25,45,0.08)]",
                      activePkg.emblemStyle
                    )}
                  >
                    <ActiveIcon className="h-6 w-6" />
                  </div>
                ) : null}
              </div>
            </div>

            {/* Eye-catching top ownership & custom-build callout */}
            <div className="rounded-xl border border-[#0284C7]/25 bg-gradient-to-r from-sky-50/90 via-white/90 to-transparent px-4 py-3.5 shadow-[0_6px_20px_-14px_rgba(2,132,199,0.28)]">
              <p className="text-[14px] sm:text-[14.5px] font-semibold text-[#05192D] leading-relaxed">
                Size özel{" "}
                <span className="font-mono text-[#0284C7]">www.isletmeadi.com</span>{" "}
                alan adıyla{" "}
                <span className="underline decoration-[#0284C7]/65 decoration-2 underline-offset-4">
                  anahtar teslim
                </span>{" "}
                kurulur —{" "}
                <span className="text-[#0369A1]">aylık ücret olmadan</span>, tamamen işletmenize özel geliştirilip revize edilmiş sistemin sahibi olursunuz.
              </p>
            </div>

          <p className="text-[15px] leading-relaxed text-neutral-700">
            {activePkg.summary}
          </p>

          {/* 3-Layer System Breakdown — Mobile: compact 3-tab brushed-gold plaque with 3s auto-cycle */}
          <div className="sm:hidden rounded-2xl border border-[#C7A14A]/50 bg-[linear-gradient(155deg,#FDF9EE_0%,#F6E9C8_48%,#ECD6A2_100%)] p-3 shadow-[inset_0_1.5px_0_rgba(255,255,255,0.9),inset_0_-2px_0_rgba(138,98,24,0.24),0_12px_24px_-14px_rgba(112,78,18,0.34)] space-y-3">
            <div className="grid grid-cols-3 gap-1.5 rounded-xl border border-[#B89034]/25 bg-[#1D1507]/[0.06] p-1">
              {(
                [
                  { key: "vitrin" as const, label: "Vitrin" },
                  { key: "operasyon" as const, label: "Operasyon" },
                  { key: "muhasebe" as const, label: "Ciro" },
                ] as const
              ).map((tab) => {
                const isTabActive = mobilePillar === tab.key;
                return (
                  <button
                    key={tab.key}
                    type="button"
                    onClick={() => {
                      setMobilePillar(tab.key);
                      setMobilePillarLocked(true);
                    }}
                    className={cn(
                      "flex items-center justify-center gap-1.5 rounded-lg py-2 px-1 text-xs font-bold transition-all duration-300 cursor-pointer border",
                      isTabActive
                        ? "border-[#B8892D]/70 bg-gradient-to-b from-[#1A2B3E] to-[#0B1929] text-[#F7E09B] shadow-[0_6px_14px_-6px_rgba(5,25,45,0.55),inset_0_1px_0_rgba(255,235,175,0.28)]"
                        : "border-transparent text-[#5E481A] hover:text-[#1D1507]"
                    )}
                  >
                    <span
                      className={cn(
                        "h-1.5 w-1.5 rounded-full shrink-0 transition-colors",
                        isTabActive ? "bg-[#E6BE62]" : "bg-[#A88438]/45"
                      )}
                    />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>

            <div className="relative overflow-hidden rounded-xl border border-[#B89034]/30 bg-white/55 px-3.5 py-3 min-h-[96px] shadow-[inset_0_1px_0_rgba(255,255,255,0.8)]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={`${activePkg.id}-${mobilePillar}`}
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={shouldReduceMotion ? undefined : { opacity: 0, y: -5 }}
                  transition={{ duration: 0.22 }}
                  className="space-y-1.5"
                >
                  <div className="flex items-center gap-2">
                    {mobilePillar === "vitrin" ? (
                      <Globe className="h-4 w-4 shrink-0 text-[#865F14]" />
                    ) : mobilePillar === "operasyon" ? (
                      <Layers className="h-4 w-4 shrink-0 text-[#865F14]" />
                    ) : (
                      <BarChart3 className="h-4 w-4 shrink-0 text-[#865F14]" />
                    )}
                    <span className="font-[family-name:var(--font-display)] text-[13px] font-bold tracking-[-0.01em] text-[#1D1507]">
                      {mobilePillar === "vitrin"
                        ? activePkg.vitrinLabel
                        : mobilePillar === "operasyon"
                          ? "Operasyon & Stok"
                          : "Ciro & Muhasebe"}
                    </span>
                  </div>
                  <div className="h-[1px] w-full bg-gradient-to-r from-[#9A7120]/35 via-[#9A7120]/12 to-transparent" />
                  <p className="text-[14.5px] font-medium leading-[1.6] text-[#1E1608]">
                    {mobilePillar === "vitrin"
                      ? activePkg.vitrin
                      : mobilePillar === "operasyon"
                        ? activePkg.operasyon
                        : activePkg.muhasebe}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* 3-Layer System Breakdown — Desktop/Tablet Horizontal Deep Forest-Green Plaques */}
          <div className="hidden sm:flex flex-col gap-2.5">
            {[
              {
                icon: Globe,
                label: activePkg.vitrinLabel,
                text: activePkg.vitrin,
              },
              {
                icon: Layers,
                label: "Operasyon & Stok",
                text: activePkg.operasyon,
              },
              {
                icon: BarChart3,
                label: "Ciro & Muhasebe",
                text: activePkg.muhasebe,
              },
            ].map((row) => {
              const RowIcon = row.icon;
              return (
                <div
                  key={row.label}
                  className="group relative overflow-hidden rounded-xl border border-[#2B5B47]/70 bg-[linear-gradient(135deg,#143528_0%,#0F2A1F_48%,#0B2018_85%,#133226_100%)] px-4 py-3.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.14),inset_0_-2px_0_rgba(0,0,0,0.42),0_12px_24px_-12px_rgba(8,28,20,0.48),0_3px_8px_-2px_rgba(8,28,20,0.22)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#3D7A60]/80 hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.2),inset_0_-2px_0_rgba(0,0,0,0.48),0_16px_30px_-12px_rgba(8,28,20,0.58),0_4px_10px_-2px_rgba(8,28,20,0.26)]"
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-[linear-gradient(115deg,rgba(255,255,255,0.09)_0%,rgba(255,255,255,0.02)_38%,rgba(255,255,255,0)_60%,rgba(222,193,122,0.06)_100%)]"
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-[3px] rounded-[9px] border border-[#DEC17A]/18"
                  />

                  <div className="relative grid grid-cols-12 items-start gap-4">
                    <div className="col-span-4 flex items-center gap-2 pt-0.5">
                      <RowIcon className="h-4 w-4 shrink-0 text-[#DEC17A]" />
                      <span className="font-[family-name:var(--font-display)] text-[13.5px] font-semibold tracking-[-0.005em] text-[#F7F4EC]">
                        {row.label}
                      </span>
                    </div>
                    <p className="col-span-8 border-l border-[#DEC17A]/22 pl-4 text-[13.5px] text-[#D9E6E0] leading-[1.6]">
                      {row.text}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Highlighted Modules */}
          <div className="space-y-2.5">
            <span className="font-mono text-[10px] font-medium uppercase tracking-[0.2em] text-neutral-400">
              Sistemde Yer Alan Başlıca Modüller
            </span>
            <div className="grid grid-cols-1 gap-x-6 gap-y-2 sm:grid-cols-2">
              {activePkg.modules.map((mod) => (
                <div key={mod} className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#0284C7] shrink-0" />
                  <span className="text-[13px] font-medium text-[#05192D]">{mod}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-3 border-t border-neutral-950/10 pt-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-xs text-neutral-500 leading-snug">
              Mobil uyumlu yönetim paneliyle anahtar teslim kurulum.
            </p>
            <div className="flex items-center gap-2.5 shrink-0">
              {activePkg.demoUrl ? (
                <button
                  type="button"
                  onClick={() =>
                    setActiveDemo({
                      sector: activePkg.sector,
                      url: activePkg.demoUrl!,
                      openedAt: Date.now(),
                    })
                  }
                  className="group relative overflow-hidden inline-flex h-11 sm:h-10 flex-1 sm:flex-none shrink-0 items-center justify-center gap-2 rounded-[10px] border border-[#38BDF8]/40 bg-gradient-to-r from-[#0284C7] via-[#0369A1] to-[#0284C7] bg-[length:200%_100%] px-4 sm:px-5 font-[family-name:var(--font-display)] text-[13.5px] font-semibold tracking-[0.01em] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.3),0_10px_22px_-10px_rgba(2,132,199,0.68)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-right hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.4),0_14px_28px_-10px_rgba(2,132,199,0.82)] active:translate-y-0 cursor-pointer whitespace-nowrap"
                >
                  <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-white/18 ring-1 ring-white/30 transition-transform duration-300 group-hover:scale-110">
                    <Play className="h-2.5 w-2.5 fill-white text-white translate-x-[0.5px]" />
                  </span>
                  <span>Demoyu Görüntüle</span>
                </button>
              ) : null}
              <Link
                href={`/contact?service=${encodeURIComponent(activePkg.sector + " Sistemi")}`}
                className="btn-sc-primary group inline-flex h-11 sm:h-10 flex-1 sm:flex-none shrink-0 items-center justify-center gap-2 px-4 sm:px-5 text-[13.5px] whitespace-nowrap"
              >
                Bu Sistemi Talep Et
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </div>
          </div>
          </motion.div>
        )}
        </AnimatePresence>
      </div>

      <DemoViewerModal
        open={Boolean(activeDemo)}
        openedAt={activeDemo?.openedAt ?? 0}
        sector={activeDemo?.sector ?? activePkg?.sector ?? ""}
        demoUrl={activeDemo?.url ?? activePkg?.demoUrl ?? ""}
        onClose={() => setActiveDemo(null)}
      />
    </div>
  );
}

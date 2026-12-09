export interface SectorMeta {
  id: string;
  sector: string;
  description: string;
}

export const SECTOR_META_LIST: SectorMeta[] = [
  {
    id: "giyim",
    sector: "Giyim Mağazaları",
    description:
      "Giyim mağazaları için e-ticaret, Trendyol/Hepsiburada pazaryeri senkronizasyonu, beden-renk stoğu ve ciro muhasebesi sistemi.",
  },
  {
    id: "abiyeci-gelinlik",
    sector: "Abiyeciler & Gelinlikçiler",
    description:
      "Modaevleri, abiyeciler ve gelinlikçiler için VIP prova takvimi, özel dikim/kiralama takibi ve kapora-ciro yönetim sistemi.",
  },
  {
    id: "kuaforler",
    sector: "Kuaförler",
    description:
      "Kuaför ve berber salonları için kurumsal vitrin, personel seçmeli online randevu, prim ve günlük kasa ciro sistemi.",
  },
  {
    id: "dis-hekimi",
    sector: "Diş Hekimleri & Klinikler",
    description:
      "Diş klinikleri için kurumsal vitrin, hekim/ünit randevu takvimi, hasta kartı ve taksitli cari-ciro yönetim sistemi.",
  },
  {
    id: "guzellik-salonlari",
    sector: "Güzellik Salonları",
    description:
      "Güzellik merkezleri için cihaz/oda randevusu, seans/paket takibi, ürün stoğu ve salon ciro muhasebesi sistemi.",
  },
  {
    id: "psikologlar",
    sector: "Psikologlar & Danışmanlık",
    description:
      "Psikolog ve danışmanlık merkezleri için online seans randevusu, şifreli danışan notları ve seans cari yönetim sistemi.",
  },
  {
    id: "cicekciler",
    sector: "Çiçekçiler",
    description:
      "Çiçekçiler için komisyonsuz online sipariş, kurye teslimat saati planlaması, canlı çiçek stoğu ve kasa ciro sistemi.",
  },
  {
    id: "kafeler",
    sector: "Kafeler",
    description:
      "Kafeler için dijital QR menü, masa/adisyon takibi, reçete bazlı stok düşümü ve günlük kasa-ciro yönetim sistemi.",
  },
  {
    id: "yemekciler",
    sector: "Restoranlar & Yemekçiler",
    description:
      "Restoran ve yemekçiler için kendi sitenizden paket sipariş, yemek platformları entegrasyonu, mutfak ekranı ve kasa muhasebesi.",
  },
  {
    id: "kitapcilar",
    sector: "Kitapçılar & Kırtasiyeler",
    description:
      "Kitapçı ve kırtasiyeler için ISBN/barkodlu e-ticaret, pazaryeri entegrasyonu, yayınevi cari ve ciro yönetim sistemi.",
  },
  {
    id: "emlakcilar",
    sector: "Emlakçılar & Gayrimenkul",
    description:
      "Emlak ofisleri için haritalı portföy vitrini, müşteri/talep eşleştirme, danışman paylaşımı ve komisyon muhasebesi.",
  },
  {
    id: "dershaneler",
    sector: "Dershaneler & Eğitim Kurumları",
    description:
      "Dershaneler ve eğitim kurumları için kurumsal site, öğrenci/veli takip portalı, yoklama/sınav analizi ve taksit-ciro muhasebesi.",
  },
  {
    id: "oto-galeri",
    sector: "Oto Galeriler & Rent a Car",
    description:
      "Oto galeriler ve rent a car işletmeleri için ekspertizli araç vitrini, kiralama takvimi ve araç bazlı net kâr-zarar sistemi.",
  },
  {
    id: "veteriner",
    sector: "Veteriner Klinikleri",
    description:
      "Veteriner klinikleri için otomatik aşı hatırlatma, pet kimlik arşivi, petshop e-ticaret ve birleşik klinik ciro sistemi.",
  },
  {
    id: "spor-salonlari",
    sector: "Spor & Pilates Stüdyoları",
    description:
      "Spor ve pilates stüdyoları için kontenjanlı ders rezervasyonu, QR giriş, üyelik takibi ve abonelik ciro yönetim sistemi.",
  },
  {
    id: "teknisyenler",
    sector: "Teknisyenler & Teknik Servisler",
    description:
      "Teknik servisler için online arıza kaydı ve durum sorgulama, saha iş emri, yedek parça stoğu ve servis ciro muhasebesi.",
  },
  {
    id: "beyaz-esya",
    sector: "Beyaz Eşya Satıcıları",
    description:
      "Beyaz eşya bayileri için katalog/e-ticaret, pazaryeri senkronizasyonu, seri no/garanti takibi ve taksitli cari-ciro sistemi.",
  },
  {
    id: "mobilyacilar",
    sector: "Mobilyacılar & Mobilya Mağazaları",
    description:
      "Mobilya mağazaları için kumaş/ölçü varyantlı dijital showroom, atölye üretim/teslimat takvimi ve kapora-senet muhasebesi.",
  },
  {
    id: "avukatlar",
    sector: "Avukatlar & Hukuk Büroları",
    description:
      "Hukuk büroları için kurumsal vitrin, dava/icra dosya arşivi, duruşma takvimi, vekalet ücreti ve büro cari yönetim sistemi.",
  },
];

export function getSectorMetaById(id: string): SectorMeta | undefined {
  return SECTOR_META_LIST.find((item) => item.id === id);
}

"use client";

import * as React from "react";
import { toast } from "sonner";
import { Loader2, Upload } from "lucide-react";
import { Input } from "@/components/ui/input";

export function ImageUpload({
  value,
  onChange,
  folder = "general",
  label = "Görsel URL veya Yükle",
}: {
  value: string;
  onChange: (url: string) => void;
  folder?: string;
  label?: string;
}) {
  const [uploading, setUploading] = React.useState(false);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    try {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("folder", folder);

      const res = await fetch("/api/admin/upload", {
        method: "POST",
        body: formData,
      });
      const data = await res.json();
      if (!res.ok) {
        toast.error(data.error || "Görsel yüklenemedi.");
        return;
      }
      onChange(data.url);
      toast.success("Görsel yüklendi.");
    } catch {
      toast.error("Yükleme sırasında hata oluştu.");
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="space-y-2">
      <label className="text-xs font-semibold text-[#05192D]">{label}</label>
      <div className="flex flex-col gap-2 sm:flex-row">
        <Input
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="https://... veya dosya yükleyin"
        />
        <label className="inline-flex h-10 shrink-0 cursor-pointer items-center justify-center gap-2 rounded-xl border border-neutral-950/15 bg-white px-4 text-xs font-semibold text-[#05192D] hover:bg-neutral-50">
          {uploading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Upload className="h-4 w-4" />}
          <span>{uploading ? "Yükleniyor..." : "Dosya Seç"}</span>
          <input
            type="file"
            accept="image/png,image/jpeg,image/webp,image/svg+xml"
            onChange={handleFileChange}
            disabled={uploading}
            className="hidden"
          />
        </label>
      </div>
      {value ? (
        <div className="mt-2 overflow-hidden rounded-xl border border-neutral-950/10 bg-[#F4F3EF] p-2 max-w-xs">
          <img src={value} alt="Önizleme" className="h-24 w-auto rounded object-contain" />
        </div>
      ) : null}
    </div>
  );
}

"use client";

import React, { useRef, useState, useTransition } from "react";
import { Camera, ChevronDown, X } from "lucide-react";
import { createClient } from "@/lib/supabase/browser";
import { postUpdate } from "@/app/admin/actions";

const BUCKET = "project-photos";
const MAX_FILES = 8;

/** Downscales phone photos (often 4–8 MB) to ~1600px JPEG before upload. */
async function shrink(file: File): Promise<Blob> {
  try {
    const bitmap = await createImageBitmap(file);
    const scale = Math.min(1, 1600 / Math.max(bitmap.width, bitmap.height));
    const canvas = document.createElement("canvas");
    canvas.width = Math.round(bitmap.width * scale);
    canvas.height = Math.round(bitmap.height * scale);
    canvas.getContext("2d")!.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
    const blob = await new Promise<Blob | null>((resolve) =>
      canvas.toBlob(resolve, "image/jpeg", 0.82)
    );
    return blob ?? file;
  } catch {
    return file;
  }
}

export function UpdateComposer({
  projectId,
  steps,
}: {
  projectId: string;
  steps: { id: string; title: string }[];
}) {
  const [body, setBody] = useState("");
  const [stepId, setStepId] = useState("");
  const [files, setFiles] = useState<File[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();
  const fileInput = useRef<HTMLInputElement>(null);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!body.trim()) {
      setError("Tulis isi laporan terlebih dahulu.");
      return;
    }
    startTransition(async () => {
      try {
        const supabase = createClient();
        const paths: string[] = [];
        for (const file of files) {
          const blob = await shrink(file);
          const isJpeg = blob.type === "image/jpeg";
          const ext = isJpeg ? "jpg" : (file.name.split(".").pop() ?? "jpg").toLowerCase();
          const path = `${projectId}/${crypto.randomUUID()}.${ext}`;
          const { error: upErr } = await supabase.storage
            .from(BUCKET)
            .upload(path, blob, {
              contentType: blob.type || file.type,
              upsert: false,
            });
          if (upErr) throw new Error("Foto gagal diunggah: " + upErr.message);
          paths.push(path);
        }
        await postUpdate({
          projectId,
          stepId: stepId || null,
          body,
          photoPaths: paths,
        });
        setBody("");
        setStepId("");
        setFiles([]);
        if (fileInput.current) fileInput.current.value = "";
      } catch (err) {
        setError(err instanceof Error ? err.message : "Gagal mengirim laporan.");
      }
    });
  };

  return (
    <form
      onSubmit={submit}
      className="space-y-4 rounded-2xl border border-[#1B3B2B]/15 bg-white p-5"
    >
      <div>
        <label htmlFor="update-body" className="text-sm font-semibold text-[#1B3B2B]">
          Catatan kunjungan
        </label>
        <textarea
          id="update-body"
          rows={4}
          value={body}
          onChange={(e) => setBody(e.target.value)}
          placeholder="Contoh: Pembersihan blok A selesai, 6 pekerja, piringan 120 pohon dibersihkan."
          className="mt-2 block w-full rounded-xl border border-[#1B3B2B]/20 bg-[#F8F6F0]/60 px-4 py-3 text-sm focus:border-[#1B3B2B] focus:bg-white focus:ring-2 focus:ring-[#1B3B2B]/15 focus:outline-none"
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="update-step" className="text-sm font-semibold text-[#1B3B2B]">
            Terkait tahap (opsional)
          </label>
          <div className="relative mt-2">
            <select
              id="update-step"
              value={stepId}
              onChange={(e) => setStepId(e.target.value)}
              className="block w-full appearance-none rounded-xl border border-[#1B3B2B]/20 bg-[#F8F6F0]/60 py-2.5 pr-9 pl-3 text-sm text-[#1F2937] focus:border-[#1B3B2B] focus:bg-white focus:ring-2 focus:ring-[#1B3B2B]/15 focus:outline-none"
            >
              <option value="">— Umum —</option>
              {steps.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.title}
                </option>
              ))}
            </select>
            <ChevronDown
              className="pointer-events-none absolute top-1/2 right-3 h-4 w-4 -translate-y-1/2 text-[#4A3525]"
              aria-hidden="true"
            />
          </div>
        </div>
        <div>
          <span className="text-sm font-semibold text-[#1B3B2B]">
            Foto (maks. {MAX_FILES})
          </span>
          <button
            type="button"
            onClick={() => fileInput.current?.click()}
            className="mt-2 flex w-full items-center justify-center gap-2 rounded-xl border border-dashed border-[#1B3B2B]/30 px-3 py-2.5 text-sm font-medium text-[#1B3B2B] hover:bg-[#1B3B2B]/5"
          >
            <Camera className="h-4 w-4" aria-hidden="true" />
            Pilih / ambil foto
          </button>
          <input
            ref={fileInput}
            type="file"
            accept="image/*"
            multiple
            className="sr-only"
            tabIndex={-1}
            onChange={(e) =>
              setFiles(Array.from(e.target.files ?? []).slice(0, MAX_FILES))
            }
          />
        </div>
      </div>

      {files.length > 0 && (
        <ul className="flex flex-wrap gap-2">
          {files.map((f, i) => (
            <li
              key={`${f.name}-${i}`}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#1B3B2B]/8 py-1 pr-1.5 pl-3 text-xs text-[#1B3B2B]"
            >
              <span className="max-w-[10rem] truncate">{f.name}</span>
              <button
                type="button"
                aria-label={`Hapus ${f.name}`}
                onClick={() => setFiles((cur) => cur.filter((_, j) => j !== i))}
                className="rounded-full p-0.5 hover:bg-[#1B3B2B]/15"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </li>
          ))}
        </ul>
      )}

      {error && (
        <p role="alert" className="text-sm text-[#9A3412]">
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={pending}
        className="rounded-full bg-[#1B3B2B] px-6 py-3 text-sm font-bold text-[#F8F6F0] hover:bg-[#11261C] disabled:opacity-60"
      >
        {pending ? "Mengirim…" : "Kirim Laporan"}
      </button>
    </form>
  );
}

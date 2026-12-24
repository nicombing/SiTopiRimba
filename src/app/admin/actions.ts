"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { resolveLoginEmail } from "@/lib/auth-identifier";
import { requireAdmin } from "@/lib/portal/data";
import { normalizePhone } from "@/lib/phone";
import { createClient } from "@/lib/supabase/server";

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const DATE = /^\d{4}-\d{2}-\d{2}$/;

function text(fd: FormData, key: string): string {
  const v = fd.get(key);
  return typeof v === "string" ? v.trim() : "";
}

function optional(fd: FormData, key: string): string | null {
  return text(fd, key) || null;
}

function uuid(value: string, label: string): string {
  if (!UUID.test(value)) throw new Error(`${label} tidak valid`);
  return value;
}

function optionalDate(fd: FormData, key: string): string | null {
  const v = text(fd, key);
  if (!v) return null;
  if (!DATE.test(v)) throw new Error(`Tanggal tidak valid: ${key}`);
  return v;
}

function refresh(projectId: string) {
  revalidatePath("/admin");
  revalidatePath(`/admin/${projectId}`);
  revalidatePath("/portal");
  revalidatePath(`/portal/${projectId}`);
}

export async function createProject(formData: FormData) {
  await requireAdmin();

  const email = resolveLoginEmail(text(formData, "client_email"));
  if (!email) {
    throw new Error("Username atau alamat email klien tidak valid");
  }
  const phoneInput = text(formData, "client_phone");
  const phone = phoneInput ? normalizePhone(phoneInput) : null;
  if (phoneInput && !phone) {
    throw new Error("Nomor WhatsApp klien tidak valid");
  }
  const service = text(formData, "service_type");
  if (service !== "1A" && service !== "1B") {
    throw new Error("Jenis layanan tidak valid");
  }
  const clientName = text(formData, "client_name");
  const plotName = text(formData, "plot_name");
  const location = text(formData, "location");
  if (!clientName || !plotName || !location) {
    throw new Error("Nama klien, nama kebun, dan lokasi wajib diisi");
  }

  const altitude = optional(formData, "altitude_masl");
  const area = optional(formData, "area_ha");

  const supabase = await createClient();
  const { data, error } = await supabase
    .from("projects")
    .insert({
      client_name: clientName,
      client_email: email,
      client_phone: phone,
      plot_name: plotName,
      location,
      service_type: service,
      altitude_masl: altitude ? Math.round(Number(altitude)) : null,
      area_ha: area ? Number(area.replace(",", ".")) : null,
      start_date: optionalDate(formData, "start_date"),
      field_lead: optional(formData, "field_lead"),
    })
    .select("id")
    .single();
  if (error) throw new Error(error.message);

  revalidatePath("/admin");
  redirect(`/admin/${data.id}`);
}

export async function updateProjectMeta(formData: FormData) {
  await requireAdmin();
  const projectId = uuid(text(formData, "project_id"), "Proyek");
  const status = text(formData, "status");
  if (!["active", "completed", "cancelled"].includes(status)) {
    throw new Error("Status proyek tidak valid");
  }

  const supabase = await createClient();
  const { error } = await supabase
    .from("projects")
    .update({
      status,
      next_visit_date: optionalDate(formData, "next_visit_date"),
      field_lead: optional(formData, "field_lead"),
      end_date: status === "completed" ? new Date().toISOString().slice(0, 10) : null,
    })
    .eq("id", projectId);
  if (error) throw new Error(error.message);
  refresh(projectId);
}

export async function setStepStatus(formData: FormData) {
  await requireAdmin();
  const projectId = uuid(text(formData, "project_id"), "Proyek");
  const stepId = uuid(text(formData, "step_id"), "Tahap");
  const status = text(formData, "status");
  if (!["pending", "in_progress", "done"].includes(status)) {
    throw new Error("Status tahap tidak valid");
  }

  const supabase = await createClient();
  const { error } = await supabase
    .from("project_steps")
    .update({
      status,
      completed_at: status === "done" ? new Date().toISOString() : null,
      updated_at: new Date().toISOString(),
    })
    .eq("id", stepId)
    .eq("project_id", projectId);
  if (error) throw new Error(error.message);
  refresh(projectId);
}

export async function postUpdate(input: {
  projectId: string;
  stepId: string | null;
  body: string;
  photoPaths: string[];
}) {
  await requireAdmin();
  const projectId = uuid(input.projectId, "Proyek");
  const stepId = input.stepId ? uuid(input.stepId, "Tahap") : null;
  const body = input.body.trim();
  if (!body) throw new Error("Isi laporan wajib diisi");
  if (input.photoPaths.length > 8) throw new Error("Maksimal 8 foto");
  // Photos must live under this project's folder.
  for (const p of input.photoPaths) {
    if (!p.startsWith(`${projectId}/`) || p.includes("..")) {
      throw new Error("Path foto tidak valid");
    }
  }

  const supabase = await createClient();
  const { error } = await supabase.from("project_updates").insert({
    project_id: projectId,
    step_id: stepId,
    body,
    photo_paths: input.photoPaths,
  });
  if (error) throw new Error(error.message);
  refresh(projectId);
}

export async function createInvoice(formData: FormData) {
  await requireAdmin();
  const projectId = uuid(text(formData, "project_id"), "Proyek");
  const description = text(formData, "description");
  const amount = Number(text(formData, "amount_idr").replace(/[^\d]/g, ""));
  if (!description) throw new Error("Deskripsi tagihan wajib diisi");
  if (!Number.isFinite(amount) || amount <= 0) {
    throw new Error("Nominal tagihan tidak valid");
  }

  const now = new Date();
  const stamp = now.toISOString().slice(0, 10).replace(/-/g, "");
  const number =
    text(formData, "number") ||
    `INV-${stamp}-${Math.random().toString(36).slice(2, 6).toUpperCase()}`;

  const supabase = await createClient();
  const { error } = await supabase.from("invoices").insert({
    project_id: projectId,
    number,
    description,
    amount_idr: amount,
    due_date: optionalDate(formData, "due_date"),
  });
  if (error) throw new Error(error.message);
  refresh(projectId);
}

export async function setInvoiceStatus(formData: FormData) {
  await requireAdmin();
  const projectId = uuid(text(formData, "project_id"), "Proyek");
  const invoiceId = uuid(text(formData, "invoice_id"), "Tagihan");
  const status = text(formData, "status");
  if (!["unpaid", "paid", "void"].includes(status)) {
    throw new Error("Status tagihan tidak valid");
  }

  const supabase = await createClient();
  const { error } = await supabase
    .from("invoices")
    .update({
      status,
      paid_at: status === "paid" ? new Date().toISOString() : null,
    })
    .eq("id", invoiceId)
    .eq("project_id", projectId);
  if (error) throw new Error(error.message);
  refresh(projectId);
}

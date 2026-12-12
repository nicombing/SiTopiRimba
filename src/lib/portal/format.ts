import type {
  Invoice,
  InvoiceStatus,
  ProjectStatus,
  ServiceType,
  StepStatus,
} from "./types";

export const SERVICE_LABELS: Record<ServiceType, { code: string; name: string }> = {
  "1A": { code: "1A", name: "Pembibitan & Persiapan Lahan" },
  "1B": { code: "1B", name: "Perawatan Kebun Sampai Panen" },
};

export const STEP_STATUS_LABELS: Record<StepStatus, string> = {
  pending: "Belum mulai",
  in_progress: "Sedang berjalan",
  done: "Selesai",
};

export const PROJECT_STATUS_LABELS: Record<ProjectStatus, string> = {
  active: "Berjalan",
  completed: "Selesai",
  cancelled: "Dibatalkan",
};

export const INVOICE_STATUS_LABELS: Record<InvoiceStatus | "overdue", string> = {
  unpaid: "Belum dibayar",
  paid: "Lunas",
  void: "Dibatalkan",
  overdue: "Lewat jatuh tempo",
};

const idr = new Intl.NumberFormat("id-ID", {
  style: "currency",
  currency: "IDR",
  maximumFractionDigits: 0,
});

export function formatIDR(amount: number): string {
  return idr.format(amount);
}

export function formatDate(value: string | null | undefined): string {
  if (!value) return "—";
  // Date-only strings (YYYY-MM-DD) are shown as-is, never shifted by timezone.
  const date = /^\d{4}-\d{2}-\d{2}$/.test(value)
    ? new Date(`${value}T00:00:00+07:00`)
    : new Date(value);
  return new Intl.DateTimeFormat("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Asia/Jakarta",
  }).format(date);
}

export function formatDateTime(value: string): string {
  return new Intl.DateTimeFormat("id-ID", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "Asia/Jakarta",
  }).format(new Date(value));
}

/** Today's date (YYYY-MM-DD) in Jakarta. Only call at request time. */
export function todayJakarta(): string {
  return new Date().toLocaleDateString("en-CA", { timeZone: "Asia/Jakarta" });
}

export function effectiveInvoiceStatus(
  invoice: Pick<Invoice, "status" | "due_date">,
  today: string
): InvoiceStatus | "overdue" {
  if (invoice.status === "unpaid" && invoice.due_date && invoice.due_date < today) {
    return "overdue";
  }
  return invoice.status;
}

export function progressPercent(done: number, total: number): number {
  return total === 0 ? 0 : Math.round((done / total) * 100);
}

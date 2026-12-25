import React from "react";
import {
  effectiveInvoiceStatus,
  formatDate,
  formatIDR,
  INVOICE_STATUS_LABELS,
  todayJakarta,
} from "@/lib/portal/format";
import type { Invoice } from "@/lib/portal/types";

const BADGE: Record<string, string> = {
  paid: "bg-[#1C1510] text-[#FAF7F2]",
  unpaid: "bg-[#9E6B3B]/10 text-[#9E6B3B]",
  overdue: "bg-[#9A3412] text-white",
  void: "bg-[#E5E7EB] text-[#4B5563]",
};

export function InvoiceList({
  invoices,
  controls,
}: {
  invoices: Invoice[];
  controls?: (invoice: Invoice) => React.ReactNode;
}) {
  if (invoices.length === 0) {
    return (
      <p className="rounded-2xl border border-dashed border-[#1C1510]/25 p-6 text-sm text-[#4B5563]">
        Belum ada tagihan untuk proyek ini.
      </p>
    );
  }

  const today = todayJakarta();
  const outstanding = invoices
    .filter((i) => i.status === "unpaid")
    .reduce((sum, i) => sum + i.amount_idr, 0);

  return (
    <div>
      <ul className="divide-y divide-[#9E6B3B]/10 overflow-hidden rounded-2xl border border-[#9E6B3B]/12 bg-white">
        {invoices.map((inv) => {
          const status = effectiveInvoiceStatus(inv, today);
          return (
            <li key={inv.id} className="p-5">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-xs font-semibold tracking-wide text-[#9E6B3B]">
                    {inv.number}
                  </p>
                  <p className="mt-1 text-sm font-medium text-[#1F2937]">
                    {inv.description}
                  </p>
                  <p className="mt-1 text-xs text-[#4B5563]">
                    {inv.status === "paid"
                      ? `Dibayar ${formatDate(inv.paid_at)}`
                      : `Jatuh tempo ${formatDate(inv.due_date)}`}
                  </p>
                </div>
                <div className="text-right">
                  <p className="font-serif text-lg font-semibold text-[#1C1510]">
                    {formatIDR(inv.amount_idr)}
                  </p>
                  <span
                    className={`mt-1 inline-block rounded-full px-2.5 py-0.5 text-xs font-semibold ${BADGE[status]}`}
                  >
                    {INVOICE_STATUS_LABELS[status]}
                  </span>
                </div>
              </div>
              {controls && <div className="mt-3">{controls(inv)}</div>}
            </li>
          );
        })}
      </ul>
      {outstanding > 0 && (
        <p className="mt-3 text-sm text-[#4B5563]">
          Total belum dibayar:{" "}
          <strong className="text-[#1F2937]">{formatIDR(outstanding)}</strong>
        </p>
      )}
    </div>
  );
}

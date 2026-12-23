import { EmptyState } from "@pulsekit/core";
import { Badge, Button } from "@pulsekit/ui";
import type { BillingCopy, BillingInvoice, BillingInvoiceStatus } from "../types";
import { DownloadIcon } from "./icons";

export interface InvoiceListProps {
  invoices: BillingInvoice[];
  copy: BillingCopy;
  onDownload: (invoiceId: string) => void;
}

/** 账单状态到徽章变体的映射 */
const STATUS_VARIANT: Record<BillingInvoiceStatus, "success" | "muted" | "danger"> = {
  paid: "success",
  pending: "muted",
  failed: "danger",
};

/** 账单列表：行内 hover 反馈 + 极细分隔线，空数据时给完整空状态 */
export function InvoiceList({ invoices, copy, onDownload }: InvoiceListProps) {
  if (!invoices.length) {
    return (
      <EmptyState
        title={copy.invoiceEmpty}
        description={copy.invoiceEmptyDescription}
        icon={<DownloadIcon className="size-5" />}
        className="min-h-[200px]"
      />
    );
  }

  return (
    <ul className="divide-y divide-border/60">
      {invoices.map((invoice) => (
        <li
          key={invoice.id}
          className="flex items-center justify-between gap-3 px-5 py-3.5 transition-colors hover:bg-muted/40"
        >
          <div className="min-w-0 space-y-0.5">
            <p className="truncate text-[13px] font-medium">{invoice.planName}</p>
            <p className="text-[11px] tabular-nums text-muted-foreground">{invoice.date}</p>
          </div>

          <div className="flex shrink-0 items-center gap-3">
            <span className="text-[13px] font-medium tabular-nums">{invoice.amount}</span>
            <Badge variant={STATUS_VARIANT[invoice.status]}>{invoice.statusLabel}</Badge>
            <Button variant="ghost" size="sm" onClick={() => onDownload(invoice.id)}>
              <DownloadIcon className="size-3.5" />
              {copy.invoiceDownload}
            </Button>
          </div>
        </li>
      ))}
    </ul>
  );
}
